import React from "react";
import { createRoot } from "react-dom/client";
import { Router } from "react-router-dom";
import { createTheme, ThemeProvider, StyledEngineProvider, adaptV4Theme } from "@mui/material";

import { GoogleOAuthProvider } from "@matheusluizn/react-google-login";
import AppGoogle from "./containers/AppGoogle.jsx";
import { history } from "./utils/historyUtils.js";

const theme = createTheme(
  adaptV4Theme({
    palette: {
      secondary: {
        main: "#fff",
      },
    },
  })
);

const root = createRoot(document.getElementById("root"));

if (process.env.VITE_GOOGLE) {
  root.render(
    <GoogleOAuthProvider clientId={process.env.VITE_GOOGLE_CLIENTID}>
      <Router history={history}>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={theme}>
            <AppGoogle />
          </ThemeProvider>
        </StyledEngineProvider>
      </Router>
    </GoogleOAuthProvider>
  );
} else {
  console.error("Google OAuth is not configured.");
}
