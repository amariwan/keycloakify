import * as React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectGroup,
    SelectLabel,
    SelectSeparator,
    SelectScrollUpButton,
    SelectScrollDownButton
} from "./select";

const meta: Meta<typeof Select> = {
    title: "Components/Select",
    component: Select,
    subcomponents: {
        SelectTrigger,
        SelectValue,
        SelectContent,
        SelectItem,
        SelectGroup,
        SelectLabel,
        SelectSeparator,
        SelectScrollUpButton,
        SelectScrollDownButton
    },
    tags: ["autodocs"],
    argTypes: {
        value: { control: 'text' },
        onValueChange: { action: 'onValueChange' }
    }
};

export default meta;
type Story = StoryObj<typeof Select>;

// Basic select usage
export const Default: Story = {
    args: {
        children: (
            <>
                <SelectTrigger aria-label="Default select">
                    <SelectValue placeholder="Choose an option" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="option1">Option 1</SelectItem>
                    <SelectItem value="option2">Option 2</SelectItem>
                    <SelectItem value="option3">Option 3</SelectItem>
                </SelectContent>
            </>
        )
    }
};

// Grouped items example
export const Grouped: Story = {
    args: {
        children: (
            <>
                <SelectTrigger aria-label="Grouped select">
                    <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectLabel>Fruits</SelectLabel>
                    <SelectGroup>
                        <SelectItem value="apple">Apple</SelectItem>
                        <SelectItem value="banana">Banana</SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectLabel>Vegetables</SelectLabel>
                    <SelectGroup>
                        <SelectItem value="carrot">Carrot</SelectItem>
                        <SelectItem value="lettuce">Lettuce</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </>
        )
    }
};

// Disabled items example
export const DisabledOptions: Story = {
    args: {
        children: (
            <>
                <SelectTrigger aria-label="Select with disabled items">
                    <SelectValue placeholder="Choose" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="one">One</SelectItem>
                    <SelectItem value="two" disabled>Two (Disabled)</SelectItem>
                    <SelectItem value="three">Three</SelectItem>
                </SelectContent>
            </>
        )
    }
};

// Controlled select example
export const Controlled: Story = {
    render: () => {
        const [value, setValue] = React.useState<string | undefined>(undefined);
        return (
            <Select value={value} onValueChange={setValue}>
                <SelectTrigger aria-label="Controlled select">
                    <SelectValue placeholder="Pick a letter" />
                </SelectTrigger>
                <SelectContent>
                    {['A', 'B', 'C', 'D', 'E'].map(letter => (
                        <SelectItem key={letter} value={letter}>{letter}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        );
    }
};

// Long list for scrolling
export const LongList: Story = {
    args: {
        children: (
            <>
                <SelectTrigger aria-label="Long list select">
                    <SelectValue placeholder="Select item" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({ length: 30 }).map((_, i) => (
                        <SelectItem key={`item${i}`} value={`item${i}`}>Item {i + 1}</SelectItem>
                    ))}
                </SelectContent>
            </>
        )
    }
};

// Custom width via className
export const CustomWidth: Story = {
    args: {
        children: (
            <div className="w-60">
                <SelectTrigger aria-label="Wide select">
                    <SelectValue placeholder="Wide dropdown" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="x">X</SelectItem>
                    <SelectItem value="y">Y</SelectItem>
                    <SelectItem value="z">Z</SelectItem>
                </SelectContent>
            </div>
        )
    }
};
