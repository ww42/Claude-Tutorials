# Claude Tutorials

A comprehensive tutorial repository for learning to build with Anthropic's Claude AI. This repository provides a progressive learning path from beginner to advanced topics, with practical code examples and exercises.

## Table of Contents

- [Getting Started](#getting-started)
- [Repository Structure](#repository-structure)
- [Learning Path](#learning-path)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Examples](#examples)
- [Exercises](#exercises)
- [Resources](#resources)
- [Contributing](#contributing)
- [License](#license)

## Getting Started

### Prerequisites

- Python 3.9+ or Node.js 18+
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

**Python:**
```bash
pip install anthropic
```

**TypeScript/JavaScript:**
```bash
npm install @anthropic-ai/sdk
```

### Set Your API Key

```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

## Repository Structure

```
Claude-Tutorials/
├── README.md                    # This file
├── docs/                        # Detailed tutorials and guides
│   ├── 01-getting-started.md    # First steps with Claude
│   ├── 02-core-concepts.md      # Understanding Claude's capabilities
│   ├── 03-prompt-engineering.md # Best practices for prompting
│   ├── 04-patterns.md           # Common patterns and anti-patterns
│   ├── 05-tool-use.md           # Function calling and tools
│   └── 06-troubleshooting.md    # Common issues and solutions
├── examples/                    # Working code samples
│   ├── python/                  # Python examples
│   │   ├── 01_basic_chat.py
│   │   ├── 02_streaming.py
│   │   ├── 03_system_prompts.py
│   │   ├── 04_multishot.py
│   │   ├── 05_tool_use.py
│   │   └── 06_vision.py
│   └── typescript/              # TypeScript examples
│       ├── 01_basic_chat.ts
│       ├── 02_streaming.ts
│       ├── 03_system_prompts.ts
│       ├── 04_multishot.ts
│       ├── 05_tool_use.ts
│       └── 06_vision.ts
├── exercises/                   # Practice problems
│   ├── beginner/
│   ├── intermediate/
│   └── advanced/
├── resources/                   # Links and references
│   └── links.md
├── CONTRIBUTING.md
└── LICENSE
```

## Learning Path

### Beginner Level
1. **[Getting Started](docs/01-getting-started.md)** - Set up your environment and make your first API call
2. **[Core Concepts](docs/02-core-concepts.md)** - Understand messages, roles, and basic API structure

### Intermediate Level
3. **[Prompt Engineering](docs/03-prompt-engineering.md)** - Master techniques for effective prompting
4. **[Patterns & Anti-Patterns](docs/04-patterns.md)** - Learn what works and what to avoid

### Advanced Level
5. **[Tool Use](docs/05-tool-use.md)** - Extend Claude with custom functions
6. **[Troubleshooting](docs/06-troubleshooting.md)** - Debug common issues

## Quick Start

### Python

```python
from anthropic import Anthropic

client = Anthropic()

message = client.messages.create(
    model="claude-sonnet-4-5-20250929",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Hello, Claude! What can you help me with?"}
    ]
)

print(message.content[0].text)
```

### TypeScript

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const message = await client.messages.create({
    model: "claude-sonnet-4-5-20250929",
    max_tokens: 1024,
    messages: [
        { role: "user", content: "Hello, Claude! What can you help me with?" }
    ]
});

console.log(message.content[0].text);
```

## Documentation

| Guide | Description |
|-------|-------------|
| [Getting Started](docs/01-getting-started.md) | Installation, setup, and your first API call |
| [Core Concepts](docs/02-core-concepts.md) | Messages, roles, models, and API structure |
| [Prompt Engineering](docs/03-prompt-engineering.md) | Techniques for effective prompting |
| [Patterns](docs/04-patterns.md) | Common patterns and anti-patterns |
| [Tool Use](docs/05-tool-use.md) | Function calling and extending Claude |
| [Troubleshooting](docs/06-troubleshooting.md) | Common issues and solutions |

## Examples

All examples are tested and runnable. Each example includes comments explaining the concepts demonstrated.

### Python Examples
- [Basic Chat](examples/python/01_basic_chat.py) - Simple message exchange
- [Streaming](examples/python/02_streaming.py) - Stream responses in real-time
- [System Prompts](examples/python/03_system_prompts.py) - Configure Claude's behavior
- [Multishot Prompting](examples/python/04_multishot.py) - Few-shot learning examples
- [Tool Use](examples/python/05_tool_use.py) - Function calling
- [Vision](examples/python/06_vision.py) - Image analysis

### TypeScript Examples
- [Basic Chat](examples/typescript/01_basic_chat.ts) - Simple message exchange
- [Streaming](examples/typescript/02_streaming.ts) - Stream responses in real-time
- [System Prompts](examples/typescript/03_system_prompts.ts) - Configure Claude's behavior
- [Multishot Prompting](examples/typescript/04_multishot.ts) - Few-shot learning examples
- [Tool Use](examples/typescript/05_tool_use.ts) - Function calling
- [Vision](examples/typescript/06_vision.ts) - Image analysis

## Exercises

Practice what you've learned with hands-on exercises:

- **[Beginner Exercises](exercises/beginner/)** - Basic API usage and simple prompts
- **[Intermediate Exercises](exercises/intermediate/)** - Prompt engineering challenges
- **[Advanced Exercises](exercises/advanced/)** - Complex integrations and tool use

## Resources

- **[Official Anthropic Documentation](https://docs.anthropic.com)**
- **[API Reference](https://docs.anthropic.com/en/api)**
- **[Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)**
- **[Python SDK](https://github.com/anthropics/anthropic-sdk-python)**
- **[TypeScript SDK](https://github.com/anthropics/anthropic-sdk-typescript)**

See [resources/links.md](resources/links.md) for a complete list of helpful resources.

## Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with Claude by the community. For the latest updates and best practices, always refer to the [official Anthropic documentation](https://docs.anthropic.com).
