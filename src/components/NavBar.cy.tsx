import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import { interpret } from "xstate";
import NavBar from "./NavBar";
import { dataMachine } from "../machines/dataMachine";

const theme = createTheme();

describe("NavBar Component", () => {
  let notificationsService;
  let mockToggleDrawer;

  beforeEach(() => {
    notificationsService = interpret(dataMachine("notifications"));
    notificationsService.start();
    mockToggleDrawer = cy.stub();
  });

  afterEach(() => {
    notificationsService.stop();
  });

  describe("Responsive Logo Display", () => {
    it("displays icon logo on mobile (xsBreakpoint)", () => {
      cy.viewport(375, 667);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=app-name-logo]").within(() => {
        cy.get("svg").should("exist");
      });
    });

    it("displays full logo on desktop", () => {
      cy.viewport(1024, 768);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=app-name-logo]").within(() => {
        cy.get("svg").should("exist");
      });
    });

    it("navigates to home route when logo is clicked", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=app-name-logo] a").should("have.attr", "href", "/");
    });
  });

  describe("Notifications Badge", () => {
    it("displays badge count when notifications exist", () => {
      notificationsService.send({
        type: "SUCCESS",
        results: [{ id: "1" }, { id: "2" }],
        pageData: {}
      });

      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=nav-top-notifications-count]").should("exist");
    });

    it("hides badge when no notifications exist", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=nav-top-notifications-count]").should("not.contain.text");
    });

    it("routes to /notifications when notifications link is clicked", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=nav-top-notifications-link]").should("have.attr", "href", "/notifications");
    });
  });

  describe("Drawer Integration", () => {
    it("calls toggleDrawer when menu icon is clicked", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=sidenav-toggle]").click();
      cy.then(() => {
        expect(mockToggleDrawer).to.have.been.called;
      });
    });

    it("applies AppBar shift styling when drawer is open", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={true}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get(".MuiAppBar-root").should("have.class", "NavBar-appBarShift");
    });

    it("displays menu icon in drawer toggle button", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=drawer-icon]").should("exist");
    });
  });

  describe("Transaction Navigation Tabs", () => {
    it("renders TransactionNavTabs on home route", () => {
      cy.mount(
        <MemoryRouter initialEntries={["/"]}>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=transaction-tabs]").should("exist");
    });

    it("renders TransactionNavTabs on public transaction route", () => {
      cy.mount(
        <MemoryRouter initialEntries={["/public"]}>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=transaction-tabs]").should("exist");
    });

    it("does not render TransactionNavTabs on non-transaction routes", () => {
      cy.mount(
        <MemoryRouter initialEntries={["/profile"]}>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test*=transaction-tabs]").should("not.exist");
    });

    it("displays new transaction button with correct styling", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <NavBar
              drawerOpen={false}
              toggleDrawer={mockToggleDrawer}
              notificationsService={notificationsService}
            />
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=nav-top-new-transaction]")
        .should("exist")
        .and("contain", "New")
        .and("have.attr", "href", "/transaction/new");
    });
  });
});
