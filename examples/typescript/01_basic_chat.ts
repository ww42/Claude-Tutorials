/**
 * Basic Chat Example
 *
 * Demonstrates the simplest way to interact with Claude using the Messages API.
 * This example shows how to send a single message and receive a response.
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 01_basic_chat.ts
 *
 * Expected Output:
 *   Response: [Claude's answer about TypeScript]
 */

import Anthropic from "@anthropic-ai/sdk";

// Initialize the client (uses ANTHROPIC_API_KEY environment variable)
const client = new Anthropic();

async function basicChat(): Promise<void> {
  console.log("=== Basic Chat Example ===\n");

  // Create a message
  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    messages: [
      { role: "user", content: "What are three great things about TypeScript?" },
    ],
  });

  // Print the response text
  if (response.content[0].type === "text") {
    console.log("Response:", response.content[0].text);
  }

  // Print metadata
  console.log(`\nModel: ${response.model}`);
  console.log(`Stop reason: ${response.stop_reason}`);
  console.log(`Input tokens: ${response.usage.input_tokens}`);
  console.log(`Output tokens: ${response.usage.output_tokens}`);
}

async function multiTurnConversation(): Promise<void> {
  console.log("\n\n=== Multi-turn Conversation ===\n");

  // Build conversation history
  const messages: Anthropic.MessageParam[] = [
    { role: "user", content: "My name is Bob and I'm building a web app." },
  ];

  // First turn
  const response1 = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 256,
    messages,
  });

  const firstResponse =
    response1.content[0].type === "text" ? response1.content[0].text : "";
  console.log("Claude:", firstResponse);

  // Add Claude's response and user's follow-up to history
  messages.push({ role: "assistant", content: firstResponse });
  messages.push({
    role: "user",
    content: "What's my name? What am I building?",
  });

  // Second turn - Claude remembers context
  const response2 = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 256,
    messages,
  });

  if (response2.content[0].type === "text") {
    console.log("\nClaude:", response2.content[0].text);
  }
}

async function main(): Promise<void> {
  await basicChat();
  await multiTurnConversation();
}

main().catch(console.error);
