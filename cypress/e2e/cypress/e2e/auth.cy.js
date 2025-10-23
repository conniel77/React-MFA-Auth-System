describe('Auth Flow', () => {
  beforeEach(() => cy.visit('http://localhost:3000'));

  const login = (email, password) => {
    cy.get('[data-testid="email-input"]').type(email);
    cy.get('[data-testid="password-input"]').type(password);
    cy.get('[data-testid="login-button"]').click();
  };

  it('shows error on bad credentials', () => {
    login('wrong@example.com', 'WrongPassword123!');
    cy.get('[data-testid="login-error"]').should('exist');
  });

  it('validates email format', () => {
    login('bademail', 'ValidPass123!');
    cy.contains('Invalid email format').should('exist');
  });

  it('validates password', () => {
    login('test@example.com', 'weak');
    cy.contains('Password must be at least 8 characters').should('exist');
  });

  it('rejects wrong OTP', () => {
    login('admin@example.com', 'Admin123!');
    cy.get('[data-testid="otp-input"]').type('000000');
    cy.get('[data-testid="verify-button"]').click();
    cy.get('[data-testid="mfa-error"]').should('exist');
  });

  it('goes back from MFA', () => {
    login('admin@example.com', 'Admin123!');
    cy.get('[data-testid="back-button"]').click();
    cy.contains('Login').should('exist');
  });

});

describe('Signup', () => {
  beforeEach(() => cy.visit('http://localhost:3000'));

  it('navigates login/signup', () => {
    cy.get('[data-testid="signup-link"]').click();
    cy.contains('Sign Up').should('exist');
    cy.get('[data-testid="login-link"]').click();
    cy.contains('Login').should('exist');
  });
});

describe('UI Stuff', () => {
  beforeEach(() => cy.visit('http://localhost:3000'));

  it('toggles password', () => {
    cy.get('[data-testid="password-input"]').should('have.attr', 'type', 'password');
    cy.get('[data-testid="password-input"]').parent().find('button').click();
    cy.get('[data-testid="password-input"]').should('have.attr', 'type', 'text');
  });

  it('disables button while loading', () => {
    cy.get('[data-testid="email-input"]').type('admin@example.com');
    cy.get('[data-testid="password-input"]').type('Admin123!');
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="login-button"]').should('be.disabled');
  });

  it('limits OTP to 6 digits', () => {
    cy.get('[data-testid="email-input"]').type('admin@example.com');
    cy.get('[data-testid="password-input"]').type('Admin123!');
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="otp-input"]').type('abc1234567890');
    cy.get('[data-testid="otp-input"]').should('have.value', '123456');
  });
});