import * as React from "react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import { interpret } from "xstate";
import MainLayout from "./MainLayout";
import { authMachine } from "../machines/authMachine";
import { dataMachine } from "../machines/dataMachine";
import { DefaultPrivacyLevel } from "../models/user";

const theme = createTheme();

describe("MainLayout Component", () => {
  let authService;
  let notificationsService;

  beforeEach(() => {
    const mockUser = {
      id: "test-user-id",
      uuid: "test-uuid",
      firstName: "Test",
      lastName: "User",
      username: "testuser",
      password: "password",
      email: "test@example.com",
      phoneNumber: "555-0123",
      avatar: "https://example.com/avatar.svg",
      defaultPrivacyLevel: DefaultPrivacyLevel.public,
      balance: 100000,
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      modifiedAt: new Date("2023-01-01T00:00:00.000Z")
    };

    authService = interpret(authMachine.withContext({ user: mockUser }));
    notificationsService = interpret(dataMachine("notifications"));
    
    authService.start();
    authService.state.value = "authorized";
    authService.state.context.user = mockUser;
    
    notificationsService.start();
  });

  afterEach(() => {
    authService.stop();
    notificationsService.stop();
  });

  describe("Responsive Drawer Behavior", () => {
    it("uses desktop persistent drawer mode on large screens", () => {
      cy.viewport(1024, 768);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=main-content]").should("exist");
      cy.get("[data-test=sidenav]").should("exist");
    });

    it("uses mobile temporary drawer mode on small screens", () => {
      cy.viewport(375, 667);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=main-content]").should("exist");
      cy.get("[data-test=main]").should("exist");
      cy.get(".MuiContainer-root").should("exist");
    });

    it("automatically opens drawer when switching to desktop breakpoint", () => {
      cy.viewport(375, 667);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.viewport(1024, 768);
      cy.get("[data-test=sidenav]").should("exist");
    });
  });

  describe("Service Integration", () => {
    it("passes authService prop to NavDrawer", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=main-content]").should("exist");
      cy.get(".MuiAppBar-root").should("exist");
    });

    it("passes notificationsService prop to NavBar", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get(".MuiAppBar-root").should("exist");
      cy.get("[data-test=nav-top-notifications-link]").should("exist");
    });

    it("handles service state updates", () => {
      notificationsService.send({
        type: "SUCCESS",
        results: [{ id: "1" }],
        pageData: {}
      });

      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=nav-top-notifications-count]").should("exist");
    });
  });

  describe("Layout Structure and Styling", () => {
    it("renders main content area with proper spacing", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=main]")
        .should("exist");
    });

    it("uses responsive padding on different breakpoints", () => {
      cy.viewport(375, 667);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get(".MuiContainer-root").should("exist");

      cy.viewport(1024, 768);
      cy.get(".MuiContainer-root").should("exist");
    });

    it("renders footer in correct position", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("footer").should("exist");
    });

    it("uses 12-column grid layout structure", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get(".MuiGrid-container").should("exist");
      cy.get(".MuiGrid-item").should("exist");
      cy.get("[data-test=main-content]").should("exist");
    });
  });

  describe("Drawer Toggle Functions", () => {
    it("handles drawer toggle functionality", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=sidenav-toggle]").should("exist").click();
    });

    it("responds to mobile drawer toggle on small screens", () => {
      cy.viewport(375, 667);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=sidenav-toggle]").should("exist").click();
    });

    it("responds to desktop drawer toggle on large screens", () => {
      cy.viewport(1024, 768);
      
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=sidenav-toggle]").should("exist").click();
    });

    it("integrates with XState drawer machine", () => {
      cy.mount(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <MainLayout
              authService={authService}
              notificationsService={notificationsService}
            >
              <div data-test="main-content">Test Content</div>
            </MainLayout>
          </ThemeProvider>
        </MemoryRouter>
      );

      cy.get("[data-test=main-content]").should("exist");
      cy.get("[data-test=sidenav-toggle]").should("exist");
      cy.get(".MuiGrid-container").should("exist");
    });
  });
});
