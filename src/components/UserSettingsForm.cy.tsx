import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import UserSettingsForm from "./UserSettingsForm";
import { DefaultPrivacyLevel } from "../models";

describe("UserSettingsForm", () => {
  const mockUser = {
    id: "user123",
    uuid: "uuid123",
    firstName: "John",
    lastName: "Doe",
    username: "johndoe",
    password: "password",
    email: "john.doe@example.com",
    phoneNumber: "555-1234",
    avatar: "avatar.jpg",
    defaultPrivacyLevel: DefaultPrivacyLevel.public,
    balance: 1000,
    createdAt: new Date("2023-01-01"),
    modifiedAt: new Date("2023-01-01"),
  };
  let mockUpdateUser;

  beforeEach(() => {
    mockUpdateUser = cy.stub();
  });

  it("should display user information in form fields", () => {
    cy.mount(
      <MemoryRouter>
        <UserSettingsForm userProfile={mockUser} updateUser={mockUpdateUser} />
      </MemoryRouter>
    );

    cy.get("[data-test=user-settings-firstName-input]").should("have.value", "John");
    cy.get("[data-test=user-settings-lastName-input]").should("have.value", "Doe");
    cy.get("[data-test=user-settings-email-input]").should("have.value", "john.doe@example.com");
    cy.get("[data-test=user-settings-phoneNumber-input]").should("have.value", "555-1234");
  });

  it("should validate required fields", () => {
    cy.mount(
      <MemoryRouter>
        <UserSettingsForm userProfile={mockUser} updateUser={mockUpdateUser} />
      </MemoryRouter>
    );

    cy.get("[data-test=user-settings-firstName-input]").clear();
    cy.get("[data-test=user-settings-lastName-input]").clear();
    cy.get("[data-test=user-settings-submit]").click();

    cy.get("[data-test=user-settings-firstName-input]").should("have.class", "Mui-error");
    cy.get("[data-test=user-settings-lastName-input]").should("have.class", "Mui-error");
  });

  it("should validate email format", () => {
    cy.mount(
      <MemoryRouter>
        <UserSettingsForm userProfile={mockUser} updateUser={mockUpdateUser} />
      </MemoryRouter>
    );

    cy.get("[data-test=user-settings-email-input]").clear();
    cy.get("[data-test=user-settings-email-input]").type("invalid-email");
    cy.get("[data-test=user-settings-submit]").click();

    cy.get("[data-test=user-settings-email-input]").should("have.class", "Mui-error");
  });

  it("should submit updated user data", () => {
    cy.mount(
      <MemoryRouter>
        <UserSettingsForm userProfile={mockUser} updateUser={mockUpdateUser} />
      </MemoryRouter>
    );

    cy.get("[data-test=user-settings-firstName-input]").clear();
    cy.get("[data-test=user-settings-firstName-input]").type("Jane");
    cy.get("[data-test=user-settings-lastName-input]").clear();
    cy.get("[data-test=user-settings-lastName-input]").type("Smith");
    cy.get("[data-test=user-settings-submit]").click();

    cy.then(() => {
      expect(mockUpdateUser).to.have.been.calledWith({
        id: mockUser.id,
        firstName: "Jane",
        lastName: "Smith",
        email: mockUser.email,
        phoneNumber: mockUser.phoneNumber,
        defaultPrivacyLevel: mockUser.defaultPrivacyLevel,
      });
    });
  });

  it("should disable submit button when form is invalid", () => {
    cy.mount(
      <MemoryRouter>
        <UserSettingsForm userProfile={mockUser} updateUser={mockUpdateUser} />
      </MemoryRouter>
    );

    cy.get("[data-test=user-settings-firstName-input]").clear();
    cy.get("[data-test=user-settings-submit]").should("be.disabled");

    cy.get("[data-test=user-settings-firstName-input]").type("Jane");
    cy.get("[data-test=user-settings-submit]").should("not.be.disabled");
  });
});
