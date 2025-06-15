import React from "react";
import { StoryObj } from "@storybook/react-vite";
import { TextareaTag, SelectTag, InputTag, InputTagSelects } from "./InputTags";
import type { Attribute } from "keycloakify/login/KcContext";
import type { FormAction, FormFieldError } from "keycloakify/login/lib/useUserProfileForm";
import type { I18n } from "@/login/i18n";
interface InputTagProps {
    attribute: Attribute;
    valueOrValues: string | string[];
    dispatchFormAction: React.Dispatch<FormAction>;
    displayableErrors: FormFieldError[];
    i18n: I18n;
    fieldIndex: number | undefined;
}
type Story = StoryObj<InputTagProps>;

const mockDispatch: React.Dispatch<FormAction> = () => { };

// Mock I18n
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

// Basis-Attribute
const baseAttribute: Attribute = {
    name: "fieldX",
    annotations: {
        inputType: "text",
        inputTypePlaceholder: "enter text"
    },
    validators: {},
    readOnly: false,
    required: false
};

// Basis-Fehler-Array
const noErrors: FormFieldError[] = [];

// Meta
export default {
    title: "Components/InputTags",
    component: InputTag
} as Story;

// Story: InputTag (einzelnes Feld)
export const BasicInput: Story = (args: InputTagProps) => <InputTag {...args} />;
BasicInput.args = {
    attribute: baseAttribute,
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: "Hello",
    fieldIndex: undefined,
    i18n: mockI18n
};

// Story: InputTag (multivalued, zweites Element)
export const MultiValueInput: Story = (args: InputTagProps) => <InputTag {...args} />;
MultiValueInput.args = {
    attribute: { ...baseAttribute, annotations: { inputType: "text" } },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: ["One", "Two", "Three"],
    fieldIndex: 1,
    i18n: mockI18n
};

// Story: TextareaTag
export const BasicTextarea: Story = (args: InputTagProps) => (
    <TextareaTag {...args} valueOrValues={typeof args.valueOrValues === "string" ? args.valueOrValues : args.valueOrValues[0] || ""} />
);
BasicTextarea.args = {
    attribute: { ...baseAttribute, annotations: { inputType: "textarea" } },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: "Mehrzeiliger\nText",
    i18n: mockI18n
};

// Story: SelectTag (single)
export const SingleSelect: Story = (args: InputTagProps) => <SelectTag {...args} />;
SingleSelect.args = {
    attribute: {
        ...baseAttribute,
        annotations: { inputType: "select" },
        validators: { options: { options: ["Option A", "Option B", "Option C"] } }
    },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: "Option B",
    i18n: mockI18n
};

// Story: SelectTag (multi)
export const MultiSelect: Story = (args: InputTagProps) => <SelectTag {...args} />;
MultiSelect.args = {
    attribute: {
        ...baseAttribute,
        annotations: { inputType: "multiselect" },
        validators: { options: { options: ["Red", "Green", "Blue"] } }
    },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: ["Green", "Blue"],
    i18n: mockI18n
};

// Story: InputTagSelects (Radiobuttons)
export const RadioButtons: Story = (args: InputTagProps) => <InputTagSelects {...args} />;
RadioButtons.args = {
    attribute: {
        ...baseAttribute,
        annotations: { inputType: "select-radiobuttons" },
        validators: { options: { options: ["Yes", "No"] } }
    },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: "Yes",
    i18n: mockI18n
};

// Story: InputTagSelects (Checkboxes)
export const Checkboxes: Story = (args: InputTagProps) => <InputTagSelects {...args} />;
Checkboxes.args = {
    attribute: {
        ...baseAttribute,
        annotations: { inputType: "multiselect-checkboxes" },
        validators: { options: { options: ["Apple", "Banana", "Cherry"] } }
    },
    dispatchFormAction: mockDispatch,
    displayableErrors: noErrors,
    valueOrValues: ["Banana"],
    i18n: mockI18n
};
