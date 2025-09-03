import * as React from "react";
import CommentForm from "./CommentForm";

describe("CommentForm", () => {
  let mockCreateComment;
  const mockTransactionId = "transaction123";

  beforeEach(() => {
    mockCreateComment = cy.stub();
  });

  it("should render comment form", () => {
    cy.mount(
      <CommentForm transactionId={mockTransactionId} transactionComment={mockCreateComment} />
    );

    cy.get("[data-test=transaction-comment-input]").should("exist");
    cy.get("[data-test=transaction-comment-submit]").should("exist");
  });

  it("should validate required comment field", () => {
    cy.mount(
      <CommentForm transactionId={mockTransactionId} transactionComment={mockCreateComment} />
    );

    cy.get("[data-test=transaction-comment-submit]").click();
    cy.get("[data-test=transaction-comment-input]").should("have.class", "Mui-error");
  });

  it("should submit comment", () => {
    cy.mount(
      <CommentForm transactionId={mockTransactionId} transactionComment={mockCreateComment} />
    );

    cy.get("[data-test=transaction-comment-input]").type("This is a test comment");
    cy.get("[data-test=transaction-comment-submit]").click();

    cy.then(() => {
      expect(mockCreateComment).to.have.been.calledWith({
        transactionId: mockTransactionId,
        content: "This is a test comment",
      });
    });
  });

  it("should clear form after successful submission", () => {
    cy.mount(
      <CommentForm transactionId={mockTransactionId} transactionComment={mockCreateComment} />
    );

    cy.get("[data-test=transaction-comment-input]").type("Test comment");
    cy.get("[data-test=transaction-comment-submit]").click();

    cy.get("[data-test=transaction-comment-input]").should("have.value", "");
  });

  it("should disable submit button when comment is empty", () => {
    cy.mount(
      <CommentForm transactionId={mockTransactionId} transactionComment={mockCreateComment} />
    );

    cy.get("[data-test=transaction-comment-submit]").should("be.disabled");

    cy.get("[data-test=transaction-comment-input]").type("Test comment");
    cy.get("[data-test=transaction-comment-submit]").should("not.be.disabled");
  });
});
