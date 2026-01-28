/**
 * Multishot (Few-Shot) Prompting Example
 *
 * Demonstrates how to use examples in prompts to guide Claude's output.
 * Few-shot prompting is highly effective for:
 * - Consistent output formatting
 * - Task-specific behavior
 * - Handling edge cases
 * - Classification tasks
 *
 * Prerequisites:
 *   npm install @anthropic-ai/sdk
 *
 * Usage:
 *   export ANTHROPIC_API_KEY="your-api-key"
 *   npx ts-node 04_multishot.ts
 *
 * Expected Output:
 *   Responses that match the format and style of provided examples
 */

import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

interface SentimentResult {
  sentiment: string;
  confidence: number;
  key_phrases: string[];
}

async function sentimentClassification(): Promise<void> {
  console.log("=== Sentiment Classification ===\n");

  const prompt = `Classify the sentiment of customer reviews. Return JSON with sentiment and confidence.

Example 1:
Review: "Absolutely love this product! Best purchase ever!"
Output: {"sentiment": "positive", "confidence": 0.95, "key_phrases": ["love", "best purchase ever"]}

Example 2:
Review: "Terrible quality. Broke after one week. Want refund."
Output: {"sentiment": "negative", "confidence": 0.90, "key_phrases": ["terrible quality", "broke", "refund"]}

Example 3:
Review: "It's okay. Does what it says but nothing special."
Output: {"sentiment": "neutral", "confidence": 0.75, "key_phrases": ["okay", "nothing special"]}

Example 4:
Review: "Great features but customer service was awful."
Output: {"sentiment": "mixed", "confidence": 0.80, "key_phrases": ["great features", "awful service"]}

Now classify:
Review: "The delivery was fast but the product doesn't match the description."
Output:`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 200,
    messages: [{ role: "user", content: prompt }],
  });

  console.log("Sentiment Classification:");
  console.log("-".repeat(50));

  if (response.content[0].type === "text") {
    const result = response.content[0].text.trim();
    console.log(result);

    // Validate JSON
    try {
      const parsed: SentimentResult = JSON.parse(result);
      console.log(
        `\nParsed: sentiment=${parsed.sentiment}, confidence=${parsed.confidence}`
      );
    } catch {
      console.log("\n(Note: Response was not pure JSON)");
    }
  }
}

async function codeTranslation(): Promise<void> {
  console.log("\n\n=== Code Translation ===\n");

  const prompt = `Translate TypeScript code to Python. Include equivalent functionality and idiomatic Python style.

Example 1:
TypeScript:
\`\`\`typescript
function greet(name: string): string {
    return \`Hello, \${name}!\`;
}
\`\`\`
Python:
\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"
\`\`\`

Example 2:
TypeScript:
\`\`\`typescript
const numbers: number[] = [1, 2, 3, 4, 5];
const squared = numbers.map(x => x ** 2);
\`\`\`
Python:
\`\`\`python
numbers: list[int] = [1, 2, 3, 4, 5]
squared = [x ** 2 for x in numbers]
\`\`\`

Example 3:
TypeScript:
\`\`\`typescript
interface User {
    name: string;
    age: number;
}
const user: User = { name: "Alice", age: 30 };
\`\`\`
Python:
\`\`\`python
from dataclasses import dataclass

@dataclass
class User:
    name: str
    age: int

user = User(name="Alice", age=30)
\`\`\`

Now translate:
TypeScript:
\`\`\`typescript
async function fetchUsers(): Promise<User[]> {
    const response = await fetch('/api/users');
    return response.json();
}
\`\`\`
Python:`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 300,
    messages: [{ role: "user", content: prompt }],
  });

  console.log("Code Translation:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function structuredExtraction(): Promise<void> {
  console.log("\n\n=== Structured Extraction ===\n");

  const prompt = `Extract API endpoint information from documentation and format as structured data.

Example 1:
Text: "GET /users - Returns a list of all users. Requires authentication. Response: Array of User objects."
Extracted:
- method: GET
- path: /users
- description: Returns a list of all users
- auth_required: true
- response_type: User[]

Example 2:
Text: "POST /login - Authenticates user with email and password. Returns JWT token on success."
Extracted:
- method: POST
- path: /login
- description: Authenticates user with email and password
- auth_required: false
- response_type: { token: string }
- request_body: { email: string, password: string }

Now extract:
Text: "DELETE /users/:id - Removes a user by ID. Admin role required. Returns 204 on success, 404 if user not found."
Extracted:`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 300,
    messages: [{ role: "user", content: prompt }],
  });

  console.log("Structured Extraction:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function errorMessageImprovement(): Promise<void> {
  console.log("\n\n=== Error Message Improvement ===\n");

  const prompt = `Improve technical error messages to be user-friendly while preserving technical details.

Example 1:
Original: "TypeError: Cannot read property 'map' of undefined"
Improved: "We couldn't display the list because the data hasn't loaded yet. Try refreshing the page. (Technical: TypeError - undefined array)"

Example 2:
Original: "CORS policy: No 'Access-Control-Allow-Origin'"
Improved: "The server isn't configured to accept requests from this website. Please contact the API administrator. (Technical: CORS policy violation)"

Example 3:
Original: "ENOENT: no such file or directory, open './config.json'"
Improved: "Configuration file not found. Make sure 'config.json' exists in the project root. (Technical: ENOENT - file not found)"

Now improve:
Original: "UnhandledPromiseRejection: Network request failed"
Improved:`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 200,
    messages: [{ role: "user", content: prompt }],
  });

  console.log("Error Message Improvement:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function chainOfThoughtExamples(): Promise<void> {
  console.log("\n\n=== Chain-of-Thought Problem Solving ===\n");

  const prompt = `Solve programming logic problems step by step.

Example 1:
Problem: What does this code output? \`[1,2,3].reduce((a,b) => a + b, 0)\`
Thinking:
1. reduce() iterates through array with accumulator
2. Initial value is 0
3. First iteration: 0 + 1 = 1
4. Second iteration: 1 + 2 = 3
5. Third iteration: 3 + 3 = 6
Answer: 6

Example 2:
Problem: What's the time complexity of nested loops iterating n items each?
Thinking:
1. Outer loop runs n times
2. For each outer iteration, inner loop runs n times
3. Total iterations: n × n = n²
4. Each iteration is O(1) work
Answer: O(n²)

Now solve:
Problem: What does this code output? \`[1,2,3,4,5].filter(x => x % 2 === 0).map(x => x * 2)\`
Thinking:`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 300,
    messages: [{ role: "user", content: prompt }],
  });

  console.log("Chain-of-Thought Problem Solving:");
  console.log("-".repeat(50));
  if (response.content[0].type === "text") {
    console.log(response.content[0].text);
  }
}

async function main(): Promise<void> {
  await sentimentClassification();
  await codeTranslation();
  await structuredExtraction();
  await errorMessageImprovement();
  await chainOfThoughtExamples();
}

main().catch(console.error);
