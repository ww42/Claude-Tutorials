# Contributing to Claude Tutorials

Thank you for your interest in contributing to Claude Tutorials! This document provides guidelines for contributing.

## How to Contribute

### Reporting Issues

- Check existing issues before creating a new one
- Use a clear, descriptive title
- Include steps to reproduce the issue
- Include expected vs actual behavior
- Add relevant code snippets or error messages

### Suggesting Enhancements

- Check if the enhancement has already been suggested
- Provide a clear description of the proposed feature
- Explain why this enhancement would be useful
- Include examples if applicable

### Submitting Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Follow the style** of existing code and documentation
3. **Test your changes** - ensure all examples run correctly
4. **Update documentation** if you change functionality
5. **Write clear commit messages**

## Content Guidelines

### Code Examples

- All code examples must be tested and runnable
- Include clear comments explaining key concepts
- Use consistent formatting and naming conventions
- Show expected output where relevant
- Handle errors appropriately

### Documentation

- Use clear, concise language
- Follow the existing structure and formatting
- Include practical examples
- Link to official Anthropic documentation when appropriate
- Keep content up-to-date with the latest API versions

### Examples Checklist

Before submitting code examples, ensure:

- [ ] Code runs without errors
- [ ] API key is read from environment variable (never hardcoded)
- [ ] Comments explain the purpose and key concepts
- [ ] Error handling is included where appropriate
- [ ] Expected output is documented
- [ ] Code follows language-specific best practices

## Style Guide

### Markdown

- Use ATX-style headers (`#` not underlines)
- Use fenced code blocks with language specification
- Keep lines under 100 characters when possible
- Use relative links for internal references

### Python

- Follow PEP 8 style guidelines
- Use type hints where helpful
- Use f-strings for string formatting
- Include docstrings for functions

### TypeScript

- Use TypeScript strict mode conventions
- Prefer `const` over `let`
- Use async/await for asynchronous code
- Include type annotations

## Directory Structure

When adding new content:

- **Tutorials**: Add to `docs/` following the numbering convention
- **Python examples**: Add to `examples/python/`
- **TypeScript examples**: Add to `examples/typescript/`
- **Exercises**: Add to appropriate level in `exercises/`
- **Resources**: Add links to `resources/links.md`

## Getting Help

If you have questions about contributing:

- Open an issue with your question
- Reference the [official Anthropic documentation](https://docs.anthropic.com)
- Check existing examples for patterns to follow

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Assume good intentions

Thank you for helping make Claude Tutorials better!
