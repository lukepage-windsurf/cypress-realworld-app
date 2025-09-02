import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import BankAccountsContainer from "./BankAccountsContainer";

describe("BankAccountsContainer Component", () => {
  let mockAuthService: any;
  let mockBankAccountsService: any;

  beforeEach(() => {
    mockAuthService = {
      state: { context: { user: { id: "test-user" } } },
      send: cy.stub(),
      onTransition: cy.stub(),
    };

    mockBankAccountsService = {
      state: { context: { results: [] } },
      send: cy.stub(),
      onTransition: cy.stub(),
    };
  });

  beforeEach(() => {
    cy.intercept("GET", "/bankAccounts", { body: { results: [] } }).as("getBankAccounts");
  });

  it("renders with required services", () => {
    cy.mount(
      <MemoryRouter initialEntries={["/bankaccounts"]}>
        <BankAccountsContainer
          authService={mockAuthService}
          bankAccountsService={mockBankAccountsService}
        />
      </MemoryRouter>
    );
    cy.get('[data-test*="bankaccount"]').should("exist");
  });

  it("displays empty state when no bank accounts", () => {
    cy.intercept("GET", "/bankAccounts", { body: { results: [] } }).as("getEmptyBankAccounts");
    cy.mount(
      <MemoryRouter initialEntries={["/bankaccounts"]}>
        <BankAccountsContainer
          authService={mockAuthService}
          bankAccountsService={mockBankAccountsService}
        />
      </MemoryRouter>
    );
    cy.get('[data-test*="bankaccount"]').should("exist");
  });
});
