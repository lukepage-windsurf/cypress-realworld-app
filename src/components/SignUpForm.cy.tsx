import * as React from "react";
import { interpret } from "xstate";
import { MemoryRouter } from "react-router-dom";
import SignUpForm from "./SignUpForm";
import { authMachine } from "../machines/authMachine";

describe("SignUpForm", () => {
  let authService;

  beforeEach(() => {
    authService = interpret(authMachine);
    authService.start();
    expect(authService.state.value).to.equal("unauthorized");
  });

  it("should display validation errors for empty fields", () => {
    cy.mount(
      <MemoryRouter>
        <SignUpForm authService={authService} />
      </MemoryRouter>
    );

    cy.get("[data-test=signup-first-name]").focus();
    cy.get("[data-test=signup-first-name]").blur();
    cy.get("[data-test=signup-last-name]").focus();
    cy.get("[data-test=signup-last-name]").blur();
    cy.get("[data-test=signup-username]").focus();
    cy.get("[data-test=signup-username]").blur();
    cy.get("[data-test=signup-password]").focus();
    cy.get("[data-test=signup-password]").blur();
    cy.get("[data-test=signup-confirmPassword]").focus();
    cy.get("[data-test=signup-confirmPassword]").blur();

    cy.get("[data-test=signup-first-name]").should("have.class", "Mui-error");
    cy.get("[data-test=signup-last-name]").should("have.class", "Mui-error");
    cy.get("[data-test=signup-username]").should("have.class", "Mui-error");
    cy.get("[data-test=signup-password]").should("have.class", "Mui-error");
    cy.get("[data-test=signup-confirmPassword]").should("have.class", "Mui-error");
  });

  it("should validate password confirmation", () => {
    cy.mount(
      <MemoryRouter>
        <SignUpForm authService={authService} />
      </MemoryRouter>
    );

    cy.get("[data-test=signup-password]").type("password123");
    cy.get("[data-test=signup-confirmPassword]").type("different");
    cy.get("[data-test=signup-confirmPassword]").blur();

    cy.get("[data-test=signup-confirmPassword]").should("have.class", "Mui-error");
  });

  it("should validate minimum password length", () => {
    cy.mount(
      <MemoryRouter>
        <SignUpForm authService={authService} />
      </MemoryRouter>
    );

    cy.get("[data-test=signup-password]").type("123");
    cy.get("[data-test=signup-password]").blur();

    cy.get("[data-test=signup-password]").should("have.class", "Mui-error");
  });

  it("should submit valid form data", () => {
    cy.intercept("POST", "http://localhost:3001/users", {
      statusCode: 201,
      body: { user: { id: "123", username: "testuser" } },
    }).as("signupPost");

    cy.mount(
      <MemoryRouter>
        <SignUpForm authService={authService} />
      </MemoryRouter>
    );

    cy.get("[data-test=signup-first-name]").type("John");
    cy.get("[data-test=signup-last-name]").type("Doe");
    cy.get("[data-test=signup-username]").type("johndoe");
    cy.get("[data-test=signup-password]").type("password123");
    cy.get("[data-test=signup-confirmPassword]").type("password123");
    cy.get("[data-test=signup-submit]").click();
  });

  it("should disable submit button when form is invalid", () => {
    cy.mount(
      <MemoryRouter>
        <SignUpForm authService={authService} />
      </MemoryRouter>
    );

    cy.get("[data-test=signup-submit]").should("be.disabled");

    cy.get("[data-test=signup-first-name]").type("John");
    cy.get("[data-test=signup-last-name]").type("Doe");
    cy.get("[data-test=signup-username]").type("johndoe");
    cy.get("[data-test=signup-password]").type("password123");
    cy.get("[data-test=signup-confirmPassword]").type("password123");

    cy.get("[data-test=signup-submit]").should("not.be.disabled");
  });
});
