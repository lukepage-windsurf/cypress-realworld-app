import React from "react";
import { IconButton, Badge } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

export interface NotificationBadgeProps {
  count?: number;
  className?: string;
  "data-test"?: string;
  badgeDataTest?: string;
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count,
  className,
  "data-test": dataTest = "nav-top-notifications-link",
  badgeDataTest = "nav-top-notifications-count",
}) => {
  return (
    <IconButton
      color="inherit"
      component={RouterLink as any}
      to="/notifications"
      data-test={dataTest}
      size="large"
    >
      <Badge
        badgeContent={count && count > 0 ? count : undefined}
        data-test={badgeDataTest}
        classes={{ badge: className }}
      >
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
};

export default NotificationBadge;
