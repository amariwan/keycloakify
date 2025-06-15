import { Meta, StoryObj } from "@storybook/react-vite";
import { LanguageSwitcher } from "./LanguageSwitcher";



// Define metadata for Storybook
const meta: Meta<typeof LanguageSwitcher> = {
    title: "Components/LanguageSwitcher",
    component: LanguageSwitcher,
    tags: ["autodocs"],
    argTypes: {
        currentLanguage: {
            control: {
                type: 'object'
            }
        },
        enabledLanguages: {
            control: {
                type: 'object'
            }
        }
    }
};

export default meta;

type Story = StoryObj<typeof LanguageSwitcher>;

// Story: with multiple languages (default)
export const Default: Story = {
    args: {
        currentLanguage: { languageTag: 'en' },
        enabledLanguages: [
            { languageTag: 'en', label: 'English', href: '/en' },
            { languageTag: 'de', label: 'Deutsch', href: '/de' }
        ]
    }
};

// Story: more languages
export const MultipleLanguages: Story = {
    args: {
        currentLanguage: { languageTag: 'de' },
        enabledLanguages: [
            { languageTag: 'en', label: 'English', href: '/en' },
            { languageTag: 'de', label: 'Deutsch', href: '/de' },
            { languageTag: 'fr', label: 'Français', href: '/fr' }
        ]
    }
};

// Story: single language (renders null)
export const SingleLanguage: Story = {
    args: {
        currentLanguage: { languageTag: 'en' },
        enabledLanguages: [
            { languageTag: 'en', label: 'English', href: '/en' }
        ]
    }
};

// Story: custom width via CSS class
export const CustomWidth: Story = {
    args: {
        currentLanguage: { languageTag: 'fr' },
        enabledLanguages: [
            { languageTag: 'en', label: 'English', href: '/en' },
            { languageTag: 'de', label: 'Deutsch', href: '/de' },
            { languageTag: 'fr', label: 'Français', href: '/fr' }
        ],
        // you can override the trigger width via global CSS or wrapper
    }
};
