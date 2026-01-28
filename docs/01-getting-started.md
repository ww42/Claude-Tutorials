# Getting Started with Claude

This guide will walk you through setting up your environment and making your first API call to Claude.

## Prerequisites

Before you begin, you'll need:

1. **An Anthropic API Key**: Sign up at [console.anthropic.com](https://console.anthropic.com/) to get your API key
2. **Python 3.9+** or **Node.js 18+** installed on your system

## Installation

### Python

Install the Anthropic Python SDK:

```bash
pip install anthropic
```

For AWS Bedrock integration:
```bash
pip install anthropic[bedrock]
```

For Google Vertex AI integration:
```bash
pip install anthropic[vertex]
```

### TypeScript/JavaScript

Install the Anthropic TypeScript SDK:

```bash
npm install @anthropic-ai/sdk
```

## Setting Up Your API Key

The safest way to use your API key is through environment variables.

### Linux/macOS

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

To make this permanent, add it to your `~/.bashrc`, `~/.zshrc`, or `~/.profile`:

```bash
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.bashrc
source ~/.bashrc
```

### Windows (PowerShell)

```powershell
$env:ANTHROPIC_API_KEY = "your-api-key-here"
```

To make it permanent:
```powershell
[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", "your-api-key-here", "User")
```

### Windows (Command Prompt)

```cmd
set ANTHROPIC_API_KEY=your-api-key-here
```

## Your First API Call

### Python Example

```python
from anthropic import Anthropic

# Initialize the client (uses ANTHROPIC_API_KEY environment variable)
client = Anthropic()

# Create a message
message = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What is the capital of France?"}
    ]
)

# Print the response
print(message.content[0].text)
```

**Expected Output:**
```
The capital of France is Paris.
```

### TypeScript Example

```typescript
import Anthropic from '@anthropic-ai/sdk';

// Initialize the client (uses ANTHROPIC_API_KEY environment variable)
const client = new Anthropic();

async function main() {
    const message = await client.messages.create({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 1024,
        messages: [
            { role: "user", content: "What is the capital of France?" }
        ]
    });

    console.log(message.content[0].text);
}

main();
```

## Understanding the Response

The API response includes several useful fields:

```python
message = client.messages.create(...)

# The text response
print(message.content[0].text)

# The role (always "assistant" for responses)
print(message.role)

# Token usage
print(f"Input tokens: {message.usage.input_tokens}")
print(f"Output tokens: {message.usage.output_tokens}")

# Stop reason
print(f"Stop reason: {message.stop_reason}")
```

### Response Structure

| Field | Description |
|-------|-------------|
| `content` | Array of content blocks (usually text) |
| `role` | Always "assistant" for Claude's responses |
| `model` | The model that generated the response |
| `stop_reason` | Why Claude stopped generating (`end_turn`, `max_tokens`, `stop_sequence`, `tool_use`) |
| `usage` | Token counts for billing and context management |

## Available Models

| Model | Model ID | Best For |
|-------|----------|----------|
| Claude Opus 4.5 | `claude-opus-4-5-20251101` | Complex analysis, creative writing, nuanced tasks |
| Claude Sonnet 4.5 | `claude-sonnet-4-5-20250929` | Balanced performance and cost |
| Claude Haiku 3.5 | `claude-3-5-haiku-20241022` | Fast, cost-effective simple tasks |

## Common Setup Issues

### API Key Not Found

If you see `AuthenticationError: No API key provided`:

1. Check that `ANTHROPIC_API_KEY` is set correctly
2. Restart your terminal/IDE after setting the variable
3. Verify the key is valid in the Anthropic Console

### Rate Limiting

If you see rate limit errors:

1. Wait and retry with exponential backoff
2. Check your usage limits in the Anthropic Console
3. Consider upgrading your plan for higher limits

### Network Issues

If you have connection problems:

1. Check your internet connection
2. Verify no firewall is blocking `api.anthropic.com`
3. Check Anthropic's status page for outages

## Next Steps

Now that you've made your first API call, continue to:

1. **[Core Concepts](02-core-concepts.md)** - Understand messages, roles, and context
2. **[Prompt Engineering](03-prompt-engineering.md)** - Learn techniques for better results
3. **[Examples](../examples/)** - Explore working code samples

## Resources

- [Official Anthropic Documentation](https://docs.anthropic.com)
- [API Reference](https://docs.anthropic.com/en/api)
- [Python SDK GitHub](https://github.com/anthropics/anthropic-sdk-python)
- [TypeScript SDK GitHub](https://github.com/anthropics/anthropic-sdk-typescript)
