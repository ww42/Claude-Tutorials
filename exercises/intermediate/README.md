# Intermediate Exercises

These exercises focus on prompt engineering and more advanced API usage.

## Exercise 1: Few-Shot Classification

**Objective:** Build a sentiment classifier using few-shot prompting.

**Task:**
1. Create 5 example reviews with sentiments (positive, negative, neutral)
2. Build a prompt that teaches Claude your classification format
3. Test with 10 new reviews you write
4. Calculate accuracy

**Test Cases to Include:**
- Clear positive review
- Clear negative review
- Mixed sentiment (positive and negative points)
- Sarcastic review
- Very short review (1-2 words like "Great!" or "Terrible.")

**Expected Output Format:**
```json
{
    "sentiment": "positive|negative|neutral|mixed",
    "confidence": 0.0-1.0,
    "reasoning": "brief explanation"
}
```

---

## Exercise 2: Structured Data Extraction

**Objective:** Extract structured information from unstructured text.

**Task:**
Extract event information from these texts:
1. "Join us for the Annual Tech Conference on March 15th, 2025 at the Marriott Downtown. Tickets are $200 early bird, $250 at the door. Contact events@techconf.com for group discounts."
2. "Movie night this Friday at 8 PM! We're watching Inception at Sarah's place (123 Oak Street). Bring snacks!"
3. "URGENT: Emergency board meeting tomorrow at 9 AM in Conference Room B. All executives must attend. No call-in option available."

**Extract These Fields:**
- event_name
- date/time
- location
- cost (if any)
- contact_info (if any)
- urgency (low/medium/high)
- type (social/business/conference)

**Challenge:**
Handle missing fields gracefully with null or "not specified"

---

## Exercise 3: Chain of Thought Prompting

**Objective:** Improve accuracy on complex problems using CoT.

**Task:**
Solve these problems with and without chain-of-thought, comparing accuracy:

1. **Logic Puzzle:**
   "In a race, Alex finished before Ben. Charlie finished after Dana. Ben finished before Dana. Who came in last?"

2. **Math Word Problem:**
   "A store offers 20% off, then an additional 15% off the discounted price. If an item originally costs $100, what is the final price?"

3. **Code Debugging:**
   "What's wrong with this code and what will it output?
   ```python
   def factorial(n):
       if n == 0:
           return 1
       return n * factorial(n)
   ```"

**Compare Approaches:**
- Simple prompt: Just ask the question
- CoT prompt: Add "Think through this step by step..."
- Structured CoT: Use `<thinking>` tags

---

## Exercise 4: Error Handling and Retry Logic

**Objective:** Build robust API interactions.

**Task:**
Create a function that:
1. Makes an API call
2. Handles RateLimitError with exponential backoff
3. Handles AuthenticationError with a clear message
4. Handles network errors with retries
5. Logs all attempts and outcomes

**Requirements:**
- Maximum 5 retries
- Exponential backoff: 1s, 2s, 4s, 8s, 16s
- Return a clear status object

**Starter Code:**

```python
from anthropic import Anthropic, RateLimitError, AuthenticationError, APIConnectionError
import time

def robust_api_call(messages, max_retries=5):
    """
    Make a robust API call with error handling and retries.

    Returns:
        {
            "success": bool,
            "response": str or None,
            "attempts": int,
            "error": str or None
        }
    """
    # Your implementation here
    pass
```

---

## Exercise 5: Streaming Progress Indicator

**Objective:** Build a user-friendly streaming interface.

**Task:**
Create a CLI tool that:
1. Accepts a user question as input
2. Shows a spinner/loading indicator while waiting for the first token
3. Streams the response with proper formatting
4. Shows final statistics (tokens used, time taken)

**Bonus Features:**
- Syntax highlighting for code blocks
- Word wrapping at terminal width
- Color coding (question in blue, answer in green)

---

## Exercise 6: Prompt Chaining

**Objective:** Break complex tasks into manageable steps.

**Task:**
Build a "Research Assistant" that:
1. Takes a topic as input
2. Step 1: Generates 5 research questions about the topic
3. Step 2: For each question, generates a brief answer
4. Step 3: Synthesizes all answers into a summary
5. Step 4: Suggests 3 areas for further research

**Example Input:** "Quantum Computing"

**Chain Structure:**
```
[Topic] → [Questions] → [Answers] → [Summary] → [Further Research]
```

---

## Exercise 7: Validation Pattern

**Objective:** Implement self-validation for improved accuracy.

**Task:**
Create a code review system that:
1. Takes code as input
2. First pass: Identify potential issues
3. Second pass: Validate each issue (is it actually a problem?)
4. Third pass: Prioritize issues by severity
5. Final output: Validated, prioritized list of issues

**Test Code:**

```python
def process_data(items):
    result = []
    for i in range(len(items)):
        if items[i] != None:
            result.append(items[i].upper())
    return result
```

---

## Success Criteria

For each exercise:
- [ ] Code runs without errors
- [ ] Output matches expected format
- [ ] Edge cases are handled
- [ ] Code is readable and commented

## Tips

1. **Test incrementally** - Don't write everything at once
2. **Save example outputs** - Useful for debugging and documentation
3. **Try variations** - Small prompt changes can have big effects
4. **Measure performance** - Track token usage and response quality
