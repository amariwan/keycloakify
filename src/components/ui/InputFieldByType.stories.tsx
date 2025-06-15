import React from "react";
import { StoryObj } from "@storybook/react-vite";

import { InputFieldByType } from "./InputFieldByType";
import type { Attribute } from "keycloakify/login/KcContext";
import type { FormAction, FormFieldError } from "keycloakify/login/lib/useUserProfileForm";
import type { I18n } from "@/login/i18n";
type Story = StoryObj<typeof InputFieldByType>;
interface TextareaFieldProps {
    attribute: Attribute;
    valueOrValues: string;
    dispatchFormAction: React.Dispatch<FormAction>;
    displayableErrors: FormFieldError[];
    i18n: I18n;
}
const mockDispatch: React.Dispatch<FormAction> = () => { };

const mockI18n: I18n = {
    msg: (key: string) => <span>{key}</span>,
    msgStr: (key: string) => key,
    advancedMsg: (key: string) => <span>{key}</span>,
    advancedMsgStr: (s: string) => s,
    currentLanguage: { languageTag: "en", label: "English" },
    enabledLanguages: [
        { languageTag: "en", label: "English", href: "#" }
    ],
    isFetchingTranslations: false,
};
const noErrors: FormFieldError[] = [];

const baseAttribute = (overrides: Partial<Attribute>): Attribute => ({
    name: "fieldX",
    annotations: {},
    validators: {},
    readOnly: false,
    autocomplete: undefined,
    ...overrides
} as Attribute);

export default {
    title: "Components/InputFieldByType",
    component: InputFieldByType,
    argTypes: {
        attribute: { control: false },
        dispatchFormAction: { control: false },
        displayableErrors: { control: false },
        i18n: { control: false }
    }
} as Story



export const TextareaField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
TextareaField.args = {
    attribute: baseAttribute({ annotations: { inputType: "textarea", inputTypeRows: 4 } }),
    valueOrValues: "Mehrzeiliger\nText",
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

export const SingleSelectField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
SingleSelectField.args = {
    attribute: baseAttribute({
        annotations: { inputType: "select" },
        validators: { options: { options: ["Option A", "Option B", "Option C"] } }
    }),
    valueOrValues: "Option B",
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Multi Select
export const MultiSelectField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
MultiSelectField.args = {
    attribute: baseAttribute({
        annotations: { inputType: "multiselect" },
        validators: { options: { options: ["Red", "Green", "Blue"] } }
    }),
    valueOrValues: ["Green", "Blue"],
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Radio Buttons
export const RadioButtonsField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
RadioButtonsField.args = {
    attribute: baseAttribute({
        annotations: { inputType: "select-radiobuttons" },
        validators: { options: { options: ["Yes", "No"] } }
    }),
    valueOrValues: "Yes",
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Checkboxes
export const CheckboxesField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
CheckboxesField.args = {
    attribute: baseAttribute({
        annotations: { inputType: "multiselect-checkboxes" },
        validators: { options: { options: ["Apple", "Banana", "Cherry"] } }
    }),
    valueOrValues: ["Banana"],
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Default: Single Input
export const DefaultSingleField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
DefaultSingleField.args = {
    attribute: baseAttribute({ annotations: { inputType: "text" } }),
    valueOrValues: "Einzelwert",
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Default: Multi Input (mit Add/Remove)
export const DefaultMultiField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
DefaultMultiField.args = {
    attribute: baseAttribute({ annotations: { inputType: "text" } }),
    valueOrValues: ["One", "Two"],
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};

// Password Field mit Reveal
export const PasswordField: Story = (args: TextareaFieldProps) => (
    <InputFieldByType {...args} />
);
PasswordField.args = {
    attribute: baseAttribute({ name: "password", annotations: { inputType: "password" } }),
    valueOrValues: "",
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    i18n: mockI18n
};
