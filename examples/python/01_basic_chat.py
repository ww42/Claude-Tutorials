"""
Basic Chat Example

Demonstrates the simplest way to interact with Claude using the Messages API.
This example shows how to send a single message and receive a response.

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 01_basic_chat.py

Expected Output:
    Response: [Claude's answer about Python]

    Model: claude-sonnet-4-5-20250929
    Stop reason: end_turn
    Input tokens: 14
    Output tokens: [varies]
"""

from anthropic import Anthropic


def basic_chat():
    """Send a simple message to Claude and print the response."""
    # Initialize the client (uses ANTHROPIC_API_KEY environment variable)
    client = Anthropic()

    # Create a message
    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        messages=[
            {"role": "user", "content": "What are three great things about Python?"}
        ]
    )

    # Print the response text
    print("Response:", response.content[0].text)

    # Print metadata
    print(f"\nModel: {response.model}")
    print(f"Stop reason: {response.stop_reason}")
    print(f"Input tokens: {response.usage.input_tokens}")
    print(f"Output tokens: {response.usage.output_tokens}")


def multi_turn_conversation():
    """Demonstrate a multi-turn conversation with Claude."""
    client = Anthropic()

    # Build conversation history
    messages = [
        {"role": "user", "content": "My name is Alice and I'm learning to code."},
    ]

    # First turn
    response1 = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=256,
        messages=messages
    )
    print("Claude:", response1.content[0].text)

    # Add Claude's response and user's follow-up to history
    messages.append({"role": "assistant", "content": response1.content[0].text})
    messages.append({"role": "user", "content": "What's my name? What am I learning?"})

    # Second turn - Claude remembers context
    response2 = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=256,
        messages=messages
    )
    print("\nClaude:", response2.content[0].text)


if __name__ == "__main__":
    print("=== Basic Chat Example ===\n")
    basic_chat()

    print("\n\n=== Multi-turn Conversation ===\n")
    multi_turn_conversation()
