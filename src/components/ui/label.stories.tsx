import { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./label";

// Define metadata for the Label component
const meta: Meta<typeof Label> = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text"
    },
    className: {
      control: "text"
    }
  }
};

export default meta;

export const Default: StoryObj = {
  args: {
    children: "Label Text"
  }
};

export const CustomClass: StoryObj = {
  args: {
    children: "Custom Label",
    className: "text-red-500"
  }
};

export const Disabled: StoryObj = {
  args: {
    children: "Disabled Label",
    className: "peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
  }
};
