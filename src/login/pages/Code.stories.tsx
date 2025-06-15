import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "code.ftl" });

const meta = {
  title: "login/code.ftl",
  component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <KcPageStory />
};
export const WithErrorCode: Story = {
  render: () => (
    <KcPageStory
      kcContext={{
        code: {
          success: false,
          error: "Failed to generate code"
        }
      }}
    />
  )
};
export const WithEnglishLanguage: Story = {
  render: () => (
    <KcPageStory
      kcContext={{
        locale: {
          currentLanguageTag: "en"
        },
        code: {
          success: true,
          code: "XYZ789"
        }
      }}
    />
  )
};
export const WithHtmlErrorMessage: Story = {
  render: () => (
    <KcPageStory
      kcContext={{
        code: {
          success: false,
          error:
            "Something went wrong. <a href='https://gwq-serviceplus.de'>Try again</a>"
        }
      }}
    />
  )
};
