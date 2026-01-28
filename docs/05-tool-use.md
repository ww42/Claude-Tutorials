# Tool Use (Function Calling)

Tool use allows Claude to interact with external functions, APIs, and services. This extends Claude's capabilities beyond text generation to take actions in the real world.

## How Tool Use Works

1. **Define tools** with names, descriptions, and input schemas
2. **Send a message** that might require tool use
3. **Claude responds** with either a text response or a tool use request
4. **Execute the tool** and return results to Claude
5. **Claude provides** the final response based on tool results

## Basic Example

### Python

```python
from anthropic import Anthropic

client = Anthropic()

# Define tools
tools = [
    {
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "input_schema": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": "The city and state, e.g. San Francisco, CA"
                },
                "unit": {
                    "type": "string",
                    "enum": ["celsius", "fahrenheit"],
                    "description": "Temperature unit"
                }
            },
            "required": ["location"]
        }
    }
]

# Make request with tools
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    messages=[{"role": "user", "content": "What's the weather in San Francisco?"}]
)

print(response.content)
print(f"Stop reason: {response.stop_reason}")
```

## Complete Tool Use Loop

```python
from anthropic import Anthropic
import json

client = Anthropic()

def get_weather(location: str, unit: str = "fahrenheit") -> dict:
    """Simulated weather API call"""
    # In real use, call an actual weather API
    return {
        "location": location,
        "temperature": 72,
        "unit": unit,
        "conditions": "sunny"
    }

def process_tool_call(tool_name: str, tool_input: dict) -> str:
    """Execute tool and return result"""
    if tool_name == "get_weather":
        result = get_weather(**tool_input)
        return json.dumps(result)
    return json.dumps({"error": f"Unknown tool: {tool_name}"})

# Define tools
tools = [
    {
        "name": "get_weather",
        "description": "Get the current weather in a given location",
        "input_schema": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": "The city and state, e.g. San Francisco, CA"
                },
                "unit": {
                    "type": "string",
                    "enum": ["celsius", "fahrenheit"],
                    "description": "Temperature unit (default: fahrenheit)"
                }
            },
            "required": ["location"]
        }
    }
]

def chat_with_tools(user_message: str):
    messages = [{"role": "user", "content": user_message}]

    while True:
        response = client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=1024,
            tools=tools,
            messages=messages
        )

        # Check if Claude wants to use a tool
        if response.stop_reason == "tool_use":
            # Find tool use blocks in response
            for block in response.content:
                if block.type == "tool_use":
                    tool_name = block.name
                    tool_input = block.input
                    tool_use_id = block.id

                    print(f"Calling tool: {tool_name}")
                    print(f"With input: {tool_input}")

                    # Execute the tool
                    result = process_tool_call(tool_name, tool_input)

                    # Add assistant response and tool result to messages
                    messages.append({"role": "assistant", "content": response.content})
                    messages.append({
                        "role": "user",
                        "content": [{
                            "type": "tool_result",
                            "tool_use_id": tool_use_id,
                            "content": result
                        }]
                    })
        else:
            # No more tool calls, return final response
            for block in response.content:
                if hasattr(block, 'text'):
                    return block.text
            return None

# Use the function
result = chat_with_tools("What's the weather like in San Francisco and New York?")
print(result)
```

## TypeScript Example

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

interface WeatherResult {
    location: string;
    temperature: number;
    unit: string;
    conditions: string;
}

function getWeather(location: string, unit: string = "fahrenheit"): WeatherResult {
    // Simulated weather API call
    return {
        location,
        temperature: 72,
        unit,
        conditions: "sunny"
    };
}

const tools: Anthropic.Tool[] = [
    {
        name: "get_weather",
        description: "Get the current weather in a given location",
        input_schema: {
            type: "object",
            properties: {
                location: {
                    type: "string",
                    description: "The city and state, e.g. San Francisco, CA"
                },
                unit: {
                    type: "string",
                    enum: ["celsius", "fahrenheit"],
                    description: "Temperature unit"
                }
            },
            required: ["location"]
        }
    }
];

async function chatWithTools(userMessage: string): Promise<string | null> {
    const messages: Anthropic.MessageParam[] = [
        { role: "user", content: userMessage }
    ];

    while (true) {
        const response = await client.messages.create({
            model: "claude-sonnet-4-5-20250929",
            max_tokens: 1024,
            tools,
            messages
        });

        if (response.stop_reason === "tool_use") {
            for (const block of response.content) {
                if (block.type === "tool_use") {
                    const input = block.input as { location: string; unit?: string };
                    const result = getWeather(input.location, input.unit);

                    messages.push({ role: "assistant", content: response.content });
                    messages.push({
                        role: "user",
                        content: [{
                            type: "tool_result",
                            tool_use_id: block.id,
                            content: JSON.stringify(result)
                        }]
                    });
                }
            }
        } else {
            for (const block of response.content) {
                if (block.type === "text") {
                    return block.text;
                }
            }
            return null;
        }
    }
}

// Usage
chatWithTools("What's the weather in Tokyo?").then(console.log);
```

## Defining Good Tools

### Tool Schema Best Practices

```python
tools = [
    {
        "name": "search_database",  # Clear, action-oriented name
        "description": """Search the product database for items matching criteria.
        Returns up to 10 results sorted by relevance.
        Use this when the user asks about products, inventory, or catalog items.""",
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "Search terms to match against product names and descriptions"
                },
                "category": {
                    "type": "string",
                    "enum": ["electronics", "clothing", "home", "sports", "all"],
                    "description": "Product category to filter by. Use 'all' for no filter."
                },
                "max_price": {
                    "type": "number",
                    "description": "Maximum price in USD. Omit for no price limit."
                },
                "in_stock_only": {
                    "type": "boolean",
                    "description": "If true, only return items currently in stock"
                }
            },
            "required": ["query"]  # Only truly required fields
        }
    }
]
```

### Tool Description Guidelines

1. **Start with what the tool does** - "Search the database", "Send an email", "Calculate shipping"
2. **Explain when to use it** - Help Claude decide between multiple tools
3. **Describe output format** - What will be returned
4. **Note limitations** - Maximum results, rate limits, etc.

## Parallel Tool Calling

Claude 4 models excel at calling multiple tools simultaneously:

```python
tools = [
    {
        "name": "get_weather",
        "description": "Get weather for a location",
        "input_schema": {
            "type": "object",
            "properties": {
                "location": {"type": "string", "description": "City name"}
            },
            "required": ["location"]
        }
    },
    {
        "name": "get_time",
        "description": "Get current time in a timezone",
        "input_schema": {
            "type": "object",
            "properties": {
                "timezone": {"type": "string", "description": "IANA timezone"}
            },
            "required": ["timezone"]
        }
    }
]

# Claude can call both tools at once
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    messages=[{
        "role": "user",
        "content": "What's the weather and time in Tokyo and London?"
    }]
)

# Response may contain multiple tool_use blocks
for block in response.content:
    if block.type == "tool_use":
        print(f"Tool: {block.name}, Input: {block.input}")
```

## Tool Choice

Control how Claude uses tools:

```python
# Let Claude decide (default)
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    tool_choice={"type": "auto"},
    messages=messages
)

# Force tool use (any tool)
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    tool_choice={"type": "any"},
    messages=messages
)

# Force specific tool
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    tool_choice={"type": "tool", "name": "get_weather"},
    messages=messages
)

# Disable tool use for this request
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    tools=tools,
    tool_choice={"type": "none"},
    messages=messages
)
```

## Error Handling

Return errors in a structured way that Claude can understand:

```python
def process_tool_call(tool_name: str, tool_input: dict) -> str:
    try:
        if tool_name == "get_weather":
            result = get_weather(**tool_input)
            return json.dumps({"success": True, "data": result})
        else:
            return json.dumps({
                "success": False,
                "error": f"Unknown tool: {tool_name}"
            })
    except ValueError as e:
        return json.dumps({
            "success": False,
            "error": f"Invalid input: {str(e)}"
        })
    except ConnectionError as e:
        return json.dumps({
            "success": False,
            "error": "Service temporarily unavailable",
            "retry": True
        })
```

## Common Tool Use Patterns

### Calculator Tool

```python
{
    "name": "calculate",
    "description": "Evaluate mathematical expressions. Supports +, -, *, /, ^, sqrt, sin, cos, tan, log, exp.",
    "input_schema": {
        "type": "object",
        "properties": {
            "expression": {
                "type": "string",
                "description": "Mathematical expression to evaluate, e.g., '2 + 2' or 'sqrt(16)'"
            }
        },
        "required": ["expression"]
    }
}
```

### Database Query Tool

```python
{
    "name": "query_database",
    "description": "Execute a read-only SQL query against the database. Returns up to 100 rows.",
    "input_schema": {
        "type": "object",
        "properties": {
            "query": {
                "type": "string",
                "description": "SQL SELECT query to execute"
            },
            "parameters": {
                "type": "array",
                "items": {"type": "string"},
                "description": "Query parameters for prepared statement placeholders"
            }
        },
        "required": ["query"]
    }
}
```

### File Operations Tool

```python
{
    "name": "read_file",
    "description": "Read the contents of a file. Returns the file content as text.",
    "input_schema": {
        "type": "object",
        "properties": {
            "path": {
                "type": "string",
                "description": "Path to the file to read"
            },
            "encoding": {
                "type": "string",
                "enum": ["utf-8", "ascii", "latin-1"],
                "description": "File encoding (default: utf-8)"
            }
        },
        "required": ["path"]
    }
}
```

## Best Practices

1. **Clear tool descriptions** - Help Claude understand when to use each tool
2. **Validate inputs** - Check tool inputs before execution
3. **Handle errors gracefully** - Return structured error messages
4. **Limit tool scope** - Each tool should do one thing well
5. **Test edge cases** - Verify behavior with unusual inputs
6. **Implement timeouts** - Prevent hanging on slow operations
7. **Log tool usage** - Track which tools are called and why

## Security Considerations

1. **Validate all inputs** before executing tools
2. **Use allowlists** for permitted operations
3. **Sanitize file paths** to prevent directory traversal
4. **Rate limit** tool executions
5. **Never execute arbitrary code** from tool inputs
6. **Log all tool calls** for audit purposes

## Next Steps

- **[Troubleshooting](06-troubleshooting.md)** - Debug common issues
- **[Tool Use Examples](../examples/python/05_tool_use.py)** - Complete working examples
- **[Official Tool Use Docs](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)** - Full API reference
