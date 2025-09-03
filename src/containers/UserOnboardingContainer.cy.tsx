import * as React from "react";
import { interpret } from "xstate";
import UserOnboardingContainer from "./UserOnboardingContainer";
import { authMachine } from "../machines/authMachine";

describe("UserOnboardingContainer", () => {
  let authService;
  let bankAccountsService;

  beforeEach(() => {
    authService = interpret(authMachine);
    bankAccountsService = interpret(authMachine);

    authService.start();
    bankAccountsService.start();

    authService.state.context.user = {
      id: "user123",
      firstName: "John",
      lastName: "Doe",
    };
  });

  it("should display step one initially", () => {
    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-dialog]").should("be.visible");
    cy.get("[data-test=user-onboarding-dialog-title]").should("contain", "Get Started");
    cy.get("[data-test=user-onboarding-next]").should("be.visible");
  });

  it("should progress to step two when next is clicked", () => {
    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-next]").click();

    cy.get("[data-test=user-onboarding-dialog-title]").should("contain", "Create Bank Account");
    cy.get("[data-test=bankaccount-form]").should("be.visible");
  });

  it("should display logout button", () => {
    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-logout]").should("be.visible");
  });

  it("should show step three after bank account creation", () => {
    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-next]").click();

    cy.get("[data-test=bankaccount-bankName-input]").type("Test Bank");
    cy.get("[data-test=bankaccount-routingNumber-input]").type("123456789");
    cy.get("[data-test=bankaccount-accountNumber-input]").type("987654321");
    cy.get("[data-test=bankaccount-submit]").click();

    cy.get("[data-test=user-onboarding-dialog-title]").should("contain", "Finished");
    cy.get("[data-test=user-onboarding-next]").should("contain", "Done");
  });

  it("should handle responsive design", () => {
    cy.viewport(400, 800);

    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-dialog]").should("be.visible");
  });

  it("should display proper content for each step", () => {
    cy.mount(
      <UserOnboardingContainer
        authService={authService}
        bankAccountsService={bankAccountsService}
      />
    );

    cy.get("[data-test=user-onboarding-dialog-content]").should(
      "contain",
      "Real World App requires a Bank Account"
    );

    cy.get("[data-test=user-onboarding-next]").click();

    cy.get("[data-test=user-onboarding-dialog-content]").should("contain", "bankaccount-form");
  });
});
