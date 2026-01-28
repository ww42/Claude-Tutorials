# Core Concepts

Understanding Claude's core concepts is essential for building effective applications. This guide covers the fundamental building blocks of the Claude API.

## The Messages API

The Messages API is the primary way to interact with Claude. It uses a conversation-based format where you send a list of messages and receive a response.

### Basic Structure

```python
from anthropic import Anthropic

client = Anthropic()

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",  # Required: which model to use
    max_tokens=1024,                      # Required: maximum response length
    messages=[                            # Required: the conversation
        {"role": "user", "content": "Hello!"}
    ]
)
```

## Roles

There are three roles in Claude conversations:

### User Role
Messages from the human user:

```python
{"role": "user", "content": "What is machine learning?"}
```

### Assistant Role
Claude's responses (also used for conversation history):

```python
{"role": "assistant", "content": "Machine learning is a subset of AI..."}
```

### System Role
High-level instructions that shape Claude's behavior (set separately):

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    system="You are a helpful coding assistant who explains concepts clearly.",
    messages=[{"role": "user", "content": "Explain recursion"}]
)
```

## Multi-Turn Conversations

Build conversations by including the full message history:

```python
messages = [
    {"role": "user", "content": "My name is Alice."},
    {"role": "assistant", "content": "Hello Alice! Nice to meet you."},
    {"role": "user", "content": "What's my name?"}
]

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=messages
)

print(response.content[0].text)
# Output: Your name is Alice.
```

## Context Window

Claude has a context window that limits the total tokens (input + output) in a conversation:

| Model | Context Window |
|-------|----------------|
| Claude Opus 4.5 | 200,000 tokens |
| Claude Sonnet 4.5 | 200,000 tokens |
| Claude Haiku 3.5 | 200,000 tokens |

### Token Counting

Monitor your token usage:

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a haiku about coding."}]
)

print(f"Input tokens: {response.usage.input_tokens}")
print(f"Output tokens: {response.usage.output_tokens}")
print(f"Total tokens: {response.usage.input_tokens + response.usage.output_tokens}")
```

### Rough Token Estimation

As a rough guide:
- 1 token ≈ 4 characters in English
- 100 tokens ≈ 75 words
- 1,000 tokens ≈ 750 words or ~1.5 pages

## Content Types

Claude supports multiple content types in messages:

### Text Content

```python
{"role": "user", "content": "Hello, Claude!"}

# Or explicitly:
{"role": "user", "content": [{"type": "text", "text": "Hello, Claude!"}]}
```

### Image Content (Vision)

```python
import base64

# From file
with open("image.png", "rb") as f:
    image_data = base64.standard_b64encode(f.read()).decode("utf-8")

message = {
    "role": "user",
    "content": [
        {
            "type": "image",
            "source": {
                "type": "base64",
                "media_type": "image/png",
                "data": image_data
            }
        },
        {"type": "text", "text": "What's in this image?"}
    ]
}
```

### Image from URL

```python
message = {
    "role": "user",
    "content": [
        {
            "type": "image",
            "source": {
                "type": "url",
                "url": "https://example.com/image.jpg"
            }
        },
        {"type": "text", "text": "Describe this image."}
    ]
}
```

## Streaming Responses

For real-time output, use streaming:

```python
with client.messages.stream(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a short story."}]
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

### TypeScript Streaming

```typescript
const stream = client.messages.stream({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    messages: [{ role: "user", content: "Write a short story." }]
});

for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        process.stdout.write(event.delta.text);
    }
}
```

## Stop Reasons

Understanding why Claude stopped generating:

| Stop Reason | Description |
|-------------|-------------|
| `end_turn` | Natural completion |
| `max_tokens` | Hit the `max_tokens` limit |
| `stop_sequence` | Hit a custom stop sequence |
| `tool_use` | Claude wants to use a tool |

```python
response = client.messages.create(...)

if response.stop_reason == "max_tokens":
    print("Warning: Response was truncated")
elif response.stop_reason == "end_turn":
    print("Response completed naturally")
```

## Custom Stop Sequences

Stop generation at specific strings:

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    stop_sequences=["END", "STOP", "---"],
    messages=[{"role": "user", "content": "List three items, then write END"}]
)
```

## Temperature and Sampling

Control response randomness:

```python
# More deterministic (good for factual tasks)
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    temperature=0.0,  # 0.0 to 1.0
    messages=[{"role": "user", "content": "What is 2+2?"}]
)

# More creative (good for brainstorming)
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    temperature=1.0,
    messages=[{"role": "user", "content": "Write a creative story opening."}]
)
```

### Temperature Guidelines

| Temperature | Use Case |
|-------------|----------|
| 0.0 | Factual answers, code generation, data extraction |
| 0.3-0.5 | Balanced responses, summarization |
| 0.7-1.0 | Creative writing, brainstorming, exploration |

## Top-P (Nucleus Sampling)

Alternative to temperature for controlling randomness:

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    top_p=0.9,  # Consider tokens making up 90% of probability mass
    messages=[{"role": "user", "content": "Suggest project ideas."}]
)
```

> **Note:** Use either `temperature` or `top_p`, not both. Anthropic recommends using `temperature` for most cases.

## Error Handling

Handle common errors gracefully:

```python
from anthropic import Anthropic, APIError, RateLimitError, AuthenticationError

client = Anthropic()

try:
    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=[{"role": "user", "content": "Hello!"}]
    )
except AuthenticationError:
    print("Invalid API key")
except RateLimitError:
    print("Rate limited - wait and retry")
except APIError as e:
    print(f"API error: {e}")
```

## Best Practices

1. **Always set a reasonable `max_tokens`** - Prevents unexpectedly long responses
2. **Handle errors gracefully** - Implement retry logic for transient errors
3. **Monitor token usage** - Track costs and stay within context limits
4. **Use streaming for long responses** - Better user experience
5. **Include conversation context** - Help Claude maintain coherence

## Next Steps

- **[Prompt Engineering](03-prompt-engineering.md)** - Learn techniques for better results
- **[Patterns & Anti-Patterns](04-patterns.md)** - Common patterns and what to avoid
- **[Tool Use](05-tool-use.md)** - Extend Claude with custom functions
