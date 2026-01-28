# Prompt Engineering Best Practices

Prompt engineering is the art and science of crafting inputs that help Claude produce the best possible outputs. This guide covers proven techniques from Anthropic's official documentation.

## Core Principles

### 1. Be Clear and Direct

The golden rule: **If a colleague with minimal context would be confused by your prompt, Claude will be too.**

**Instead of:**
```
Can you help me with some code stuff?
```

**Write:**
```
Write a Python function that takes a list of numbers and returns the sum of all even numbers in the list. Include type hints and a docstring.
```

### 2. Tell Claude What TO Do (Not What NOT to Do)

Claude 4 models respond better to positive instructions.

**Instead of:**
```
Don't use markdown. Don't be verbose.
```

**Write:**
```
Respond in plain text paragraphs. Keep your response under 100 words.
```

### 3. Provide Context

Give Claude the information it needs to succeed.

**Instead of:**
```
Fix the bug.
```

**Write:**
```
I'm building a REST API with Flask. The following endpoint should return user data, but it's raising a KeyError when the user doesn't exist. Here's the code:

[code snippet]

Modify the code to handle missing users by returning a 404 response with an appropriate error message.
```

## Key Techniques

### System Prompts

Use system prompts to set Claude's role and behavior:

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    system="""You are a senior Python developer conducting a code review.
    Focus on:
    - Code correctness and potential bugs
    - Performance implications
    - Security vulnerabilities
    - Adherence to PEP 8 style guidelines

    Be constructive and explain your reasoning.""",
    messages=[{"role": "user", "content": "Review this code:\n\n" + code}]
)
```

### Multishot Prompting (Few-Shot Learning)

Provide examples to guide Claude's output format and style:

```python
prompt = """Convert the following customer feedback into structured JSON.

Example 1:
Input: "The product arrived late but works great!"
Output: {"sentiment": "mixed", "topics": ["delivery", "quality"], "delivery_issue": true, "quality_positive": true}

Example 2:
Input: "Terrible customer service, won't buy again."
Output: {"sentiment": "negative", "topics": ["customer_service"], "will_repurchase": false}

Example 3:
Input: "Love it! Fast shipping and exactly as described."
Output: {"sentiment": "positive", "topics": ["delivery", "accuracy"], "delivery_issue": false, "accurate_description": true}

Now convert this feedback:
Input: "Good quality but a bit overpriced for what you get."
Output:"""

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=256,
    messages=[{"role": "user", "content": prompt}]
)
```

**Best Practices for Examples:**
- Use 3-5 diverse, representative examples
- Cover edge cases you expect to encounter
- Ensure examples match your desired output format exactly
- Order examples from simple to complex

### Chain of Thought (CoT)

Ask Claude to think step-by-step for complex problems:

```python
prompt = """A store has the following sale:
- 20% off all items over $50
- An additional 10% off if you spend over $100 (applied after the first discount)
- $15 flat shipping for orders under $75 (after discounts)
- Free shipping for orders $75 or more (after discounts)

Calculate the final cost for buying: a $60 shirt, a $45 jacket, and $30 pants.

Think through this step by step in <thinking> tags, then provide the final answer."""

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": prompt}]
)
```

### Using XML Tags for Structure

XML tags help organize complex prompts:

```python
prompt = """<context>
You are analyzing customer support tickets for a SaaS company.
The company offers three products: Basic, Pro, and Enterprise.
</context>

<task>
Categorize the following ticket and suggest a response.
</task>

<ticket>
Subject: Can't access my dashboard
Message: I've been trying to log in all morning but keep getting an error.
I need to access my reports for a meeting in 2 hours. This is urgent!
Account: john@company.com (Pro plan)
</ticket>

<output_format>
Category: [billing/technical/feature_request/account]
Priority: [low/medium/high/critical]
Suggested response: [your response here]
</output_format>"""
```

### Prefilling Claude's Response

Start Claude's response to guide the format:

```python
response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "List three benefits of exercise in JSON format."},
        {"role": "assistant", "content": '{"benefits": ['}
    ]
)

# Claude will continue from '{"benefits": ['
```

### Role Prompting

Assign Claude a specific role or persona:

```python
system_prompt = """You are Dr. Sarah Chen, a computer science professor with 20 years
of experience teaching algorithms. You explain concepts using real-world analogies
and check for understanding by asking follow-up questions. You're patient but
encourage students to think critically."""

response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    system=system_prompt,
    messages=[{"role": "user", "content": "Can you explain how binary search works?"}]
)
```

## Prompt Templates

### Code Generation Template

```python
template = """<context>
Language: {language}
Framework: {framework}
Existing code style: {style_notes}
</context>

<requirements>
{requirements}
</requirements>

<constraints>
- Follow the existing code style
- Include error handling
- Add appropriate comments
- Write unit tests if applicable
</constraints>

Generate the code:"""
```

### Analysis Template

```python
template = """Analyze the following {content_type} and provide insights.

<content>
{content}
</content>

<analysis_framework>
1. Summary: Brief overview in 2-3 sentences
2. Key Points: Main takeaways (bullet points)
3. Strengths: What works well
4. Weaknesses: Areas for improvement
5. Recommendations: Actionable suggestions
</analysis_framework>

Provide your analysis:"""
```

### Data Extraction Template

```python
template = """Extract the following information from the text below.

<text>
{text}
</text>

<fields_to_extract>
- name: Full name of any person mentioned
- date: Any dates (format as YYYY-MM-DD)
- location: Any places or addresses
- amount: Any monetary values
- action_items: Any tasks or next steps
</fields_to_extract>

Return the extracted data as JSON. Use null for fields not found.

Extracted data:"""
```

## Advanced Techniques

### Prompt Chaining

Break complex tasks into sequential prompts:

```python
# Step 1: Research
research_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": f"Research the key aspects of {topic}. List 5-7 main points."}]
)

# Step 2: Outline
outline_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": f"Based on these points:\n{research_response.content[0].text}\n\nCreate a detailed outline for an article."}]
)

# Step 3: Write
article_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=2048,
    messages=[{"role": "user", "content": f"Write a full article based on this outline:\n{outline_response.content[0].text}"}]
)
```

### Self-Critique and Refinement

Ask Claude to review and improve its own work:

```python
# Initial generation
initial_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Write a function to validate email addresses."}]
)

# Self-critique
critique_response = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Write a function to validate email addresses."},
        {"role": "assistant", "content": initial_response.content[0].text},
        {"role": "user", "content": "Review this code for edge cases, security issues, and improvements. Then provide an improved version."}
    ]
)
```

## Claude 4 Specific Tips

Claude 4 models have enhanced instruction-following capabilities:

1. **Be Explicit**: Claude 4 excels with clear, specific instructions
2. **Provide Motivation**: Explain WHY an instruction matters
3. **Watch Your Examples**: Claude 4 pays close attention to examples - ensure they demonstrate exactly what you want
4. **Use Parallel Tool Calling**: Claude 4 can execute multiple tools simultaneously

```python
# Claude 4 example with motivation
prompt = """Generate a product description for this item.

IMPORTANT: Keep the description under 150 words because this will be displayed
on mobile devices where space is limited and users scan quickly.

Product: Wireless Bluetooth Earbuds
Features: Active noise cancellation, 30-hour battery, IPX5 water resistant

Description:"""
```

## Common Mistakes to Avoid

1. **Vague instructions** - Be specific about format, length, and style
2. **Missing context** - Provide relevant background information
3. **Contradictory instructions** - Ensure your requirements are consistent
4. **Over-constraining** - Leave room for Claude's capabilities
5. **Ignoring examples** - Few-shot prompting significantly improves results

## Testing and Iteration

1. **Start simple** - Begin with basic prompts and add complexity
2. **Test edge cases** - Try unusual inputs to find weaknesses
3. **Compare outputs** - Test different prompt variations
4. **Collect failures** - Learn from cases where Claude underperforms
5. **Iterate systematically** - Change one thing at a time

## Next Steps

- **[Patterns & Anti-Patterns](04-patterns.md)** - Common patterns and what to avoid
- **[Tool Use](05-tool-use.md)** - Extend Claude with custom functions
- **[Examples](../examples/)** - See these techniques in action
