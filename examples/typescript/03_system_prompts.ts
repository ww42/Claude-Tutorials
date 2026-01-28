/**
 * System Prompts Example
 *
 * Demonstrates how to use system prompts to configure Claude's behavior,
 * personality, and response style.
 *
 * System prompts are instructions that shape how Claude responds across
 * the entire conversation.
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 03_system_prompts.ts
 *
 * Expected Output:
 *   Various responses demonstrating different Claude personas
 */

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function codeReviewer(): Promise<void> {
  console.log("=== Code Reviewer Persona ===\n");

  const systemPrompt = `You are a senior software engineer conducting code reviews.
When reviewing code:
1. First identify what the code does
2. Point out any bugs or potential issues
3. Suggest improvements for readability and performance
4. Be constructive and explain your reasoning
5. Use a friendly, mentoring tone

Keep reviews concise but thorough.`;

  const codeToReview = `
function calc(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i] * 2);
    }
  }
  return result;
}`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Please review this code:\n\`\`\`javascript${codeToReview}\`\`\``,
      },
    ],
  });

  console.log("Code Review:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function jsonApi(): Promise<void> {
  console.log("\n\n=== JSON API Persona ===\n");

  const systemPrompt = `You are a JSON API. You ONLY respond with valid JSON.
Never include explanations, markdown, or any other text outside the JSON.
If you cannot process a request, respond with: {"error": "description"}`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 256,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content:
          "Extract the following: Name is Jane Doe, age 28, works at DataCorp as Senior Engineer",
      },
    ],
  });

  console.log("JSON API Response:");
  console.log("-".repeat(50));

  if (response.content[0].type === "text") {
    const responseText = response.content[0].text;
    console.log(responseText);

    // Validate JSON
    try {
      const data = JSON.parse(responseText);
      console.log("\nParsed successfully:", data);
    } catch {
      console.log("\n(Note: Response was not pure JSON)");
    }
  }
}

async function educationalTutor(): Promise<void> {
  console.log("\n\n=== Educational Tutor Persona ===\n");

  const systemPrompt = `You are a patient, encouraging tutor helping students learn programming.

Teaching approach:
- Use simple analogies and real-world examples
- Break complex topics into small, digestible pieces
- Ask guiding questions instead of giving direct answers
- Celebrate small wins and progress
- If a student is confused, try a different explanation approach

Always end your response with a simple question to check understanding.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 512,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content:
          "I don't understand what a Promise is in JavaScript. It seems confusing.",
      },
    ],
  });

  console.log("Educational Tutor Response:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function conciseAssistant(): Promise<void> {
  console.log("\n\n=== Concise Assistant ===\n");

  const systemPrompt = `You are a concise assistant.
Rules:
- Maximum 50 words per response
- Use bullet points when listing items
- No filler phrases like "I'd be happy to help"
- Get straight to the point`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 100,
    system: systemPrompt,
    messages: [
      { role: "user", content: "What are the benefits of TypeScript?" },
    ],
  });

  console.log("Concise Assistant Response:");
  console.log("-".repeat(50));

  if (response.content[0].type === "text") {
    console.log(response.content[0].text);

    // Count words
    const wordCount = response.content[0].text.split(/\s+/).length;
    console.log(`\n(Word count: ${wordCount})`);
  }
}

async function multiPartSystemPrompt(): Promise<void> {
  console.log("\n\n=== Technical Documentation Writer ===\n");

  const systemPrompt = `<role>
You are a technical documentation writer for a software company.
</role>

<style>
- Use clear, professional language
- Include code examples when relevant
- Structure content with headers and bullet points
- Avoid jargon; explain technical terms
</style>

<constraints>
- Responses should be suitable for developer documentation
- Always include a "Quick Start" section for how-to content
- Include "Common Pitfalls" when explaining complex topics
</constraints>`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 800,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: "Write documentation for using async/await in TypeScript.",
      },
    ],
  });

  console.log("Technical Documentation:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function main(): Promise<void> {
  await codeReviewer();
  await jsonApi();
  await educationalTutor();
  await conciseAssistant();
  await multiPartSystemPrompt();
}

main().catch(console.error);
