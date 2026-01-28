"""
System Prompts Example

Demonstrates how to use system prompts to configure Claude's behavior,
personality, and response style.

System prompts are instructions that shape how Claude responds across
the entire conversation. They're useful for:
- Setting Claude's role or persona
- Establishing response format requirements
- Providing context about the task or domain
- Setting behavioral guidelines

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 03_system_prompts.py

Expected Output:
    Various responses demonstrating different Claude personas
"""

from anthropic import Anthropic


def code_reviewer():
    """Claude as a senior code reviewer."""
    client = Anthropic()

    system_prompt = """You are a senior software engineer conducting code reviews.
When reviewing code:
1. First identify what the code does
2. Point out any bugs or potential issues
3. Suggest improvements for readability and performance
4. Be constructive and explain your reasoning
5. Use a friendly, mentoring tone

Keep reviews concise but thorough."""

    code_to_review = '''
def calc(x):
    r = []
    for i in range(len(x)):
        if x[i] % 2 == 0:
            r.append(x[i] * 2)
    return r
'''

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=1024,
        system=system_prompt,
        messages=[
            {"role": "user", "content": f"Please review this code:\n```python{code_to_review}```"}
        ]
    )

    print("Code Review:")
    print("-" * 50)
    print(response.content[0].text)


def json_api():
    """Claude as a JSON-only API."""
    client = Anthropic()

    system_prompt = """You are a JSON API. You ONLY respond with valid JSON.
Never include explanations, markdown, or any other text outside the JSON.
If you cannot process a request, respond with: {"error": "description"}"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=256,
        system=system_prompt,
        messages=[
            {"role": "user", "content": "Extract the following: Name is John Smith, age 32, works at TechCorp"}
        ]
    )

    print("\nJSON API Response:")
    print("-" * 50)
    print(response.content[0].text)

    # Parse the JSON to verify it's valid
    import json
    try:
        data = json.loads(response.content[0].text)
        print("\nParsed successfully:", data)
    except json.JSONDecodeError as e:
        print(f"\nJSON parse error: {e}")


def educational_tutor():
    """Claude as a patient educational tutor."""
    client = Anthropic()

    system_prompt = """You are a patient, encouraging tutor helping students learn programming.

Teaching approach:
- Use simple analogies and real-world examples
- Break complex topics into small, digestible pieces
- Ask guiding questions instead of giving direct answers
- Celebrate small wins and progress
- If a student is confused, try a different explanation approach

Always end your response with a simple question to check understanding."""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=512,
        system=system_prompt,
        messages=[
            {"role": "user", "content": "I don't understand what a function is in Python. It seems confusing."}
        ]
    )

    print("\nEducational Tutor Response:")
    print("-" * 50)
    print(response.content[0].text)


def concise_assistant():
    """Claude with strict length constraints."""
    client = Anthropic()

    system_prompt = """You are a concise assistant.
Rules:
- Maximum 50 words per response
- Use bullet points when listing items
- No filler phrases like "I'd be happy to help"
- Get straight to the point"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=100,
        system=system_prompt,
        messages=[
            {"role": "user", "content": "What are the benefits of unit testing?"}
        ]
    )

    print("\nConcise Assistant Response:")
    print("-" * 50)
    print(response.content[0].text)

    # Count words
    word_count = len(response.content[0].text.split())
    print(f"\n(Word count: {word_count})")


def multi_part_system_prompt():
    """Using a structured multi-part system prompt."""
    client = Anthropic()

    system_prompt = """<role>
You are a technical documentation writer for a software company.
</role>

<style>
- Use clear, professional language
- Include code examples when relevant
- Structure content with headers and bullet points
- Avoid jargon; explain technical terms
</style>

<constraints>
- Responses should be suitable for developer documentation
- Always include a "Quick Start" section for how-to content
- Include "Common Pitfalls" when explaining complex topics
</constraints>"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=800,
        system=system_prompt,
        messages=[
            {"role": "user", "content": "Write documentation for using environment variables in Python."}
        ]
    )

    print("\nTechnical Documentation:")
    print("-" * 50)
    print(response.content[0].text)


if __name__ == "__main__":
    print("=== Code Reviewer Persona ===\n")
    code_reviewer()

    print("\n\n=== JSON API Persona ===")
    json_api()

    print("\n\n=== Educational Tutor Persona ===")
    educational_tutor()

    print("\n\n=== Concise Assistant ===")
    concise_assistant()

    print("\n\n=== Technical Documentation Writer ===")
    multi_part_system_prompt()
