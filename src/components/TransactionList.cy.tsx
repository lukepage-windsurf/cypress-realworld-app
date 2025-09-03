import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import TransactionList from "./TransactionList";

const theme = createTheme();

describe("TransactionList Component", () => {
  const mockLoadNextPage = () => {};
  const mockFilterComponent = <div data-test="filter-component">Filter</div>;

  beforeEach(() => {
    cy.fixture("public-transactions.json").as("transactions");
  });

  describe("Conditional Rendering States", () => {
    it("displays skeleton loading state when isLoading is true and pagination is empty", () => {
      const emptyPagination = {};
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={true}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=list-skeleton]").should("exist");
      cy.get("[data-test*=empty-list-header]").should("not.exist");
    });

    it("displays empty state with illustration and create button", () => {
      const emptyPagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 0 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              showCreateButton={true}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=empty-list-header]").should("exist");
      cy.get("[data-test=transaction-list-empty-create-transaction-button]")
        .should("exist")
        .and("contain", "Create A Transaction");
      cy.get("svg").should("exist");
    });

    it("displays transaction list when transactions are present", function () {
      const pagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 1 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={this.transactions.results}
              isLoading={false}
              loadNextPage={mockLoadNextPage}
              pagination={pagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=empty-list-header]").should("not.exist");
      cy.get("[data-test=list-skeleton]").should("not.exist");
      cy.get(".MuiListSubheader-root").should("contain", "Test Transactions");
    });

    it("controls empty state button visibility with showCreateButton prop", () => {
      const emptyPagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 0 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              showCreateButton={false}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=transaction-list-empty-create-transaction-button]")
        .should("not.exist");
    });
  });

  describe("Pagination and Infinite Scroll", () => {
    it("integrates with TransactionInfiniteList for pagination", function () {
      const pagination = { page: 1, limit: 10, hasNextPages: true, totalPages: 2 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={this.transactions.results}
              isLoading={false}
              loadNextPage={mockLoadNextPage}
              pagination={pagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=transaction-item]").should("have.length.greaterThan", 0);
    });

    it("passes filter component and displays it", () => {
      const pagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 1 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              loadNextPage={mockLoadNextPage}
              pagination={pagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=filter-component]").should("exist").and("contain", "Filter");
    });
  });

  describe("Empty State Interactions", () => {
    it("routes to /transaction/new when Create A Transaction button is clicked", () => {
      const emptyPagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 0 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              showCreateButton={true}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=transaction-list-empty-create-transaction-button]")
        .should("have.attr", "href", "/transaction/new");
    });

    it("displays empty state illustration", () => {
      const emptyPagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 0 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("svg").should("exist").and("have.attr", "style").and("include", "height: 200");
    });

    it("uses responsive grid layout in empty state", () => {
      const emptyPagination = { page: 1, limit: 10, hasNextPages: false, totalPages: 0 };
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <TransactionList
              header="Test Transactions"
              transactions={[]}
              isLoading={false}
              showCreateButton={true}
              loadNextPage={mockLoadNextPage}
              pagination={emptyPagination}
              filterComponent={mockFilterComponent}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=transaction-list-empty-create-transaction-button]").should("exist");
      cy.get(".MuiGrid-container").should("exist");
    });
  });
});
