# Resources and References

A curated collection of resources for learning and building with Claude.

## Official Anthropic Resources

### Documentation
- [Official Claude Documentation](https://docs.anthropic.com) - Complete API reference and guides
- [Getting Started Guide](https://docs.anthropic.com/en/docs/get-started) - First steps with Claude
- [API Reference](https://docs.anthropic.com/en/api) - Detailed API documentation
- [Prompt Engineering Guide](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview) - Best practices for prompting

### SDKs
- [Python SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-python) - Official Python library
- [TypeScript SDK (GitHub)](https://github.com/anthropics/anthropic-sdk-typescript) - Official TypeScript library
- [Python SDK (PyPI)](https://pypi.org/project/anthropic/) - Install via pip
- [TypeScript SDK (npm)](https://www.npmjs.com/package/@anthropic-ai/sdk) - Install via npm

### Console & Tools
- [Anthropic Console](https://console.anthropic.com/) - API key management and usage
- [Prompt Generator](https://console.anthropic.com/dashboard) - AI-powered prompt creation tool
- [API Status Page](https://status.anthropic.com/) - Service health monitoring

## Prompt Engineering

### Anthropic Guides
- [Be Clear and Direct](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct)
- [Multishot Prompting](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/multishot-prompting)
- [Chain of Thought](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/chain-of-thought)
- [Claude 4 Best Practices](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices)

### Blog Posts
- [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Claude Code: Best Practices for Agentic Coding](https://www.anthropic.com/engineering/claude-code-best-practices)
- [Prompt Engineering for Business Performance](https://www.anthropic.com/news/prompt-engineering-for-business-performance)
- [Prompting Long Context](https://www.anthropic.com/news/prompting-long-context)

## Tool Use & Agents

- [Tool Use Overview](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview) - Introduction to function calling
- [Advanced Tool Use](https://www.anthropic.com/engineering/advanced-tool-use) - Deep dive into tool patterns
- [Computer Use](https://docs.anthropic.com/en/docs/agents-and-tools/computer-use) - Desktop automation with Claude
- [Agent Skills](https://www.anthropic.com/news/skills) - Modular agent capabilities

## Cloud Integrations

### AWS Bedrock
- [Anthropic on AWS Bedrock](https://aws.amazon.com/bedrock/claude/) - AWS integration overview
- [Bedrock SDK](https://pypi.org/project/anthropic/) - `pip install anthropic[bedrock]`
- [@anthropic-ai/bedrock-sdk](https://www.npmjs.com/package/@anthropic-ai/bedrock-sdk) - TypeScript Bedrock SDK

### Google Vertex AI
- [Anthropic on Vertex AI](https://cloud.google.com/vertex-ai/docs/generative-ai/model-garden/anthropic-claude) - GCP integration
- [Vertex SDK](https://pypi.org/project/anthropic/) - `pip install anthropic[vertex]`
- [@anthropic-ai/vertex-sdk](https://www.npmjs.com/package/@anthropic-ai/vertex-sdk) - TypeScript Vertex SDK

## Models

### Current Models
| Model | Best For | Context Window |
|-------|----------|----------------|
| Claude Opus 4.5 | Complex reasoning, nuanced tasks | 200K tokens |
| Claude Sonnet 4.5 | Balanced performance | 200K tokens |
| Claude Haiku 3.5 | Fast, cost-effective tasks | 200K tokens |

### Model Selection Guide
- Use **Opus** for: complex analysis, creative writing, multi-step reasoning
- Use **Sonnet** for: general-purpose tasks, code generation, balanced needs
- Use **Haiku** for: simple queries, high-volume tasks, cost-sensitive applications

## Pricing & Limits

- [Pricing Page](https://www.anthropic.com/pricing) - Current pricing information
- [Rate Limits](https://docs.anthropic.com/en/api/rate-limits) - API rate limits by tier
- [Token Counting](https://docs.anthropic.com/en/docs/build-with-claude/token-counting) - How tokens are counted

## Community Resources

### GitHub
- [Anthropic GitHub](https://github.com/anthropics) - Official repositories
- [Claude Examples](https://github.com/anthropics/anthropic-cookbook) - Official cookbook and examples

### Learning
- [Anthropic Research](https://www.anthropic.com/research) - Research publications
- [Anthropic News](https://www.anthropic.com/news) - Latest announcements

## Best Practices Summary

### Prompting
1. Be specific and explicit in instructions
2. Provide examples for complex tasks
3. Use structured formats (XML, JSON) for parsing
4. Let Claude think for complex reasoning
5. Test and iterate on prompts

### API Usage
1. Set appropriate `max_tokens` limits
2. Handle rate limits with exponential backoff
3. Use streaming for long responses
4. Monitor token usage for cost control
5. Implement proper error handling

### Production
1. Never hardcode API keys
2. Implement logging and monitoring
3. Use circuit breakers for reliability
4. Test edge cases thoroughly
5. Plan for graceful degradation

## Support

- [Anthropic Support](https://support.anthropic.com/) - Official support
- [API Status](https://status.anthropic.com/) - Service status
- [GitHub Issues](https://github.com/anthropics/anthropic-sdk-python/issues) - SDK issues

---

*Last updated: January 2025*

*Note: Links and information may change. Always refer to the official Anthropic documentation for the most current information.*
