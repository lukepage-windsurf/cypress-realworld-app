# TypeScript to JavaScript Migration Plan

## Overview

This document outlines the comprehensive migration of the Cypress Real-World App from TypeScript to JavaScript while maintaining all functionality, authentication providers, and testing infrastructure.

## Migration Scope

### Files to Convert (167+ TypeScript files)

#### Frontend Files (.tsx/.ts → .jsx/.js)

- **Entry Points**: 5 authentication provider entry points

  - `src/index.tsx` → `src/index.jsx`
  - `src/index.auth0.tsx` → `src/index.auth0.jsx`
  - `src/index.okta.tsx` → `src/index.okta.jsx`
  - `src/index.cognito.tsx` → `src/index.cognito.jsx`
  - `src/index.google.tsx` → `src/index.google.jsx`

- **Components**: All React components in `src/components/`
- **Containers**: All container components in `src/containers/`
- **State Machines**: All XState machines in `src/machines/`
- **Models**: All type definitions in `src/models/`
- **Utils**: All utility functions in `src/utils/`
- **Tests**: All unit tests in `src/__tests__/`

#### Backend Files (.ts → .js)

- `backend/app.ts` → `backend/app.js`
- `backend/auth.ts` → `backend/auth.js`
- `backend/database.ts` → `backend/database.js`
- `backend/helpers.ts` → `backend/helpers.js`
- `backend/types.ts` → Remove (integrate into JSDoc)
- All route files: `*-routes.ts` → `*-routes.js`
- All GraphQL resolvers in `backend/graphql/`

#### Cypress Files (.ts → .js)

- `cypress.config.ts` → `cypress.config.js`
- All test files in `cypress/tests/`
- All support files in `cypress/support/`

#### Configuration Files

- `vite.config.ts` → `vite.config.js`
- `vite.cypress.config.ts` → `vite.cypress.config.js`
- Remove all `tsconfig*.json` files
- Update `eslint.config.mjs` for JavaScript
- Update `package.json` scripts

## Build Configuration Changes

### Vite Configuration

- Remove TypeScript-specific plugins
- Update import paths to use `.js` extensions
- Maintain all existing functionality (coverage, dev server, etc.)

### ESLint Configuration

- Remove TypeScript ESLint parser and rules
- Add JavaScript-specific rules
- Remove `@typescript-eslint/*` rule configurations

### Package.json Updates

- Remove `"types": "tsc --noEmit"` script
- Replace `tsnode` commands with regular Node.js
- Remove TypeScript dependencies:
  - `typescript`
  - `ts-node`
  - `@typescript-eslint/parser`
  - `@types/*` packages
- Update build scripts to remove TypeScript compilation

## Type Conversion Strategy

### TypeScript Interfaces → JSDoc

```typescript
// Before (TypeScript)
export interface User {
  id: string;
  username: string;
  email: string;
}
```

```javascript
// After (JavaScript with JSDoc)
/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} username
 * @property {string} email
 */
```

### TypeScript Enums → Const Objects

```typescript
// Before (TypeScript)
export enum TransactionStatus {
  pending = "pending",
  complete = "complete",
}
```

```javascript
// After (JavaScript)
/**
 * @enum {string}
 */
export const TransactionStatus = {
  pending: "pending",
  complete: "complete",
};
```

### XState Type Annotations

- Remove TypeScript generics from Machine definitions
- Convert state machine schemas to JSDoc
- Maintain all state machine functionality

## Authentication Provider Considerations

### Entry Points

All 5 authentication provider entry points must be preserved:

- Default local authentication
- Auth0 integration
- Okta integration
- AWS Cognito integration
- Google OAuth integration

### Provider-Specific Files

- Auth0: `src/containers/AppAuth0.tsx`
- Okta: `src/containers/AppOkta.tsx`
- Cognito: `src/containers/AppCognito.tsx`
- Google: `src/containers/AppGoogle.tsx`

## Testing Strategy

### Verification Steps

1. **Lint Check**: `yarn eslint --max-warnings 1`
2. **Format Check**: `yarn prettier --check "**/**.{ts,js,tsx}" "*.{json,md,yml}"`
3. **Unit Tests**: `yarn test:unit:ci`
4. **Development Server**: `yarn dev`
5. **Authentication Providers**:
   - `yarn dev:auth0`
   - `yarn dev:okta`
   - `yarn dev:cognito`
   - `yarn dev:google`
6. **Cypress Tests**: `yarn cypress:run`
7. **Build Process**: `yarn build`

### Testing Approach

- Start with isolated component conversion
- Test each authentication provider independently
- Verify state management continues to work
- Ensure all existing functionality is preserved

## Implementation Phases

### Phase 1: Build Configuration (Current)

- Update Vite, ESLint, Cypress configurations
- Modify package.json scripts
- Remove TypeScript configuration files

### Phase 2: Proof of Concept

- Convert one isolated component (AppAuth0)
- Establish conversion patterns
- Verify build and runtime functionality

### Phase 3: Models and Types

- Convert all model interfaces to JSDoc
- Remove TypeScript type definitions
- Update import statements

### Phase 4: State Machines

- Convert XState machines to JavaScript
- Remove TypeScript generics
- Maintain all state management functionality

### Phase 5: Components and Containers

- Convert all React components
- Update authentication containers
- Preserve all UI functionality

### Phase 6: Backend Migration

- Convert Express server and routes
- Update database utilities
- Convert GraphQL resolvers

### Phase 7: Testing Infrastructure

- Convert Cypress test files
- Update test support files
- Verify all tests continue to pass

### Phase 8: Final Verification

- Complete end-to-end testing
- Verify all authentication providers
- Performance and functionality validation

## Dependencies to Update

### Remove

- `typescript`
- `ts-node`
- `@typescript-eslint/parser`
- `typescript-eslint`
- All `@types/*` packages

### Keep

- All runtime dependencies
- React, XState, Material-UI
- Authentication provider libraries
- Cypress and testing utilities

## Risk Mitigation

### Potential Issues

- Complex XState type definitions
- Authentication provider integrations
- Import path resolution
- Build process compatibility

### Mitigation Strategies

- Incremental conversion approach
- Comprehensive testing at each phase
- Preserve all existing functionality
- Maintain backward compatibility where possible

## Success Criteria

### Functional Requirements

- All authentication providers work correctly
- State management functions as before
- UI components render and behave correctly
- Backend API continues to function
- All tests pass

### Technical Requirements

- No TypeScript compilation errors (because no TypeScript)
- ESLint passes with JavaScript rules
- Build process completes successfully
- Development server starts without errors
- Production build works correctly

## Rollback Plan

If issues arise during migration:

1. Revert to previous commit
2. Address specific conversion issues
3. Re-test problematic components
4. Continue with corrected approach

This migration maintains the full functionality of the Cypress Real-World App while removing TypeScript dependencies and converting to modern JavaScript with comprehensive JSDoc documentation.
