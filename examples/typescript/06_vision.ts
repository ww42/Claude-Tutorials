/**
 * Vision (Image Analysis) Example
 *
 * Demonstrates how to send images to Claude for analysis.
 * Claude can analyze images from:
 * - Base64 encoded data
 * - URLs
 *
 * Supported formats: JPEG, PNG, GIF, WebP
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 06_vision.ts
 *
 * Expected Output:
 *   Claude's analysis of the images
 */

import Anthropic from "@anthropic-ai/sdk";
import * as fs from "fs";
import * as path from "path";

const client = new Anthropic();

async function analyzeImageFromUrl(): Promise<void> {
  console.log("=== Analyzing Image from URL ===\n");

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "url",
                url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/PNG_transparency_demonstration_1.png/300px-PNG_transparency_demonstration_1.png",
              },
            },
            {
              type: "text",
              text: "What do you see in this image? Describe it in detail.",
            },
          ],
        },
      ],
    });

    console.log("Image Analysis (from URL):");
    console.log("-".repeat(50));
    if (response.content[0].type === "text") {
      console.log(response.content[0].text);
    }
  } catch (error) {
    console.log(`URL analysis failed: ${error}`);
  }
}

async function analyzeImageFromBase64(imagePath: string): Promise<void> {
  console.log("\n=== Analyzing Image from Base64 ===\n");

  // Check if file exists
  if (!fs.existsSync(imagePath)) {
    console.log(`Image not found: ${imagePath}`);
    console.log("Demonstrating with a text-based description...\n");

    const response = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 256,
      messages: [
        {
          role: "user",
          content:
            "Describe what you might see in a typical code editor screenshot.",
        },
      ],
    });

    if (response.content[0].type === "text") {
      console.log(response.content[0].text);
    }
    return;
  }

  // Read and encode the image
  const imageBuffer = fs.readFileSync(imagePath);
  const base64Data = imageBuffer.toString("base64");

  // Determine media type
  const ext = path.extname(imagePath).toLowerCase();
  const mediaTypes: Record<string, Anthropic.ImageBlockParam["source"]["media_type"]> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
  };
  const mediaType = mediaTypes[ext] || "image/png";

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType,
              data: base64Data,
            },
          },
          {
            type: "text",
            text: "Analyze this image in detail. Describe what you see.",
          },
        ],
      },
    ],
  });

  console.log(`Image Analysis (${path.basename(imagePath)}):`);
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function compareImages(): Promise<void> {
  console.log("\n=== Multiple Image Comparison Demo ===\n");
  console.log("-".repeat(50));

  // Demo with text since we don't have actual images
  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 512,
    messages: [
      {
        role: "user",
        content: `If I showed you two screenshots:
Image 1: A simple React component with a button
Image 2: A complex React component with multiple hooks and effects

How would you compare them in terms of complexity and maintainability?`,
      },
    ],
  });

  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function imageToCode(): Promise<void> {
  console.log("\n=== Image to Code Demo ===\n");
  console.log("-".repeat(50));

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Imagine you're looking at a wireframe sketch showing:
- A navigation bar with logo and menu items
- A hero section with a headline and CTA button
- A features grid with 3 cards
- A footer with links

Generate the HTML and Tailwind CSS code for this layout.`,
      },
    ],
  });

  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function analyzeChart(): Promise<void> {
  console.log("\n=== Chart Analysis Demo ===\n");
  console.log("-".repeat(50));

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 512,
    messages: [
      {
        role: "user",
        content: `If you were analyzing a line chart showing website traffic over 12 months with:
- January: 10,000 visitors
- March: 15,000 visitors (launch of new feature)
- June: 25,000 visitors
- September: 20,000 visitors (summer dip)
- December: 35,000 visitors (holiday season)

What insights and recommendations would you provide?`,
      },
    ],
  });

  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

/**
 * Helper function to build a message with multiple images
 */
function buildImageMessage(
  images: Array<{ type: "url" | "base64"; data: string }>,
  text: string
): Anthropic.MessageParam {
  const content: Anthropic.ContentBlockParam[] = [];

  for (const img of images) {
    if (img.type === "url") {
      content.push({
        type: "image",
        source: {
          type: "url",
          url: img.data,
        },
      });
    } else if (img.type === "base64" && fs.existsSync(img.data)) {
      const imageBuffer = fs.readFileSync(img.data);
      const base64Data = imageBuffer.toString("base64");
      const ext = path.extname(img.data).toLowerCase();

      const mediaTypes: Record<string, Anthropic.ImageBlockParam["source"]["media_type"]> = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".webp": "image/webp",
      };

      content.push({
        type: "image",
        source: {
          type: "base64",
          media_type: mediaTypes[ext] || "image/png",
          data: base64Data,
        },
      });
    }
  }

  content.push({ type: "text", text });

  return { role: "user", content };
}

async function main(): Promise<void> {
  console.log("=== Vision Examples ===\n");

  await analyzeImageFromUrl();

  console.log("\n" + "=".repeat(60));

  await compareImages();

  console.log("\n" + "=".repeat(60));

  await imageToCode();

  console.log("\n" + "=".repeat(60));

  await analyzeChart();

  console.log("\n" + "=".repeat(60));
  console.log("\nNote: For production use with actual images:");
  console.log(
    "- Use analyzeImageFromBase64('path/to/image.png') for local files"
  );
  console.log(
    "- Use the buildImageMessage() helper for multi-image requests"
  );
  console.log("- Maximum image size: 20MB per image");
  console.log("- Supported formats: JPEG, PNG, GIF, WebP");
}

main().catch(console.error);
