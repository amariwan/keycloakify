import * as React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { MessageAlert } from "./MessageAlert";



// Define metadata for Storybook
type MessageAlertProps = React.ComponentProps<typeof MessageAlert>;

const meta: Meta<MessageAlertProps> = {
    title: "Components/MessageAlert",
    component: MessageAlert,
    tags: ["autodocs"],
    argTypes: {
        message: {
            control: {
                type: 'object'
            }
        }
    }
};

export default meta;

type Story = StoryObj<MessageAlertProps>;

// Error message
export const Error: Story = {
    args: {
        message: {
            type: 'error',
            summary: 'A critical error occurred. Please <strong>try again</strong> later.'
        }
    }
};

// Warning message
export const Warning: Story = {
    args: {
        message: {
            type: 'warning',
            summary: 'This is a warning. Your session will expire soon.'
        }
    }
};

// Info message
export const Info: Story = {
    args: {
        message: {
            type: 'info',
            summary: 'For your information, changes have been saved.'
        }
    }
};

// Success message
export const Success: Story = {
    args: {
        message: {
            type: 'success',
            summary: 'Your operation completed <em>successfully</em>!'
        }
    }
};

// HTML injection test
export const HtmlContent: Story = {
    args: {
        message: {
            type: 'info',
            summary: 'This summary contains <a href="https://example.com">a link</a> and <strong>bold text</strong>.'
        }
    }
};

// No icon / default fallback
export const UnknownType: Story = {
    args: {
        message: {
            type: 'unknown',
            summary: 'Message type not recognized, renders without icon or styles.'
        }
    }
};
