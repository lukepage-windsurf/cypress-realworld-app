import * as React from "react";
import TransactionCreateStepTwo from "./TransactionCreateStepTwo";
import { DefaultPrivacyLevel, User } from "../models";

describe("TransactionCreateStepTwo", () => {
  const mockReceiver = {
    id: "receiver123",
    uuid: "uuid-receiver",
    firstName: "Jane",
    lastName: "Doe",
    username: "janedoe",
    password: "password",
    email: "jane@example.com",
    phoneNumber: "555-1234",
    avatar: "avatar.jpg",
    defaultPrivacyLevel: DefaultPrivacyLevel.public,
    balance: 1000,
    createdAt: new Date("2023-01-01"),
    modifiedAt: new Date("2023-01-01"),
  } as User;
  const mockSender = {
    id: "sender123",
    uuid: "uuid-sender",
    firstName: "John",
    lastName: "Smith",
    username: "johnsmith",
    password: "password",
    email: "john@example.com",
    phoneNumber: "555-5678",
    avatar: "avatar2.jpg",
    defaultPrivacyLevel: DefaultPrivacyLevel.public,
    balance: 2000,
    createdAt: new Date("2023-01-01"),
    modifiedAt: new Date("2023-01-01"),
  } as User;
  let mockCreateTransaction;
  let mockShowSnackbar;

  beforeEach(() => {
    mockCreateTransaction = cy.stub();
    mockShowSnackbar = cy.stub();
  });

  it("should display receiver information", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.contains("Jane Doe").should("be.visible");
  });

  it("should display validation errors for empty fields", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.get("[data-test=transaction-create-submit-payment]").click();
    cy.get("[data-test=transaction-create-amount-input]").should("have.class", "Mui-error");
    cy.get("[data-test=transaction-create-description-input]").should("have.class", "Mui-error");
  });

  it("should submit payment transaction", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.get("[data-test=transaction-create-amount-input]").type("50");
    cy.get("[data-test=transaction-create-description-input]").type("Test payment");
    cy.get("[data-test=transaction-create-submit-payment]").click();

    cy.then(() => {
      expect(mockCreateTransaction).to.have.been.calledWith({
        transactionType: "payment",
        amount: 50,
        description: "Test payment",
        senderId: mockSender.id,
        receiverId: mockReceiver.id,
      });
      expect(mockShowSnackbar).to.have.been.calledWith({
        severity: "success",
        message: "Transaction Submitted!",
      });
    });
  });

  it("should submit request transaction", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.get("[data-test=transaction-create-amount-input]").type("25");
    cy.get("[data-test=transaction-create-description-input]").type("Test request");
    cy.get("[data-test=transaction-create-submit-request]").click();

    cy.then(() => {
      expect(mockCreateTransaction).to.have.been.calledWith({
        transactionType: "request",
        amount: 25,
        description: "Test request",
        senderId: mockSender.id,
        receiverId: mockReceiver.id,
      });
    });
  });

  it("should disable submit buttons when form is invalid", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.get("[data-test=transaction-create-submit-payment]").should("be.disabled");
    cy.get("[data-test=transaction-create-submit-request]").should("be.disabled");

    cy.get("[data-test=transaction-create-amount-input]").type("50");
    cy.get("[data-test=transaction-create-description-input]").type("Test");

    cy.get("[data-test=transaction-create-submit-payment]").should("not.be.disabled");
    cy.get("[data-test=transaction-create-submit-request]").should("not.be.disabled");
  });

  it("should format amount input with currency", () => {
    cy.mount(
      <TransactionCreateStepTwo
        receiver={mockReceiver}
        sender={mockSender}
        createTransaction={mockCreateTransaction}
        showSnackbar={mockShowSnackbar}
      />
    );

    cy.get("[data-test=transaction-create-amount-input]").type("1000");
    cy.get("[data-test=transaction-create-amount-input]").should("have.value", "$1,000");
  });
});
