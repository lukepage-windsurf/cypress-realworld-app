import React from "react";
import { createRoot } from "react-dom/client";
import { Router } from "react-router-dom";
import { createTheme, ThemeProvider, StyledEngineProvider, adaptV4Theme } from "@mui/material";

import { Amplify } from "aws-amplify";
import AppCognito from "./containers/AppCognito.jsx";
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

if (process.env.VITE_AWS_COGNITO) {
  const awsConfig = require("../aws-exports-es5");
  Amplify.configure(awsConfig.default);
}

const root = createRoot(document.getElementById("root"));

if (process.env.VITE_AWS_COGNITO) {
  root.render(
    <Router history={history}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={theme}>
          <AppCognito />
        </ThemeProvider>
      </StyledEngineProvider>
    </Router>
  );
} else {
  console.error("AWS Cognito is not configured.");
}
