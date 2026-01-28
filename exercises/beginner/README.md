# Beginner Exercises

These exercises will help you get comfortable with the Claude API basics.

## Exercise 1: Hello Claude

**Objective:** Make your first API call and understand the response structure.

**Task:**
1. Create a new Python or TypeScript file
2. Initialize the Anthropic client
3. Send the message: "Hello! Please introduce yourself in exactly 3 sentences."
4. Print the response text, token usage, and stop reason

**Expected Outcome:**
- A 3-sentence response from Claude
- Understanding of `input_tokens`, `output_tokens`, and `stop_reason`

**Bonus Challenge:**
- Try different `max_tokens` values (50, 100, 500) and observe how it affects the response

---

## Exercise 2: Temperature Exploration

**Objective:** Understand how temperature affects response creativity.

**Task:**
1. Create a prompt: "Write a one-sentence description of a sunset."
2. Send this prompt 3 times with `temperature=0.0`
3. Send it 3 times with `temperature=1.0`
4. Compare the responses

**Questions to Answer:**
- What patterns do you notice at temperature 0.0?
- How do responses vary at temperature 1.0?
- When would you use each setting?

**Starter Code:**

```python
from anthropic import Anthropic

client = Anthropic()

prompt = "Write a one-sentence description of a sunset."

# Your code here: Loop through temperatures and collect responses
```

---

## Exercise 3: Multi-turn Conversation

**Objective:** Build a simple conversation that maintains context.

**Task:**
Create a conversation flow:
1. Tell Claude your name and favorite programming language
2. Ask Claude to recommend a project for beginners in that language
3. Ask a follow-up question about the recommendation
4. Ask Claude to recall your name and language

**Expected Outcome:**
- Claude should remember information from earlier in the conversation
- The follow-up should be contextually relevant

**Starter Code:**

```python
from anthropic import Anthropic

client = Anthropic()

messages = []

# First message
messages.append({"role": "user", "content": "..."})
response1 = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=256,
    messages=messages
)
messages.append({"role": "assistant", "content": response1.content[0].text})

# Continue the conversation...
```

---

## Exercise 4: System Prompt Personas

**Objective:** Learn how system prompts shape Claude's behavior.

**Task:**
Create three different personas using system prompts:
1. A pirate who explains things in nautical terms
2. A formal butler who is extremely polite
3. A sports commentator who makes everything exciting

**Test Each Persona:**
Ask each persona: "What is a variable in programming?"

**Starter Code:**

```python
from anthropic import Anthropic

client = Anthropic()

personas = {
    "pirate": "You are a pirate who explains programming concepts using nautical metaphors...",
    "butler": "You are a formal English butler...",
    "commentator": "You are an enthusiastic sports commentator..."
}

question = "What is a variable in programming?"

# Your code here: Test each persona
```

---

## Exercise 5: Formatting Control

**Objective:** Practice getting consistent output formats.

**Task:**
Get Claude to respond in different formats:
1. JSON format: Extract name, age, and occupation from: "John is a 32-year-old software engineer."
2. Markdown table: Convert "Python: easy, JavaScript: medium, Rust: hard" into a table
3. Numbered list: "Name 5 popular programming languages"

**Success Criteria:**
- JSON should be valid and parseable
- Markdown should render correctly
- List should be consistently numbered

---

## Solutions

Solutions are available in the `solutions/` folder after you've attempted each exercise.

## Tips for Success

1. **Read error messages carefully** - They often tell you exactly what's wrong
2. **Start simple** - Get basic functionality working before adding complexity
3. **Print intermediate values** - Debug by seeing what's happening at each step
4. **Check the documentation** - The [official docs](https://docs.anthropic.com) have detailed examples
