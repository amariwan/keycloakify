import * as React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, RadioGroupItem } from "./radio-group";

// Define metadata for Storybook
const meta: Meta<typeof RadioGroup> = {
    title: "Components/RadioGroup",
    component: RadioGroup,
    tags: ["autodocs"],
    argTypes: {
        className: { control: 'text' },
        value: { control: 'text' },
        onValueChange: { action: 'onValueChange' }
    }
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

// Default vertical radio group
export const Default: Story = {
    args: {
        children: (
            <>
                <RadioGroupItem value="option1" /> Option 1
                <RadioGroupItem value="option2" /> Option 2
                <RadioGroupItem value="option3" /> Option 3
            </>
        )
    }
};

// Horizontal layout using custom className
export const Horizontal: Story = {
    args: {
        className: 'grid grid-flow-col gap-4',
        children: (
            <>
                <RadioGroupItem value="apple" /> Apple
                <RadioGroupItem value="banana" /> Banana
                <RadioGroupItem value="cherry" /> Cherry
            </>
        )
    }
};

// Controlled component example
export const Controlled: Story = {
    render: () => {
        const [value, setValue] = React.useState('yes');
        return (
            <RadioGroup value={value} onValueChange={setValue} className="grid gap-2">
                <label className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" />
                    <span>Yes</span>
                </label>
                <label className="flex items-center space-x-2">
                    <RadioGroupItem value="no" />
                    <span>No</span>
                </label>
            </RadioGroup>
        );
    }
};

// Disabled item example
export const DisabledOption: Story = {
    args: {
        children: (
            <>
                <RadioGroupItem value="one">One</RadioGroupItem>
                <RadioGroupItem value="two" disabled>Two (Disabled)</RadioGroupItem>
                <RadioGroupItem value="three">Three</RadioGroupItem>
            </>
        )
    }
};

// Custom styling via className
export const CustomStyles: Story = {
    args: {
        className: 'gap-4',
        children: (
            <>
                <RadioGroupItem
                    value="custom"
                    className="border-2 border-purple-500"
                />
                Custom Styled Option
            </>
        )
    }
};
