# Advanced Exercises

These exercises cover tool use, complex integrations, and production-ready patterns.

## Exercise 1: Build a Calculator Tool

**Objective:** Create a complete tool use implementation.

**Task:**
Build a calculator that Claude can use with these operations:
- Basic math: add, subtract, multiply, divide
- Advanced: power, square root, logarithm
- Trigonometry: sin, cos, tan (in degrees)
- Memory: store result, recall, clear

**Requirements:**
1. Define all tool schemas
2. Implement tool execution
3. Handle the full tool use loop
4. Support chained calculations ("calculate sqrt(16), then multiply by 3")

**Test Cases:**
- "What's 15% of 230?"
- "Calculate the hypotenuse of a right triangle with sides 3 and 4"
- "What's sin(30) + cos(60)?"
- "Store 42, then multiply by 2, then add the stored value"

---

## Exercise 2: Multi-Tool Agent

**Objective:** Build an agent that orchestrates multiple tools.

**Task:**
Create an agent with these tools:
1. **Web Search** (simulated): Returns search results for a query
2. **Calculator**: Performs calculations
3. **Note Taker**: Saves and retrieves notes
4. **Timer**: Starts/stops timers, tracks elapsed time

**Scenario to Handle:**
"Research the current population of Tokyo, calculate what 1% of that would be, and save the result with a note explaining the calculation."

**Requirements:**
- Agent decides which tools to use
- Handle tool calls in correct order
- Manage dependencies between tool results
- Provide a coherent final answer

---

## Exercise 3: Parallel Tool Execution

**Objective:** Optimize performance with parallel tool calls.

**Task:**
Claude 4 supports parallel tool execution. Build a system that:
1. Detects when multiple independent tools can be called
2. Executes them in parallel
3. Aggregates results correctly
4. Measures performance improvement

**Test Scenario:**
"What's the weather in New York, Los Angeles, and Chicago? Also calculate 15 * 23 and 89 + 42."

**Compare:**
- Sequential execution time
- Parallel execution time
- Speedup factor

---

## Exercise 4: Conversation Memory System

**Objective:** Implement persistent conversation memory.

**Task:**
Build a system that:
1. Maintains conversation history
2. Summarizes old messages when context gets long
3. Stores key facts separately for quick retrieval
4. Handles context window limits gracefully

**Memory Components:**
- Short-term: Recent messages (last 10)
- Medium-term: Summarized older messages
- Long-term: Extracted facts and preferences

**Test Scenario:**
Have a 50+ message conversation where you share various facts about yourself, then test recall at different points.

---

## Exercise 5: Guardrails Implementation

**Objective:** Build a production-safe prompt wrapper.

**Task:**
Create a `SafeClaudeClient` class that:
1. Validates inputs before sending
2. Filters outputs for sensitive content
3. Enforces rate limits
4. Logs all interactions
5. Implements circuit breaker pattern

**Guardrails to Implement:**
- Block prompts containing banned keywords
- Truncate inputs over a maximum length
- Redact PII from outputs (emails, phone numbers)
- Limit requests per minute
- Block after N consecutive errors

**Starter Code:**

```python
class SafeClaudeClient:
    def __init__(self, config):
        self.client = Anthropic()
        self.config = config
        self.request_count = 0
        self.error_count = 0

    def validate_input(self, prompt):
        # Check for banned content, length, etc.
        pass

    def filter_output(self, response):
        # Redact PII, check for prohibited content
        pass

    def send_message(self, prompt, **kwargs):
        # Full implementation with all safeguards
        pass
```

---

## Exercise 6: Streaming Tool Use

**Objective:** Handle tool use with streaming responses.

**Task:**
Build a system that:
1. Streams Claude's response as it generates
2. Detects when Claude wants to use a tool
3. Pauses streaming, executes tool, resumes
4. Shows a coherent output to the user

**Challenge:**
The streaming API provides tool calls as they're generated. Handle the case where Claude uses multiple tools in sequence, streaming the "thinking" between calls.

---

## Exercise 7: Image Analysis Pipeline

**Objective:** Build a multi-image analysis system.

**Task:**
Create a system that:
1. Accepts multiple images (up to 5)
2. Analyzes each image individually
3. Compares images to find similarities/differences
4. Generates a comprehensive report

**Use Cases to Support:**
- Compare product photos for quality control
- Analyze before/after images
- Review multiple design mockups

---

## Exercise 8: Automated Prompt Optimization

**Objective:** Build a system that improves prompts automatically.

**Task:**
Create a prompt optimizer that:
1. Takes a base prompt and test cases
2. Runs the prompt against test cases
3. Evaluates output quality
4. Iteratively improves the prompt
5. Reports on improvements

**Optimization Strategies:**
- Add examples (few-shot)
- Restructure instructions
- Add constraints
- Change formatting

**Test Case:**
Optimize a prompt for extracting dates from text, starting with:
"Extract all dates from this text: {text}"

---

## Exercise 9: Build a Code Interpreter

**Objective:** Allow Claude to write and execute code.

**Task:**
Build a safe code execution environment where Claude can:
1. Write Python code to solve problems
2. Execute code in a sandbox
3. See output/errors
4. Iterate on the solution

**Safety Requirements:**
- Timeout for long-running code
- Memory limits
- No file system access
- No network access
- Restricted imports

**Test Scenario:**
"Write code to find all prime numbers up to 100 and calculate their sum."

---

## Exercise 10: Production Deployment Checklist

**Objective:** Prepare your Claude integration for production.

**Task:**
Create a complete deployment-ready implementation with:

1. **Configuration Management**
   - Environment-based settings
   - Secrets management
   - Feature flags

2. **Monitoring**
   - Request/response logging
   - Token usage tracking
   - Error rate monitoring
   - Latency tracking

3. **Reliability**
   - Retry logic with backoff
   - Circuit breaker
   - Fallback responses
   - Graceful degradation

4. **Testing**
   - Unit tests for prompt templates
   - Integration tests for tool use
   - Load testing results
   - Prompt regression tests

**Deliverables:**
- Production-ready code
- Monitoring dashboard design
- Runbook for common issues
- Cost projection spreadsheet

---

## Evaluation Criteria

For each exercise:
- [ ] Functionality: Does it work correctly?
- [ ] Robustness: Does it handle edge cases?
- [ ] Performance: Is it efficient?
- [ ] Code Quality: Is it maintainable?
- [ ] Documentation: Is it well-explained?

## Tips for Success

1. **Start with pseudocode** - Plan before coding
2. **Build incrementally** - Get each piece working before combining
3. **Test edge cases** - What happens with unexpected input?
4. **Measure everything** - Tokens, latency, accuracy
5. **Document decisions** - Why did you make each choice?
