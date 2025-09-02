import type { Meta, StoryObj } from "@storybook/react";
import SignInForm from "./SignInForm";

const meta: Meta<typeof SignInForm> = {
  title: "Components/SignInForm",
  component: SignInForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithRememberMe: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = canvasElement;
    const rememberCheckbox = canvas.querySelector(
      '[data-test="signin-remember-me"] input'
    ) as HTMLInputElement;
    if (rememberCheckbox) {
      rememberCheckbox.click();
    }
  },
};
