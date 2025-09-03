import * as React from "react";
import TransactionCreateStepOne from "./TransactionCreateStepOne";
import { DefaultPrivacyLevel, User } from "../models";

describe("TransactionCreateStepOne", () => {
  const mockUsers = [
    {
      id: "1",
      uuid: "uuid1",
      firstName: "John",
      lastName: "Doe",
      username: "johndoe",
      password: "password",
      email: "john@example.com",
      phoneNumber: "555-1234",
      avatar: "avatar1.jpg",
      defaultPrivacyLevel: DefaultPrivacyLevel.public,
      balance: 1000,
      createdAt: new Date("2023-01-01"),
      modifiedAt: new Date("2023-01-01"),
    },
    {
      id: "2",
      uuid: "uuid2",
      firstName: "Jane",
      lastName: "Smith",
      username: "janesmith",
      password: "password",
      email: "jane@example.com",
      phoneNumber: "555-5678",
      avatar: "avatar2.jpg",
      defaultPrivacyLevel: DefaultPrivacyLevel.public,
      balance: 2000,
      createdAt: new Date("2023-01-01"),
      modifiedAt: new Date("2023-01-01"),
    },
  ];
  let mockSetReceiver;
  let mockUserListSearch;

  beforeEach(() => {
    mockSetReceiver = cy.stub();
    mockUserListSearch = cy.stub();
  });

  it("should render user search form and user list", () => {
    cy.mount(
      <TransactionCreateStepOne
        setReceiver={mockSetReceiver}
        userListSearch={mockUserListSearch}
        users={mockUsers}
      />
    );

    cy.get("[data-test*=user-list-search]").should("exist");
    cy.get("[data-test*=user-list]").should("exist");
  });

  it("should display users in the list", () => {
    cy.mount(
      <TransactionCreateStepOne
        setReceiver={mockSetReceiver}
        userListSearch={mockUserListSearch}
        users={mockUsers}
      />
    );

    cy.contains("John Doe").should("be.visible");
    cy.contains("Jane Smith").should("be.visible");
  });

  it("should handle empty user list", () => {
    cy.mount(
      <TransactionCreateStepOne
        setReceiver={mockSetReceiver}
        userListSearch={mockUserListSearch}
        users={[]}
      />
    );

    cy.get("[data-test*=user-list-search]").should("exist");
    cy.get("[data-test*=user-list]").should("exist");
  });

  it("should call setReceiver when user is selected", () => {
    cy.mount(
      <TransactionCreateStepOne
        setReceiver={mockSetReceiver}
        userListSearch={mockUserListSearch}
        users={mockUsers}
      />
    );

    cy.get("[data-test*=user-list-item]").first().click();

    cy.then(() => {
      expect(mockSetReceiver).to.have.been.called;
    });
  });

  it("should call userListSearch when search is performed", () => {
    cy.mount(
      <TransactionCreateStepOne
        setReceiver={mockSetReceiver}
        userListSearch={mockUserListSearch}
        users={mockUsers}
      />
    );

    cy.get("[data-test*=user-list-search-input]").type("john");

    cy.then(() => {
      expect(mockUserListSearch).to.have.been.called;
    });
  });
});
