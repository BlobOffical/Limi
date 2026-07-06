# Contributing to Limi

Thank you for your interest in contributing to Limi! This document provides guidelines and instructions for contributing.

## Code of Conduct

All contributors must follow our Code of Conduct:
- Be respectful and inclusive
- No harassment, discrimination, or trolling
- Report violations to security@limi.app

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/limi.git
   cd limi
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clear, descriptive commit messages
   - Follow the existing code style
   - Add tests for new features
   - Update documentation as needed

4. **Test your changes**
   ```bash
   npm run lint
   npm run test
   ```

5. **Submit a pull request**
   - Include a clear description of changes
   - Reference any related issues
   - Ensure all tests pass

## Coding Standards

### TypeScript
- Use strict mode
- Add type annotations for all functions
- Use interfaces for object types
- Avoid `any` type

### Naming Conventions
- `camelCase` for variables and functions
- `PascalCase` for classes and interfaces
- `UPPER_SNAKE_CASE` for constants

### File Organization
- One component per file
- Group related files in folders
- Use clear, descriptive names

## Commit Guidelines

Use conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat(backend): add email verification`
- `fix(frontend): resolve dashboard layout issue`
- `docs: update API documentation`

## Testing

- Write unit tests for new features
- Maintain 80%+ code coverage
- Test both happy path and error cases
- Use Jest for backend/frontend tests

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage
```

## Pull Request Process

1. Update documentation
2. Add/update tests
3. Run `npm run lint`
4. Ensure all checks pass
5. Request code review
6. Address review feedback
7. Merge when approved

## Issues

Before starting work:
1. Check if issue already exists
2. Create issue if needed
3. Comment to indicate you're working on it
4. Ask questions if unclear

## Documentation

- Keep README.md updated
- Document API changes
- Update type definitions
- Add inline code comments for complex logic

## Security

- Never commit secrets or credentials
- Use environment variables
- Report security issues to security@limi.app
- Don't include sensitive data in logs

## Performance

- Profile code before optimizing
- Use lazy loading for large features
- Optimize database queries
- Monitor bundle size

## Questions?

- Open an issue with `[QUESTION]` label
- Join our Discord community
- Email support@limi.app

Thank you for contributing to Limi! 🎉
