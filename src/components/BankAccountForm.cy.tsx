import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import BankAccountForm from "./BankAccountForm";

describe("BankAccountForm", () => {
  let mockCreateBankAccount;
  const mockUserId = "user123";

  beforeEach(() => {
    mockCreateBankAccount = cy.stub();
  });

  it("should render form fields", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm userId={mockUserId} createBankAccount={mockCreateBankAccount} />
      </MemoryRouter>
    );

    cy.get("[data-test=bankaccount-bankName-input]").should("exist");
    cy.get("[data-test=bankaccount-routingNumber-input]").should("exist");
    cy.get("[data-test=bankaccount-accountNumber-input]").should("exist");
    cy.get("[data-test=bankaccount-submit]").should("exist");
  });

  it("should submit valid bank account data", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm userId={mockUserId} createBankAccount={mockCreateBankAccount} />
      </MemoryRouter>
    );

    cy.get("[data-test=bankaccount-bankName-input]").type("Test Bank");
    cy.get("[data-test=bankaccount-routingNumber-input]").type("123456789");
    cy.get("[data-test=bankaccount-accountNumber-input]").type("987654321");
    cy.get("[data-test=bankaccount-submit]").click();

    cy.then(() => {
      expect(mockCreateBankAccount).to.have.been.calledWith({
        userId: mockUserId,
        bankName: "Test Bank",
        routingNumber: "123456789",
        accountNumber: "987654321",
      });
    });
  });

  it("should work in onboarding mode", () => {
    cy.mount(
      <MemoryRouter>
        <BankAccountForm
          userId={mockUserId}
          createBankAccount={mockCreateBankAccount}
          onboarding={true}
        />
      </MemoryRouter>
    );

    cy.get("[data-test=bankaccount-form]").should("exist");
    cy.get("[data-test=bankaccount-submit]").should("exist");
  });
});
