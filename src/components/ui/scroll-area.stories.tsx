import { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea, ScrollBar } from "./scroll-area";

// Define metadata for Storybook
const meta: Meta<typeof ScrollArea> = {
    title: "Components/ScrollArea",
    component: ScrollArea,
    tags: ["autodocs"],
    argTypes: {
        className: { control: 'text' },
        style: { control: 'object' }
    }
};

export default meta;

type Story = StoryObj<typeof ScrollArea>;

// Default vertical scroll area with fixed height content
export const Default: Story = {
    args: {
        children: (
            <div style={{ height: '200px', padding: '8px' }}>
                {Array.from({ length: 20 }).map((_, i) => (
                    <p key={i}>Item {i + 1}</p>
                ))}
            </div>
        )
    }
};

// Horizontal scroll area with wide content
export const Horizontal: Story = {
    args: {
        className: 'w-full h-32',
        children: (
            <div style={{ width: '800px', padding: '8px', display: 'flex', gap: '16px' }}>
                {['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'].map(label => (
                    <div key={label} className="p-2 border rounded">{label}</div>
                ))}
            </div>
        ),
        style: { overflowX: 'auto' }
    }
};

// Always visible scrollbars example
export const AlwaysVisible: Story = {
    args: {
        className: 'h-40',
        style: { overflowY: 'scroll' },
        children: (
            <div style={{ padding: '8px' }}>
                {Array.from({ length: 30 }).map((_, i) => (
                    <p key={i}>Line {i + 1}</p>
                ))}
            </div>
        )
    }
};

// Custom styled scrollbar
export const CustomScrollbar: Story = {
    args: {
        className: 'h-40',
        children: (
            <>
                <div style={{ height: '200px', padding: '8px' }}>
                    {Array.from({ length: 20 }).map((_, i) => (
                        <p key={i}>Content {i + 1}</p>
                    ))}
                </div>
                <ScrollBar className="bg-primary" orientation="vertical" />
            </>
        )
    }
};
