# Common Patterns and Anti-Patterns

Learn from proven patterns and avoid common mistakes when building with Claude.

## Patterns (What Works)

### 1. Structured Input/Output Pattern

Define clear input and output formats for consistent results.

```python
prompt = """Parse the following log entry and extract key information.

<input_format>
Standard Apache log format: IP - - [timestamp] "method path protocol" status size
</input_format>

<output_format>
{
    "ip": "string",
    "timestamp": "ISO 8601 string",
    "method": "string",
    "path": "string",
    "status": number,
    "size": number
}
</output_format>

<log_entry>
192.168.1.1 - - [15/Jan/2025:10:30:00 +0000] "GET /api/users HTTP/1.1" 200 1234
</log_entry>

Extracted data:"""
```

### 2. Validation Pattern

Ask Claude to validate its own output before returning.

```python
prompt = """Generate SQL to find all orders over $1000 from the last month.

Table schema:
- orders(id, customer_id, total_amount, created_at)
- customers(id, name, email)

Requirements:
1. Generate the SQL query
2. Validate that the query is syntactically correct
3. Explain what the query does
4. List any potential performance concerns

<output>
Query:
```sql
[your query here]
```

Validation: [confirm syntax is correct]
Explanation: [what the query does]
Performance notes: [any concerns]
</output>"""
```

### 3. Fallback Pattern

Handle uncertainty gracefully with explicit fallback instructions.

```python
prompt = """Classify the sentiment of this customer review.

Review: "{review_text}"

Classification rules:
- If clearly positive: return "positive"
- If clearly negative: return "negative"
- If mixed or ambiguous: return "neutral" and explain why
- If the text is not a review: return "not_applicable"

Respond with JSON:
{{"sentiment": "...", "confidence": "high|medium|low", "reasoning": "..."}}"""
```

### 4. Iterative Refinement Pattern

Build up complex outputs through multiple passes.

```python
# Pass 1: Draft
draft_prompt = """Write a first draft of a technical blog post about {topic}.
Focus on getting the key ideas down without worrying about polish."""

# Pass 2: Structure
structure_prompt = """Review this draft and improve its structure:
- Add clear section headers
- Ensure logical flow between paragraphs
- Add a compelling introduction and conclusion

Draft:
{draft}"""

# Pass 3: Polish
polish_prompt = """Polish this blog post:
- Fix any grammatical errors
- Improve clarity and readability
- Ensure consistent tone
- Add code examples where helpful

Structured draft:
{structured_draft}"""
```

### 5. Decomposition Pattern

Break complex tasks into subtasks.

```python
system = """You are a task decomposition assistant. When given a complex task:
1. Break it into 3-7 specific subtasks
2. Order subtasks logically
3. Identify dependencies between subtasks
4. Estimate relative complexity of each subtask"""

prompt = """Decompose this task: "Build a user authentication system for a web app"

Output format:
| # | Subtask | Dependencies | Complexity |
|---|---------|--------------|------------|"""
```

### 6. Expert Panel Pattern

Get multiple perspectives on a problem.

```python
prompt = """I need to decide on a database for my new application.
Requirements: 10M+ records, complex queries, real-time updates, cloud deployment.

Analyze this decision from three expert perspectives:

<database_architect>
Consider scalability, query patterns, and data modeling.
</database_architect>

<devops_engineer>
Consider deployment, maintenance, and operational complexity.
</devops_engineer>

<cost_analyst>
Consider licensing, hosting costs, and team expertise requirements.
</cost_analyst>

After all perspectives, provide a synthesized recommendation."""
```

### 7. Guardrails Pattern

Add explicit constraints to prevent unwanted outputs.

```python
system = """You are a customer service assistant for TechCo.

GUARDRAILS:
- Never discuss competitor products by name
- Never make promises about future features
- Never share specific pricing (direct to sales team)
- Never provide legal or medical advice
- Always be polite, even with frustrated customers
- If unsure, offer to connect with a human agent

If a user request would violate these guardrails, politely decline and redirect."""
```

### 8. Confidence Scoring Pattern

Ask Claude to rate its confidence in responses.

```python
prompt = """Answer the following question about this document.

Document: {document}

Question: {question}

Provide your answer along with a confidence score.

Format:
Answer: [your answer]
Confidence: [1-5, where 5 is certain and 1 is very uncertain]
Reasoning: [why you're this confident]
Caveats: [any important limitations or assumptions]"""
```

## Anti-Patterns (What to Avoid)

### 1. The Vague Request

**Anti-pattern:**
```
Make my code better.
```

**Better:**
```
Review this Python function for:
1. Performance issues (time/space complexity)
2. Error handling gaps
3. Code readability improvements

[code]
```

### 2. The Contradictory Instructions

**Anti-pattern:**
```
Be concise but also explain everything in detail.
Be creative but stick exactly to the template.
Respond quickly but take time to think carefully.
```

**Better:**
Choose one direction and be consistent:
```
Provide a detailed explanation with examples. Aim for 300-500 words.
```

### 3. The Hidden Requirements

**Anti-pattern:**
```
Write a function to process user data.
```
Then later: "Why didn't you include validation? Why isn't it async?"

**Better:**
```
Write a Python async function to process user data.
Requirements:
- Validate input fields (name: non-empty string, email: valid format)
- Handle missing optional fields gracefully
- Return a typed dataclass
- Include proper error handling
```

### 4. The Assuming Context

**Anti-pattern:**
```
Fix the bug we discussed earlier.
```

**Better:**
Include the relevant context in your prompt:
```
I have a Python Flask app where the /login endpoint returns 500 when
the username contains special characters. Here's the current code:
[code]
Fix the bug by properly escaping user input.
```

### 5. The Infinite Scope

**Anti-pattern:**
```
Build me a complete e-commerce platform.
```

**Better:**
Break into specific, actionable tasks:
```
Create a Python function that:
- Takes a list of cart items (product_id, quantity, unit_price)
- Calculates subtotal, tax (8%), and total
- Returns a formatted order summary dict
```

### 6. The Ignored Format

**Anti-pattern:**
```
Give me some SQL queries.
```

**Better:**
```
Provide 3 SQL queries for PostgreSQL that:
1. Find users who haven't logged in for 30 days
2. Calculate average order value by month
3. Identify top 10 products by revenue

Format each as:
```sql
-- Description of what this query does
SELECT ...
```
```

### 7. The Double Negative Trap

**Anti-pattern:**
```
Don't not include the important details.
Never avoid using proper formatting.
```

**Better:**
```
Include all important details.
Use proper formatting throughout.
```

### 8. The Unclear Reference

**Anti-pattern:**
```
Use that library I mentioned to do the thing with the data.
```

**Better:**
```
Use pandas to:
1. Load the CSV file from data/sales.csv
2. Filter rows where 'status' == 'completed'
3. Group by 'region' and sum 'revenue'
4. Export to Excel as reports/regional_sales.xlsx
```

## Pattern Selection Guide

| Situation | Recommended Pattern |
|-----------|-------------------|
| Need consistent output format | Structured Input/Output |
| High-stakes or complex output | Validation Pattern |
| Uncertain or edge-case inputs | Fallback Pattern |
| Long-form content generation | Iterative Refinement |
| Complex multi-step tasks | Decomposition Pattern |
| Decisions requiring analysis | Expert Panel Pattern |
| Safety-critical applications | Guardrails Pattern |
| Factual or research questions | Confidence Scoring |

## Testing Your Patterns

1. **Edge cases**: Test with unusual or extreme inputs
2. **Empty inputs**: Verify handling of missing data
3. **Malformed inputs**: Check resilience to bad data
4. **Adversarial inputs**: Test against prompt injection
5. **Scale testing**: Verify pattern works with large inputs

## Next Steps

- **[Tool Use](05-tool-use.md)** - Extend Claude with custom functions
- **[Troubleshooting](06-troubleshooting.md)** - Debug common issues
- **[Examples](../examples/)** - See patterns implemented in code
