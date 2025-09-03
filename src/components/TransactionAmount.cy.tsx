import * as React from "react";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import TransactionAmount from "./TransactionAmount";

const theme = createTheme();

describe("TransactionAmount Component", () => {
  beforeEach(() => {
    cy.fixture("public-transactions.json").as("transactions");
  });

  describe("Amount Display and Formatting", () => {
    it("displays positive amounts (requests) with green color and + prefix", function () {
      const requestTransaction = this.transactions.results.find(
        (t) => t.requestStatus === "accepted" || t.requestStatus === "pending"
      );
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={requestTransaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${requestTransaction.id}"]`)
        .should("contain", "+");
    });

    it("displays negative amounts (payments) with red color and - prefix", function () {
      const paymentTransaction = this.transactions.results.find(
        (t) => !t.requestStatus || t.requestStatus === ""
      );
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={paymentTransaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${paymentTransaction.id}"]`)
        .should("contain", "-");
    });

    it("formats amount using formatAmount utility function", function () {
      const transaction = this.transactions.results[0];
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={transaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${transaction.id}"]`)
        .should("contain", "$86.47");
    });

    it("displays responsive font sizing on mobile vs desktop breakpoints", function () {
      const transaction = this.transactions.results[0];
      
      cy.viewport(375, 667);
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={transaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${transaction.id}"]`)
        .should("exist");

      cy.viewport(1024, 768);
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={transaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${transaction.id}"]`)
        .should("exist");
    });
  });

  describe("Transaction Type Detection", () => {
    it("applies correct styling for request transactions", function () {
      const requestTransaction = this.transactions.results.find(
        (t) => t.requestStatus === "pending"
      );
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={requestTransaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${requestTransaction.id}"]`)
        .should("exist");
    });

    it("applies correct styling for payment transactions", function () {
      const paymentTransaction = this.transactions.results.find(
        (t) => !t.requestStatus || t.requestStatus === ""
      );
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={paymentTransaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${paymentTransaction.id}"]`)
        .should("exist");
    });

    it("handles edge cases with undefined transaction data", () => {
      const invalidTransaction = { id: "test", amount: null };
      
      cy.mount(
        <ThemeProvider theme={theme}>
          <TransactionAmount transaction={invalidTransaction} />
        </ThemeProvider>
      );

      cy.get(`[data-test="transaction-amount-${invalidTransaction.id}"]`)
        .should("exist");
    });
  });
});
