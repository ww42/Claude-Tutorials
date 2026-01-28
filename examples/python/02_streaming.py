"""
Streaming Response Example

Demonstrates how to stream responses from Claude in real-time.
Streaming is useful for long responses where you want to show
output as it's generated rather than waiting for completion.

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 02_streaming.py

Expected Output:
    [Text appears incrementally as Claude generates it]
"""

from anthropic import Anthropic


def basic_streaming():
    """Stream a response and print tokens as they arrive."""
    client = Anthropic()

    print("Claude is writing a story (streaming):\n")
    print("-" * 50)

    # Use the stream context manager
    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=500,
        messages=[
            {"role": "user", "content": "Write a very short story about a robot learning to paint."}
        ]
    ) as stream:
        for text in stream.text_stream:
            print(text, end="", flush=True)

    print("\n" + "-" * 50)


def streaming_with_events():
    """Stream with access to all event types for more control."""
    client = Anthropic()

    print("\nClaude is explaining recursion (with events):\n")

    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=300,
        messages=[
            {"role": "user", "content": "Explain recursion in 2-3 sentences."}
        ]
    ) as stream:
        for event in stream:
            # Access different event types
            if event.type == "content_block_start":
                print("[START]", end="")
            elif event.type == "content_block_delta":
                if hasattr(event.delta, 'text'):
                    print(event.delta.text, end="", flush=True)
            elif event.type == "content_block_stop":
                print("[END]")
            elif event.type == "message_stop":
                print("\n[Message complete]")

    # Get final message with usage stats
    final_message = stream.get_final_message()
    print(f"\nTotal tokens used: {final_message.usage.input_tokens + final_message.usage.output_tokens}")


def collect_streaming_response():
    """Collect a streaming response into a complete string."""
    client = Anthropic()

    chunks = []

    with client.messages.stream(
        model="claude-sonnet-4-5-20250929",
        max_tokens=200,
        messages=[
            {"role": "user", "content": "List 3 Python tips in one sentence each."}
        ]
    ) as stream:
        for text in stream.text_stream:
            chunks.append(text)
            print(".", end="", flush=True)  # Progress indicator

    full_response = "".join(chunks)
    print("\n\nCollected response:")
    print(full_response)


if __name__ == "__main__":
    print("=== Basic Streaming ===\n")
    basic_streaming()

    print("\n=== Streaming with Events ===")
    streaming_with_events()

    print("\n=== Collecting Streaming Response ===\n")
    collect_streaming_response()
