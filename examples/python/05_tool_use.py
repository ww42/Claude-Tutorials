"""
Tool Use (Function Calling) Example

Demonstrates how to extend Claude's capabilities by giving it access to
external tools and functions. Claude will decide when to call tools
and use the results to formulate responses.

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 05_tool_use.py

Expected Output:
    Claude calling tools to answer questions and complete tasks
"""

from anthropic import Anthropic
import json
from datetime import datetime


# ============ Tool Implementations ============

def get_weather(location: str, unit: str = "fahrenheit") -> dict:
    """Simulated weather API - replace with real API in production."""
    # Simulated data
    weather_data = {
        "San Francisco": {"temp": 62, "conditions": "Foggy"},
        "New York": {"temp": 45, "conditions": "Cloudy"},
        "Miami": {"temp": 78, "conditions": "Sunny"},
        "London": {"temp": 52, "conditions": "Rainy"},
    }

    # Default for unknown locations
    data = weather_data.get(location, {"temp": 70, "conditions": "Clear"})

    if unit == "celsius":
        data["temp"] = round((data["temp"] - 32) * 5/9)

    return {
        "location": location,
        "temperature": data["temp"],
        "unit": unit,
        "conditions": data["conditions"]
    }


def calculate(expression: str) -> dict:
    """Safely evaluate mathematical expressions."""
    import math

    # Define allowed functions
    allowed_names = {
        "abs": abs, "round": round, "min": min, "max": max,
        "sum": sum, "pow": pow,
        "sqrt": math.sqrt, "sin": math.sin, "cos": math.cos,
        "tan": math.tan, "log": math.log, "log10": math.log10,
        "pi": math.pi, "e": math.e
    }

    try:
        # Safely evaluate the expression
        result = eval(expression, {"__builtins__": {}}, allowed_names)
        return {"expression": expression, "result": result}
    except Exception as e:
        return {"expression": expression, "error": str(e)}


def get_current_time(timezone: str = "UTC") -> dict:
    """Get current time in a timezone."""
    # Simplified - in production use pytz or zoneinfo
    return {
        "timezone": timezone,
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "note": "Time shown in local timezone (simulated)"
    }


# ============ Tool Definitions ============

TOOLS = [
    {
        "name": "get_weather",
        "description": "Get the current weather in a given location. Use this when the user asks about weather conditions.",
        "input_schema": {
            "type": "object",
            "properties": {
                "location": {
                    "type": "string",
                    "description": "The city name, e.g., 'San Francisco' or 'London'"
                },
                "unit": {
                    "type": "string",
                    "enum": ["celsius", "fahrenheit"],
                    "description": "Temperature unit (default: fahrenheit)"
                }
            },
            "required": ["location"]
        }
    },
    {
        "name": "calculate",
        "description": "Evaluate mathematical expressions. Supports basic arithmetic (+, -, *, /, **) and functions like sqrt, sin, cos, tan, log.",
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
    },
    {
        "name": "get_current_time",
        "description": "Get the current time, optionally in a specific timezone.",
        "input_schema": {
            "type": "object",
            "properties": {
                "timezone": {
                    "type": "string",
                    "description": "Timezone name like 'UTC', 'America/New_York', 'Europe/London'"
                }
            }
        }
    }
]


def process_tool_call(tool_name: str, tool_input: dict) -> str:
    """Execute a tool and return the result as JSON string."""
    if tool_name == "get_weather":
        result = get_weather(**tool_input)
    elif tool_name == "calculate":
        result = calculate(**tool_input)
    elif tool_name == "get_current_time":
        result = get_current_time(**tool_input)
    else:
        result = {"error": f"Unknown tool: {tool_name}"}

    return json.dumps(result)


def chat_with_tools(user_message: str, verbose: bool = True) -> str:
    """
    Have a conversation with Claude that can use tools.

    Args:
        user_message: The user's question or request
        verbose: Whether to print tool call details

    Returns:
        Claude's final response text
    """
    client = Anthropic()
    messages = [{"role": "user", "content": user_message}]

    while True:
        response = client.messages.create(
            model="claude-sonnet-4-5-20250929",
            max_tokens=1024,
            tools=TOOLS,
            messages=messages
        )

        if response.stop_reason == "tool_use":
            # Process all tool calls in the response
            tool_results = []

            for block in response.content:
                if block.type == "tool_use":
                    if verbose:
                        print(f"\n[Tool Call] {block.name}")
                        print(f"  Input: {json.dumps(block.input)}")

                    result = process_tool_call(block.name, block.input)

                    if verbose:
                        print(f"  Result: {result}")

                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": result
                    })

            # Add assistant's response and tool results to messages
            messages.append({"role": "assistant", "content": response.content})
            messages.append({"role": "user", "content": tool_results})

        else:
            # No more tool calls - extract and return final text
            for block in response.content:
                if hasattr(block, 'text'):
                    return block.text
            return ""


def main():
    print("=== Weather Query ===")
    print("\nUser: What's the weather in San Francisco and London?")
    response = chat_with_tools("What's the weather in San Francisco and London?")
    print(f"\nClaude: {response}")

    print("\n" + "=" * 60)
    print("\n=== Math Calculation ===")
    print("\nUser: What's the square root of 144 plus 5 squared?")
    response = chat_with_tools("What's the square root of 144 plus 5 squared?")
    print(f"\nClaude: {response}")

    print("\n" + "=" * 60)
    print("\n=== Multiple Tools ===")
    print("\nUser: What time is it in New York and what's the weather there?")
    response = chat_with_tools("What time is it in New York and what's the weather there?")
    print(f"\nClaude: {response}")

    print("\n" + "=" * 60)
    print("\n=== Complex Calculation ===")
    print("\nUser: If a circle has radius 5, what's its area? (Use pi)")
    response = chat_with_tools("If a circle has radius 5, what's its area? Use the formula with pi.")
    print(f"\nClaude: {response}")


if __name__ == "__main__":
    main()
