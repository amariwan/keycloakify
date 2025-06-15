import "../src/styles/index.css";

/** @type { import('@storybook/react-vite').Preview } */
export default {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    tags: ["autodocs"],
    a11y: {
      test: "todo"
    }
  }
};
