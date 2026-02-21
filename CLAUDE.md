# HC Website

## Tech Stack

- **Framework**: Next.js
- **Language**: TypeScript

## Communication Style

When explaining any technical concept, tool, or decision:

1. **Context First** - Explain what the topic is and why it matters
2. **Alternatives** - List other options with their pros/cons:
   - What each alternative is
   - When to use it
   - Trade-offs compared to our choice
3. **Why This Choice** - Explain why we're using this specific approach
4. **Practical Examples** - Show how it applies to our codebase

## Post-Implementation Review

After completing any task, perform a thorough review:

1. **Change Summary** - List all files modified, added, or deleted
2. **Breaking Changes Check** - Identify any changes that could break:
   - Existing API contracts
   - Component props/interfaces
   - Environment variables
   - Third-party integrations
3. **Alternative Analysis** - For each significant implementation decision:
   - What approach did we take?
   - What alternatives existed?
   - Could a better option have been used?
4. **Edge Cases** - Verify handling of:
   - Empty/null inputs
   - Error states
   - Network failures
   - Boundary conditions
5. **Cleanup Check** - Confirm removal of:
   - Unused imports
   - Dead code
   - Console logs / debug statements
   - Commented-out code
