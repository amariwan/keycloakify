import { Meta, StoryObj } from "@storybook/react-vite";
import { GroupLabel } from "./GroupLabel";
import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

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
    name: "fieldX",
    annotations: {},
    validators: {},
    readOnly: false,
    required: false,
    group: {
        name: "testGroup",
        displayHeader: "Test Überschrift",
        displayDescription: "Das ist eine Beschreibung der Gruppe",
        annotations: {},
        html5DataAnnotations: {
            foo: "bar",
            example: "true"
        }
    }
};

export default {
    title: "Components/GroupLabel",
    component: GroupLabel,
    argTypes: {
        attribute: { control: false },
        groupNameRef: { control: false },
        i18n: { control: false }
    }
} as Meta<typeof GroupLabel>;

// Story: Gruppe mit Header + Beschreibung
export const WithGroup: StoryObj<typeof GroupLabel> = {
    render: () => {
        const groupNameRef = { current: "" };
        return (
            <GroupLabel
                attribute={baseAttribute}
                groupNameRef={groupNameRef}
                i18n={mockI18n}
            />
        );
    }
};

type Story = StoryObj<typeof GroupLabel>;


// Story: Kein Rendern, wenn groupNameRef.current bereits gesetzt
export const SkippedWhenAlreadyRendered: Story = {
    render: () => {
        const groupNameRef = { current: "testGroup" };
        return (
            <GroupLabel
                attribute={baseAttribute}
                groupNameRef={groupNameRef}
                i18n={mockI18n}
            />
        );
    }
};

// Story: Kein Rendern, wenn attribute.group undefined
export const NoGroup: Story = {
    render: () => {
        const groupNameRef = { current: "" };
        const attrNoGroup = { ...baseAttribute, group: undefined };
        return (
            <GroupLabel
                attribute={attrNoGroup}
                groupNameRef={groupNameRef}
                i18n={mockI18n}
            />
        );
    }
};
