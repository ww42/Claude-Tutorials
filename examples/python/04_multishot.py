"""
Multishot (Few-Shot) Prompting Example

Demonstrates how to use examples in prompts to guide Claude's output.
Few-shot prompting is highly effective for:
- Consistent output formatting
- Task-specific behavior
- Handling edge cases
- Classification tasks

Prerequisites:
    pip install anthropic

Usage:
    export ANTHROPIC_API_KEY="your-api-key"
    python 04_multishot.py

Expected Output:
    Responses that match the format and style of provided examples
"""

from anthropic import Anthropic
import json


def sentiment_classification():
    """Use examples to teach sentiment classification format."""
    client = Anthropic()

    # Provide diverse examples that cover different cases
    prompt = """Classify the sentiment of customer reviews. Return JSON with sentiment and confidence.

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
Output:"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=200,
        messages=[{"role": "user", "content": prompt}]
    )

    print("Sentiment Classification:")
    print("-" * 50)
    result = response.content[0].text.strip()
    print(result)

    # Validate JSON
    try:
        parsed = json.loads(result)
        print(f"\nParsed: sentiment={parsed['sentiment']}, confidence={parsed['confidence']}")
    except json.JSONDecodeError:
        print("\n(Note: Response was not pure JSON)")


def code_translation():
    """Use examples to teach code translation patterns."""
    client = Anthropic()

    prompt = """Translate Python code to JavaScript. Include equivalent functionality and idiomatic JS style.

Example 1:
Python:
```python
def greet(name):
    return f"Hello, {name}!"
```
JavaScript:
```javascript
function greet(name) {
    return `Hello, ${name}!`;
}
```

Example 2:
Python:
```python
numbers = [1, 2, 3, 4, 5]
squared = [x ** 2 for x in numbers]
```
JavaScript:
```javascript
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(x => x ** 2);
```

Example 3:
Python:
```python
data = {"name": "Alice", "age": 30}
if "name" in data:
    print(data["name"])
```
JavaScript:
```javascript
const data = { name: "Alice", age: 30 };
if ("name" in data) {
    console.log(data.name);
}
```

Now translate:
Python:
```python
def filter_adults(people):
    return [p for p in people if p.get("age", 0) >= 18]
```
JavaScript:"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}]
    )

    print("\nCode Translation:")
    print("-" * 50)
    print(response.content[0].text)


def structured_extraction():
    """Use examples to extract structured data from text."""
    client = Anthropic()

    prompt = """Extract event information from text and format as structured data.

Example 1:
Text: "Join us for the Tech Conference on March 15, 2025 at the Convention Center. Tickets are $50."
Extracted:
- event_name: Tech Conference
- date: 2025-03-15
- location: Convention Center
- price: $50
- type: conference

Example 2:
Text: "Sarah's birthday party is this Saturday at 7 PM at her house. Bring a gift!"
Extracted:
- event_name: Sarah's birthday party
- date: [this Saturday]
- time: 7:00 PM
- location: her house
- price: free
- type: party
- notes: bring a gift

Example 3:
Text: "Weekly yoga class every Tuesday from 6-7 AM at Sunrise Studio. Drop-in rate: $15/class."
Extracted:
- event_name: Weekly yoga class
- date: every Tuesday
- time: 6:00 AM - 7:00 AM
- location: Sunrise Studio
- price: $15/class
- type: fitness class
- recurring: yes

Now extract:
Text: "Don't miss the annual charity gala on December 31st at Grand Hotel ballroom. Black tie required. Tickets $200 per person, proceeds go to local schools."
Extracted:"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}]
    )

    print("\nStructured Extraction:")
    print("-" * 50)
    print(response.content[0].text)


def error_message_improvement():
    """Use examples to teach error message writing style."""
    client = Anthropic()

    prompt = """Improve technical error messages to be user-friendly while preserving technical details.

Example 1:
Original: "NullPointerException at line 42"
Improved: "Oops! We hit a snag - the data we expected wasn't there. (Technical: NullPointerException at line 42). Try refreshing the page or contact support if this continues."

Example 2:
Original: "Connection refused: ECONNREFUSED 127.0.0.1:5432"
Improved: "We couldn't reach the database server right now. This might be temporary - please try again in a few moments. (Technical: ECONNREFUSED 127.0.0.1:5432)"

Example 3:
Original: "TypeError: Cannot read property 'email' of undefined"
Improved: "We couldn't load your profile information. Please log out and log back in to fix this. (Technical: TypeError - missing user object)"

Now improve:
Original: "HTTP 429 Too Many Requests - Rate limit exceeded"
Improved:"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=200,
        messages=[{"role": "user", "content": prompt}]
    )

    print("\nError Message Improvement:")
    print("-" * 50)
    print(response.content[0].text)


def chain_of_thought_examples():
    """Combine few-shot with chain-of-thought reasoning."""
    client = Anthropic()

    prompt = """Solve word math problems step by step.

Example 1:
Problem: A store has 50 apples. They sell 23 apples in the morning and receive 15 new apples. How many do they have?
Thinking:
1. Start with: 50 apples
2. Sold in morning: -23 apples → 50 - 23 = 27 apples
3. Received new: +15 apples → 27 + 15 = 42 apples
Answer: 42 apples

Example 2:
Problem: If 3 workers can paint a room in 6 hours, how long would it take 6 workers?
Thinking:
1. Total work = 3 workers × 6 hours = 18 worker-hours
2. With 6 workers: 18 worker-hours ÷ 6 workers = 3 hours
Answer: 3 hours

Now solve:
Problem: A train travels at 60 mph for 2 hours, then at 40 mph for 3 hours. What is the total distance traveled?
Thinking:"""

    response = client.messages.create(
        model="claude-sonnet-4-5-20250929",
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}]
    )

    print("\nChain-of-Thought Problem Solving:")
    print("-" * 50)
    print(response.content[0].text)


if __name__ == "__main__":
    print("=== Sentiment Classification ===\n")
    sentiment_classification()

    print("\n\n=== Code Translation ===")
    code_translation()

    print("\n\n=== Structured Extraction ===")
    structured_extraction()

    print("\n\n=== Error Message Improvement ===")
    error_message_improvement()

    print("\n\n=== Chain-of-Thought Examples ===")
    chain_of_thought_examples()
