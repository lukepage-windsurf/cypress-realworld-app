import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import BankAccountForm from "./BankAccountForm";

describe("BankAccountForm Component", () => {
  let mockCreateBankAccount: any;
  let defaultProps: any;

  beforeEach(() => {
    mockCreateBankAccount = cy.stub();
    defaultProps = {
      userId: "test-user-id",
      createBankAccount: mockCreateBankAccount,
    };
  });

  it("renders form elements correctly", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm {...defaultProps} />
      </MemoryRouter>
    );
    cy.getBySel("bankaccount-form").should("be.visible");
    cy.getBySel("bankaccount-bankName-input").should("be.visible");
    cy.getBySel("bankaccount-routingNumber-input").should("be.visible");
    cy.getBySel("bankaccount-accountNumber-input").should("be.visible");
    cy.getBySel("bankaccount-submit").should("be.visible");
  });

  it("validates required fields", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm {...defaultProps} />
      </MemoryRouter>
    );
    cy.getBySel("bankaccount-submit").click();
    cy.contains("Enter a bank name").should("be.visible");
    cy.contains("Enter a valid bank routing number").should("be.visible");
    cy.contains("Enter a valid bank account number").should("be.visible");
  });

  it("fills form with valid data", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm {...defaultProps} />
      </MemoryRouter>
    );
    cy.getBySel("bankaccount-bankName-input").type("Test Bank");
    cy.getBySel("bankaccount-routingNumber-input").type("123456789");
    cy.getBySel("bankaccount-accountNumber-input").type("987654321");

    cy.getBySel("bankaccount-bankName-input").should("have.value", "Test Bank");
    cy.getBySel("bankaccount-routingNumber-input").should("have.value", "123456789");
    cy.getBySel("bankaccount-accountNumber-input").should("have.value", "987654321");
  });

  it("shows validation errors for invalid routing number", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm {...defaultProps} />
      </MemoryRouter>
    );
    cy.getBySel("bankaccount-routingNumber-input").type("123");
    cy.getBySel("bankaccount-submit").click();
    cy.contains("Must contain a valid routing number").should("be.visible");
  });

  it("shows validation errors for invalid account number", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm {...defaultProps} />
      </MemoryRouter>
    );
    cy.getBySel("bankaccount-accountNumber-input").type("123");
    cy.getBySel("bankaccount-submit").click();
    cy.contains("Must contain at least 9 digits").should("be.visible");
  });
});
