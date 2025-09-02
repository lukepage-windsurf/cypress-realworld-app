# Component Testing Strategy - Phase 1

This document outlines the enhanced component testing approach implemented for the Cypress Real-World App, focusing on isolated component testing with Storybook integration.

## Overview

Our component testing strategy follows a three-tier approach:
- **Unit Tests**: Testing individual functions and utilities
- **Component Tests**: Testing React components in isolation
- **E2E Tests**: Testing complete user workflows

This Phase 1 implementation focuses on enhancing the component testing layer with better tooling, templates, and utilities.

## Storybook Integration

### Setup
Storybook 8.6.14 has been integrated with our existing Vite configuration to provide:
- Visual component development and testing
- Documentation generation
- Component isolation and state management
- Integration with existing build tools

### Running Storybook
```bash
yarn storybook
```
Access at: http://localhost:6006

### Configuration
- **Main config**: `.storybook/main.ts` - Integrates with Vite and TypeScript
- **Preview config**: `.storybook/preview.tsx` - Provides Material-UI theme and global styles

## Component Test Templates

### 1. Form Component Template
**Example**: `src/components/BankAccountForm.cy.tsx`

Form components should test:
- Rendering of form elements
- Field validation (required fields, format validation)
- Form submission behavior
- Error state handling

```typescript
describe("FormComponent", () => {
  const defaultProps = { /* required props */ };

  it("renders form elements correctly", () => {
    cy.mount(<FormComponent {...defaultProps} />);
    cy.getBySel("form-element").should("be.visible");
  });

  it("validates required fields", () => {
    cy.mount(<FormComponent {...defaultProps} />);
    cy.getBySel("submit-button").click();
    cy.contains("Error message").should("be.visible");
  });
});
```

### 2. Container Component Template
**Example**: `src/containers/BankAccountsContainer.cy.tsx`

Container components should test:
- Service integration and state management
- Data loading and error states
- User interaction handling
- Routing behavior

```typescript
describe("ContainerComponent", () => {
  let mockService: any;

  beforeEach(() => {
    mockService = {
      state: { context: { /* mock state */ } },
      send: cy.stub(),
      onTransition: cy.stub(),
    };
  });

  it("renders with required services", () => {
    cy.mount(
      <MemoryRouter>
        <ContainerComponent service={mockService} />
      </MemoryRouter>
    );
  });
});
```

### 3. UI Component Template
**Example**: `src/components/AlertBar.cy.tsx`

UI components should test:
- Visual rendering in different states
- Props handling and display
- User interaction responses
- Accessibility features

```typescript
describe("UIComponent", () => {
  it("renders different variants", () => {
    cy.mount(<UIComponent variant="success" />);
    cy.getBySel("component").should("have.class", "success");
  });
});
```

## Custom Commands for Component Testing

### Available Commands

#### `cy.mountWithProviders(component)`
Mounts a component with necessary providers (theme, router, etc.)
```typescript
cy.mountWithProviders(<MyComponent />);
```

#### `cy.fillForm(formData)`
Fills form fields with provided data
```typescript
cy.fillForm({
  "field-name": "value",
  "another-field": "another value"
});
```

#### `cy.validateFormErrors(expectedErrors)`
Validates that expected error messages are displayed
```typescript
cy.validateFormErrors([
  "Field is required",
  "Invalid format"
]);
```

## Testing Patterns and Best Practices

### When to Use Component Tests vs E2E Tests

**Use Component Tests for:**
- Form validation logic
- Component state management
- UI component behavior
- Error handling within components
- Isolated feature testing

**Use E2E Tests for:**
- Complete user workflows
- Cross-component interactions
- Authentication flows
- Data persistence
- Browser-specific behavior

### Data Management
- Use fixtures for consistent test data
- Mock external services and APIs
- Leverage existing database seeding for integration scenarios
- Keep test data minimal and focused

### Test Organization
- Place tests next to components (`*.cy.tsx` files)
- Group related tests in describe blocks
- Use descriptive test names that explain the behavior
- Follow the existing `data-test` attribute conventions

### Performance Considerations
- Mock heavy dependencies
- Use `beforeEach` for setup that can be reused
- Avoid unnecessary DOM queries
- Leverage parallel execution (5 containers in CI)

## Storybook Stories

### Story Structure
Stories should demonstrate:
- Default component state
- Different prop variations
- Error and loading states
- Interactive behaviors

**Example**: `src/components/BankAccountForm.stories.tsx`
```typescript
export const Default: Story = {
  args: {
    userId: 'story-user-id',
    createBankAccount: mockCreateBankAccount,
  },
};

export const OnboardingMode: Story = {
  args: {
    userId: 'story-user-id',
    createBankAccount: mockCreateBankAccount,
    onboarding: true,
  },
};
```

## Running Tests

### Component Tests
```bash
# Run all component tests
yarn cypress:run:component

# Open component test runner
yarn cypress:open --component
```

### Verification Commands
```bash
# Verify app functionality
yarn dev

# Run unit tests
yarn test:unit:ci

# Code quality checks
yarn eslint --max-warnings 1
yarn prettier --check "**/**.{ts,js,tsx}" "*.{json,md,yml}"
```

## Integration with Existing Infrastructure

### CI/CD Integration
- Component tests run in parallel across 5 containers
- Integrated with existing lint and format checks
- Compatible with Percy visual testing
- Maintains existing coverage reporting

### Development Workflow
- Tests run alongside existing E2E and unit tests
- Storybook development server runs independently
- Hot reloading for both tests and stories
- TypeScript support with existing configuration

## Future Enhancements (Phase 2 & 3)

### Phase 2: Test Migration
- Convert suitable E2E scenarios to component tests
- Expand database seeding integration
- Add more complex interaction patterns

### Phase 3: Advanced Testing
- Property-based testing implementation
- Automated accessibility testing
- Visual regression testing integration
- Performance testing for components

## Troubleshooting

### Common Issues
1. **Import errors**: Ensure React imports are present in test files
2. **Provider errors**: Use `cy.mountWithProviders()` for components requiring context
3. **Async behavior**: Use proper Cypress waiting patterns
4. **Mock services**: Initialize mocks in `beforeEach` hooks

### Debug Tips
- Use browser dev tools in Cypress runner
- Add `cy.debug()` for interactive debugging
- Check console logs for component errors
- Verify data-test attributes are present

## Resources
- [Cypress Component Testing Docs](https://docs.cypress.io/guides/component-testing/overview)
- [Storybook Documentation](https://storybook.js.org/docs)
- [Material-UI Testing Guide](https://mui.com/guides/testing/)
