/**
 * Tool Use (Function Calling) Example
 *
 * Demonstrates how to extend Claude's capabilities by giving it access to
 * external tools and functions. Claude will decide when to call tools
 * and use the results to formulate responses.
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 05_tool_use.ts
 *
 * Expected Output:
 *   Claude calling tools to answer questions and complete tasks
 */

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

// ============ Tool Implementations ============

interface WeatherResult {
  location: string;
  temperature: number;
  unit: string;
  conditions: string;
}

function getWeather(
  location: string,
  unit: string = "fahrenheit"
): WeatherResult {
  // Simulated weather data - replace with real API in production
  const weatherData: Record<string, { temp: number; conditions: string }> = {
    "San Francisco": { temp: 62, conditions: "Foggy" },
    "New York": { temp: 45, conditions: "Cloudy" },
    Miami: { temp: 78, conditions: "Sunny" },
    London: { temp: 52, conditions: "Rainy" },
    Tokyo: { temp: 68, conditions: "Clear" },
  };

  const data = weatherData[location] || { temp: 70, conditions: "Clear" };

  const temperature =
    unit === "celsius"
      ? Math.round(((data.temp - 32) * 5) / 9)
      : data.temp;

  return {
    location,
    temperature,
    unit,
    conditions: data.conditions,
  };
}

interface CalculateResult {
  expression: string;
  result?: number;
  error?: string;
}

function calculate(expression: string): CalculateResult {
  try {
    // Simple eval for demo - use a proper math library in production
    // This is intentionally limited for security
    const sanitized = expression.replace(/[^0-9+\-*/().sqrt\s]/g, "");

    // Handle sqrt specially
    const withSqrt = sanitized.replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)");

    const result = Function(`"use strict"; return (${withSqrt})`)();

    return { expression, result };
  } catch (e) {
    return { expression, error: String(e) };
  }
}

interface TimeResult {
  timezone: string;
  time: string;
}

function getCurrentTime(timezone: string = "UTC"): TimeResult {
  return {
    timezone,
    time: new Date().toISOString(),
  };
}

// ============ Tool Definitions ============

const tools: Anthropic.Tool[] = [
  {
    name: "get_weather",
    description:
      "Get the current weather in a given location. Use this when the user asks about weather conditions.",
    input_schema: {
      type: "object" as const,
      properties: {
        location: {
          type: "string",
          description: "The city name, e.g., 'San Francisco' or 'London'",
        },
        unit: {
          type: "string",
          enum: ["celsius", "fahrenheit"],
          description: "Temperature unit (default: fahrenheit)",
        },
      },
      required: ["location"],
    },
  },
  {
    name: "calculate",
    description:
      "Evaluate mathematical expressions. Supports basic arithmetic (+, -, *, /) and sqrt().",
    input_schema: {
      type: "object" as const,
      properties: {
        expression: {
          type: "string",
          description:
            "Mathematical expression to evaluate, e.g., '2 + 2' or 'sqrt(16)'",
        },
      },
      required: ["expression"],
    },
  },
  {
    name: "get_current_time",
    description: "Get the current time, optionally in a specific timezone.",
    input_schema: {
      type: "object" as const,
      properties: {
        timezone: {
          type: "string",
          description:
            "Timezone name like 'UTC', 'America/New_York', 'Europe/London'",
        },
      },
    },
  },
];

// ============ Tool Execution ============

interface ToolInput {
  location?: string;
  unit?: string;
  expression?: string;
  timezone?: string;
}

function processToolCall(toolName: string, toolInput: ToolInput): string {
  switch (toolName) {
    case "get_weather":
      return JSON.stringify(
        getWeather(toolInput.location!, toolInput.unit)
      );
    case "calculate":
      return JSON.stringify(calculate(toolInput.expression!));
    case "get_current_time":
      return JSON.stringify(getCurrentTime(toolInput.timezone));
    default:
      return JSON.stringify({ error: `Unknown tool: ${toolName}` });
  }
}

// ============ Main Chat Function ============

async function chatWithTools(
  userMessage: string,
  verbose: boolean = true
): Promise<string> {
  const messages: Anthropic.MessageParam[] = [
    { role: "user", content: userMessage },
  ];

  while (true) {
    const response = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      tools,
      messages,
    });

    if (response.stop_reason === "tool_use") {
      // Process all tool calls in the response
      const toolResults: Anthropic.ToolResultBlockParam[] = [];

      for (const block of response.content) {
        if (block.type === "tool_use") {
          if (verbose) {
            console.log(`\n[Tool Call] ${block.name}`);
            console.log(`  Input: ${JSON.stringify(block.input)}`);
          }

          const result = processToolCall(
            block.name,
            block.input as ToolInput
          );

          if (verbose) {
            console.log(`  Result: ${result}`);
          }

          toolResults.push({
            type: "tool_result",
            tool_use_id: block.id,
            content: result,
          });
        }
      }

      // Add assistant's response and tool results to messages
      messages.push({ role: "assistant", content: response.content });
      messages.push({ role: "user", content: toolResults });
    } else {
      // No more tool calls - extract and return final text
      for (const block of response.content) {
        if (block.type === "text") {
          return block.text;
        }
      }
      return "";
    }
  }
}

// ============ Main ============

async function main(): Promise<void> {
  console.log("=== Weather Query ===");
  console.log("\nUser: What's the weather in San Francisco and Tokyo?");
  let response = await chatWithTools(
    "What's the weather in San Francisco and Tokyo?"
  );
  console.log(`\nClaude: ${response}`);

  console.log("\n" + "=".repeat(60));
  console.log("\n=== Math Calculation ===");
  console.log("\nUser: What's the square root of 256 plus 10?");
  response = await chatWithTools("What's the square root of 256 plus 10?");
  console.log(`\nClaude: ${response}`);

  console.log("\n" + "=".repeat(60));
  console.log("\n=== Multiple Tools ===");
  console.log("\nUser: What time is it, and what's the weather in Miami?");
  response = await chatWithTools(
    "What time is it, and what's the weather in Miami?"
  );
  console.log(`\nClaude: ${response}`);

  console.log("\n" + "=".repeat(60));
  console.log("\n=== Complex Calculation ===");
  console.log("\nUser: Calculate (15 * 8) + sqrt(144)");
  response = await chatWithTools("Calculate (15 * 8) + sqrt(144)");
  console.log(`\nClaude: ${response}`);
}

main().catch(console.error);
