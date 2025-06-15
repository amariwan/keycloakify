import * as React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import AddRemoveButtonsMultiValuedAttribute from "./AddRemoveButtonsMultiValuedAttribute";
import type { Attribute } from "keycloakify/login/KcContext";
import type { FormAction } from "keycloakify/login/lib/useUserProfileForm";
import type { I18n } from "@/login/i18n";

type Story = StoryObj<typeof AddRemoveButtonsMultiValuedAttribute>;

const mockDispatch: React.Dispatch<Extract<FormAction, { action: "update" }>> = () => { };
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

const baseAttribute: Attribute = {
    name: "myField",
    annotations: {},
    validators: {},
    readOnly: false,
    required: false,
};

const meta: Meta<typeof AddRemoveButtonsMultiValuedAttribute> = {
    title: "Components/AddRemoveButtonsMultiValuedAttribute",
    component: AddRemoveButtonsMultiValuedAttribute,
    tags: ["autodocs"],
    args: {
        attribute: baseAttribute,
        dispatchFormAction: mockDispatch,
        i18n: mockI18n,
        values: [""],
        fieldIndex: 0
    },
    argTypes: {
        values: {
            control: { type: "object" },
            description: "Aktuelle Werte der mehrwertigen Attribut-Felder",
            table: {
                type: { summary: "string[]" },
                defaultValue: { summary: "[]" }
            }
        },
        fieldIndex: {
            control: { type: "number" },
            description: "Index des aktuellen Feld-Elements",
            table: {
                type: { summary: "number" },
                defaultValue: { summary: "0" }
            }
        }
    },
};

export default meta;


export const SingleValue: Story = {
    args: {
        values: [""],
        fieldIndex: 0,
    },
};


export const MultipleValues: Story = {
    args: {
        values: ["A", "B"],
        fieldIndex: 1,
    },
};
