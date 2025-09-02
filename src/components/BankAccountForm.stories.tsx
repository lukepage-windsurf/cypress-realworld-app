import type { Meta, StoryObj } from "@storybook/react";
import BankAccountForm from "./BankAccountForm";

const meta: Meta<typeof BankAccountForm> = {
  title: "Components/BankAccountForm",
  component: BankAccountForm,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockCreateBankAccount = () => {
  console.log("Bank account created");
};

export const Default: Story = {
  args: {
    userId: "story-user-id",
    createBankAccount: mockCreateBankAccount,
  },
};

export const OnboardingMode: Story = {
  args: {
    userId: "story-user-id",
    createBankAccount: mockCreateBankAccount,
    onboarding: true,
  },
};
