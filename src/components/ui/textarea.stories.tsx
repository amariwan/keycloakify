import * as React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./textarea";

const meta: Meta<typeof Textarea> = {
    title: "Components/Textarea",
    component: Textarea,
    tags: ["autodocs"],
    argTypes: {
        placeholder: { control: 'text' },
        rows: { control: { type: 'number', min: 1 } },
        disabled: { control: 'boolean' },
        className: { control: 'text' }
    }
};

export default meta;

type Story = StoryObj<typeof Textarea>;

// Default textarea
export const Default: Story = {
    args: {
        placeholder: 'Enter text...',
    }
};

// With placeholder and multiple rows
export const MultipleRows: Story = {
    args: {
        placeholder: 'Write your feedback here...',
        rows: 4
    }
};

// Disabled textarea
export const Disabled: Story = {
    args: {
        placeholder: 'Cannot edit',
        disabled: true
    }
};

// Custom styles via className
export const CustomStyles: Story = {
    args: {
        placeholder: 'Styled textarea',
        className: 'bg-gray-100 border-gray-300 text-gray-800'
    }
};

// Controlled textarea example
export const Controlled: Story = {
    render: () => {
        const [value, setValue] = React.useState('');
        return (
            <Textarea
                placeholder="Controlled input"
                value={value}
                onChange={e => setValue(e.target.value)}
                rows={3}
            />
        );
    }
};

// Resizable textarea
export const Resizable: Story = {
    args: {
        placeholder: 'Resizable textarea',
        style: { resize: 'vertical' }
    }
};
