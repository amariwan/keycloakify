import { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertTitle, AlertDescription } from "./alert";
import { Info, AlertCircle } from "lucide-react";

// Define metadata for Storybook
const meta: Meta<typeof Alert> = {
    title: "Components/Alert",
    component: Alert,
    tags: ["autodocs"],
    argTypes: {
        variant: {
            control: {
                type: 'select'
            },
            options: ['default', 'destructive']
        },
        className: {
            control: 'text'
        }
    }
};

export default meta;

type Story = StoryObj<typeof Alert>;

// Default alert story
export const Default: Story = {
    args: {
        variant: 'default',
        children: (
            <>
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>This is a default alert — check it out!</AlertDescription>
            </>
        )
    }
};

// Destructive alert story
export const Destructive: Story = {
    args: {
        variant: 'destructive',
        children: (
            <>
                <AlertTitle>Danger</AlertTitle>
                <AlertDescription>This action cannot be undone. Proceed with caution!</AlertDescription>
            </>
        )
    }
};

// Alert with an icon (default variant)
export const WithIcon: Story = {
    args: {
        variant: 'default',
        children: (
            <>
                <Info className="h-4 w-4" />
                <AlertTitle>Info</AlertTitle>
                <AlertDescription>This alert includes an icon.</AlertDescription>
            </>
        )
    }
};

// Alert with an error icon (destructive variant)
export const ErrorIcon: Story = {
    args: {
        variant: 'destructive',
        children: (
            <>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Something went wrong!</AlertDescription>
            </>
        )
    }
};

// Alert with custom styles via className\export const CustomStyles: Story = {
export const CustomStyles: Story = {
    args: {
        variant: 'default',
        className: 'bg-blue-100 text-blue-800 border-blue-200',
        children: (
            <>
                <AlertTitle>Custom Styled Alert</AlertTitle>
                <AlertDescription>This alert has custom styles applied.</AlertDescription>
            </>
        )
    }
};

// Alert demonstrating long multi-line descriptions
export const LongDescription: Story = {
    args: {
        variant: 'default',
        children: (
            <>
                <AlertTitle>Notice</AlertTitle>
                <AlertDescription>
                    {`This is a very long description to demonstrate how the alert component handles multi-line text. It can wrap properly and maintain readability, even when the content is more verbose than usual.`}
                </AlertDescription>
            </>
        )
    }
};
