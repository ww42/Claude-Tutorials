/**
 * Streaming Response Example
 *
 * Demonstrates how to stream responses from Claude in real-time.
 * Streaming is useful for long responses where you want to show
 * output as it's generated rather than waiting for completion.
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 02_streaming.ts
 *
 * Expected Output:
 *   [Text appears incrementally as Claude generates it]
 */

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function basicStreaming(): Promise<void> {
  console.log("=== Basic Streaming ===\n");
  console.log("Claude is writing a story (streaming):\n");
  console.log("-".repeat(50));

  // Use the stream method
  const stream = await client.messages.stream({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 500,
    messages: [
      {
        role: "user",
        content: "Write a very short story about a robot learning to paint.",
      },
    ],
  });

  // Process the stream
  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      process.stdout.write(event.delta.text);
    }
  }

  console.log("\n" + "-".repeat(50));
}

async function streamingWithHelpers(): Promise<void> {
  console.log("\n\n=== Streaming with Helpers ===\n");
  console.log("Claude is explaining recursion:\n");

  const stream = client.messages.stream({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 300,
    messages: [
      { role: "user", content: "Explain recursion in 2-3 sentences." },
    ],
  });

  // Use the text stream helper for simpler code
  stream.on("text", (text) => {
    process.stdout.write(text);
  });

  // Wait for completion and get final message
  const finalMessage = await stream.finalMessage();

  console.log("\n");
  console.log(
    `\nTotal tokens: ${finalMessage.usage.input_tokens + finalMessage.usage.output_tokens}`
  );
}

async function collectStreamingResponse(): Promise<void> {
  console.log("\n=== Collecting Streaming Response ===\n");

  const chunks: string[] = [];

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 200,
    messages: [
      { role: "user", content: "List 3 TypeScript tips in one sentence each." },
    ],
  });

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      chunks.push(event.delta.text);
      process.stdout.write("."); // Progress indicator
    }
  }

  const fullResponse = chunks.join("");
  console.log("\n\nCollected response:");
  console.log(fullResponse);
}

async function streamingWithEvents(): Promise<void> {
  console.log("\n\n=== Streaming with All Events ===\n");

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 150,
    messages: [{ role: "user", content: "What is 2 + 2? Answer briefly." }],
  });

  for await (const event of stream) {
    switch (event.type) {
      case "message_start":
        console.log("[Message started]");
        break;
      case "content_block_start":
        console.log("[Content block started]");
        break;
      case "content_block_delta":
        if (event.delta.type === "text_delta") {
          process.stdout.write(event.delta.text);
        }
        break;
      case "content_block_stop":
        console.log("\n[Content block stopped]");
        break;
      case "message_stop":
        console.log("[Message complete]");
        break;
    }
  }
}

async function main(): Promise<void> {
  await basicStreaming();
  await streamingWithHelpers();
  await collectStreamingResponse();
  await streamingWithEvents();
}

main().catch(console.error);
