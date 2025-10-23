# Login + MFA System

## Problem & Solution
A React-based authentication system with Multi-Factor Authentication (MFA) and role-based access control.

Features:

- Email/Password login with validation
- Multi-Factor Authentication
- User registration flow
- Role-based access control (Admin, Editor, Viewer)
- Protected dashboard with conditional UI
- Cypress E2E tests

## Running the Application

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

```

### Development
```bash
# Start development server
npm start

# Open in browser
open http://localhost:3000
```

### Testing
```bash
# Run all tests
npx cypress run

```

## Demo Accounts
Test accounts:

admin@example.com / Admin123!

editor@example.com / Editor123!

viewer@example.com / Viewer123!