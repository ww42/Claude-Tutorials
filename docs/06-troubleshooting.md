# Troubleshooting Guide

Common issues and solutions when working with Claude.

## Authentication Errors

### `AuthenticationError: No API key provided`

**Problem:** The SDK can't find your API key.

**Solutions:**

1. Check that the environment variable is set:
```bash
echo $ANTHROPIC_API_KEY
```

2. Set it if missing:
```bash
export ANTHROPIC_API_KEY="your-key-here"
```

3. Or pass it explicitly:
```python
from anthropic import Anthropic
client = Anthropic(api_key="your-key-here")
```

4. Restart your terminal/IDE after setting environment variables.

### `AuthenticationError: Invalid API key`

**Problem:** The API key is malformed or revoked.

**Solutions:**
1. Verify the key in your [Anthropic Console](https://console.anthropic.com/)
2. Check for extra whitespace or characters
3. Generate a new key if necessary
4. Ensure you're using the correct key for your environment (test vs production)

## Rate Limiting

### `RateLimitError: Rate limit exceeded`

**Problem:** You've exceeded your API rate limits.

**Solutions:**

1. **Implement exponential backoff:**
```python
import time
from anthropic import Anthropic, RateLimitError

client = Anthropic()

def call_with_retry(messages, max_retries=5):
    for attempt in range(max_retries):
        try:
            return client.messages.create(
                model="claude-sonnet-4-5-20250929",
                max_tokens=1024,
                messages=messages
            )
        except RateLimitError as e:
            if attempt == max_retries - 1:
                raise
            wait_time = 2 ** attempt  # 1, 2, 4, 8, 16 seconds
            print(f"Rate limited. Waiting {wait_time}s...")
            time.sleep(wait_time)
```

2. **Check your usage limits** in the Anthropic Console
3. **Reduce request frequency** in your application
4. **Consider upgrading** your plan for higher limits

## Context Length Errors

### `InvalidRequestError: max_tokens exceeds context window`

**Problem:** Your input + max_tokens exceeds the model's context window.

**Solutions:**

1. **Reduce input length:**
```python
def truncate_to_tokens(text, max_tokens=150000):
    # Rough estimate: 1 token ≈ 4 characters
    max_chars = max_tokens * 4
    if len(text) > max_chars:
        return text[:max_chars] + "...[truncated]"
    return text
```

2. **Reduce max_tokens:**
```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=500,  # Reduce from 1024
    messages=messages
)
```

3. **Summarize long content** before sending:
```python
# First, summarize
summary_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1000,
    messages=[{
        "role": "user",
        "content": f"Summarize this document in 500 words:\n\n{long_document}"
    }]
)

# Then, use the summary
final_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{
        "role": "user",
        "content": f"Based on this summary, answer: {question}\n\nSummary: {summary_response.content[0].text}"
    }]
)
```

## Response Quality Issues

### Claude's responses are too short

**Solutions:**

1. **Increase max_tokens:**
```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=4096,  # Increase limit
    messages=messages
)
```

2. **Explicitly request length:**
```
Provide a detailed explanation of at least 500 words covering all aspects of the topic.
```

3. **Check stop_reason:**
```python
if response.stop_reason == "max_tokens":
    print("Response was truncated - increase max_tokens")
```

### Claude's responses are inconsistent

**Solutions:**

1. **Lower temperature for consistency:**
```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    temperature=0.0,  # More deterministic
    messages=messages
)
```

2. **Use few-shot examples:**
```python
prompt = """Here are examples of the format I need:

Example 1:
Input: "hello"
Output: {"greeting": "hello", "language": "english"}

Example 2:
Input: "bonjour"
Output: {"greeting": "bonjour", "language": "french"}

Now process this:
Input: "hola"
Output:"""
```

3. **Add explicit format instructions:**
```
Always respond with valid JSON in exactly this format:
{"key1": "value", "key2": "value"}
Do not include any other text before or after the JSON.
```

### Claude refuses to complete a task

**Solutions:**

1. **Provide more context** about legitimate use:
```
I'm a cybersecurity researcher conducting authorized penetration testing.
I need to understand common SQL injection patterns to better protect our systems.
```

2. **Rephrase the request** to focus on the constructive goal:
```
Instead of: "How do I hack into a database?"
Try: "What are common database security vulnerabilities and how can I protect against them?"
```

3. **Break down the task** into smaller, clearer steps

## Tool Use Issues

### Claude doesn't call the expected tool

**Solutions:**

1. **Improve tool description:**
```python
{
    "name": "search_products",
    "description": """Search the product catalog. USE THIS TOOL when the user:
    - Asks about products or items
    - Wants to find something to buy
    - Mentions product names, categories, or features
    Returns matching products with prices and availability.""",
    ...
}
```

2. **Force tool use:**
```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    tool_choice={"type": "tool", "name": "search_products"},
    messages=messages
)
```

### Tool calls have incorrect parameters

**Solutions:**

1. **Add parameter examples in the description:**
```python
"properties": {
    "date": {
        "type": "string",
        "description": "Date in YYYY-MM-DD format. Examples: '2025-01-15', '2025-12-31'"
    }
}
```

2. **Use enums for constrained values:**
```python
"properties": {
    "priority": {
        "type": "string",
        "enum": ["low", "medium", "high", "critical"],
        "description": "Task priority level"
    }
}
```

3. **Validate and provide feedback:**
```python
def validate_tool_input(tool_name: str, tool_input: dict) -> dict:
    if tool_name == "schedule_meeting":
        if "date" in tool_input:
            try:
                datetime.strptime(tool_input["date"], "%Y-%m-%d")
            except ValueError:
                return {"error": "Invalid date format. Use YYYY-MM-DD."}
    return {"valid": True}
```

## Streaming Issues

### Stream stops unexpectedly

**Solutions:**

1. **Handle stream errors:**
```python
try:
    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=messages
    ) as stream:
        for text in stream.text_stream:
            print(text, end="", flush=True)
except Exception as e:
    print(f"\nStream error: {e}")
    # Implement retry logic
```

2. **Check for network issues** - streams are sensitive to connection stability

### Memory issues with long streams

**Solutions:**

1. **Process incrementally:**
```python
full_response = []
with client.messages.stream(...) as stream:
    for text in stream.text_stream:
        full_response.append(text)
        # Process in chunks if needed
        if len(full_response) > 1000:
            process_chunk("".join(full_response))
            full_response = []
```

## Network Errors

### `ConnectionError` or timeout

**Solutions:**

1. **Implement retry logic:**
```python
import time
from anthropic import Anthropic, APIConnectionError

def call_with_retry(messages, max_retries=3):
    for attempt in range(max_retries):
        try:
            return client.messages.create(
                model="claude-sonnet-4-5-20250929",
                max_tokens=1024,
                messages=messages
            )
        except APIConnectionError as e:
            if attempt == max_retries - 1:
                raise
            wait_time = 2 ** attempt
            print(f"Connection error. Retrying in {wait_time}s...")
            time.sleep(wait_time)
```

2. **Increase timeout:**
```python
from anthropic import Anthropic

client = Anthropic(
    timeout=60.0  # 60 seconds
)
```

3. **Check your network/firewall** settings for `api.anthropic.com`

## Debugging Tips

### Enable detailed logging

```python
import logging

# Enable HTTP-level debugging
logging.basicConfig(level=logging.DEBUG)

# Or just for httpx
import httpx
httpx_logger = logging.getLogger("httpx")
httpx_logger.setLevel(logging.DEBUG)
```

### Inspect the full response

```python
response = client.messages.create(...)

print(f"Model: {response.model}")
print(f"Stop reason: {response.stop_reason}")
print(f"Input tokens: {response.usage.input_tokens}")
print(f"Output tokens: {response.usage.output_tokens}")
print(f"Content blocks: {len(response.content)}")

for i, block in enumerate(response.content):
    print(f"Block {i}: type={block.type}")
    if hasattr(block, 'text'):
        print(f"  Text: {block.text[:100]}...")
```

### Log prompts and responses

```python
import json
from datetime import datetime

def log_conversation(messages, response, log_file="claude_log.jsonl"):
    log_entry = {
        "timestamp": datetime.now().isoformat(),
        "messages": messages,
        "response": {
            "content": [{"type": b.type, "text": getattr(b, 'text', None)} for b in response.content],
            "stop_reason": response.stop_reason,
            "usage": {
                "input_tokens": response.usage.input_tokens,
                "output_tokens": response.usage.output_tokens
            }
        }
    }
    with open(log_file, "a") as f:
        f.write(json.dumps(log_entry) + "\n")
```

## Getting Help

If you can't resolve an issue:

1. **Check the [Anthropic Status Page](https://status.anthropic.com)** for outages
2. **Review the [official documentation](https://docs.anthropic.com)**
3. **Search [GitHub Issues](https://github.com/anthropics/anthropic-sdk-python/issues)**
4. **Contact [Anthropic Support](https://support.anthropic.com)**

When reporting issues, include:
- SDK version (`pip show anthropic`)
- Python/Node.js version
- Full error message and stack trace
- Minimal code to reproduce the issue
- Request/response details (without your API key)
