import type { Meta, StoryObj } from "@storybook/react";
import { interpret } from "xstate";
import AlertBar from "./AlertBar";
import { Severities, snackbarMachine } from "../machines/snackbarMachine";

const meta: Meta<typeof AlertBar> = {
  title: "Components/AlertBar",
  component: AlertBar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    snackbarService: (() => {
      const service = interpret(snackbarMachine);
      service.start();
      service.send("SHOW", {
        severity: Severities.success,
        message: "Operation completed successfully!",
      });
      return service;
    })(),
  },
};

export const Error: Story = {
  args: {
    snackbarService: (() => {
      const service = interpret(snackbarMachine);
      service.start();
      service.send("SHOW", {
        severity: Severities.error,
        message: "An error occurred. Please try again.",
      });
      return service;
    })(),
  },
};

export const Warning: Story = {
  args: {
    snackbarService: (() => {
      const service = interpret(snackbarMachine);
      service.start();
      service.send("SHOW", {
        severity: Severities.warning,
        message: "Please check your input and try again.",
      });
      return service;
    })(),
  },
};

export const Info: Story = {
  args: {
    snackbarService: (() => {
      const service = interpret(snackbarMachine);
      service.start();
      service.send("SHOW", {
        severity: Severities.info,
        message: "Here is some helpful information.",
      });
      return service;
    })(),
  },
};
