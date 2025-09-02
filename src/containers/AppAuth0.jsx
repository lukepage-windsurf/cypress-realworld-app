import React, { useEffect } from "react";
import { styled } from "@mui/material/styles";
import { useActor, useMachine } from "@xstate/react";
import { CssBaseline } from "@mui/material";

import { snackbarMachine } from "../machines/snackbarMachine.js";
import { notificationsMachine } from "../machines/notificationsMachine.js";
import { authService } from "../machines/authMachine.js";
import AlertBar from "../components/AlertBar.jsx";
import { bankAccountsMachine } from "../machines/bankAccountsMachine.js";
import PrivateRoutesContainer from "./PrivateRoutesContainer.jsx";
import { useAuth0, withAuthenticationRequired } from "@auth0/auth0-react";

const PREFIX = "appAuth0";

const classes = {
  root: `${PREFIX}-root`,
};

const Root = styled("div")(({ theme }) => ({
  [`&.${classes.root}`]: {
    display: "flex",
  },
}));

if (window.Cypress) {
  window.authService = authService;
}

/**
 * Auth0 Application Component
 * @returns {React.Component} The Auth0 app component
 */
const AppAuth0 = () => {
  const { isAuthenticated, user, getAccessTokenSilently } = useAuth0();

  const [authState] = useActor(authService);
  const [, , notificationsService] = useMachine(notificationsMachine);
  const [, , snackbarService] = useMachine(snackbarMachine);
  const [, , bankAccountsService] = useMachine(bankAccountsMachine);

  useEffect(() => {
    (async function waitForToken() {
      const token = await getAccessTokenSilently();
      authService.send("AUTH0", { user, token });
    })();
  }, [isAuthenticated, user, getAccessTokenSilently]);

  const isLoggedIn =
    authState.matches("authorized") ||
    authState.matches("refreshing") ||
    authState.matches("updating");

  return (
    <Root className={classes.root}>
      <CssBaseline />

      {isLoggedIn && (
        <PrivateRoutesContainer
          isLoggedIn={isLoggedIn}
          notificationsService={notificationsService}
          authService={authService}
          snackbarService={snackbarService}
          bankAccountsService={bankAccountsService}
        />
      )}

      <AlertBar snackbarService={snackbarService} />
    </Root>
  );
};

const appAuth0 = withAuthenticationRequired(AppAuth0);
export default appAuth0;
