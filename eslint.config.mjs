import js from "@eslint/js";

export default [
  js.configs.recommended,

  {
    files: ["**/*.js"],

    languageOptions: {
      globals: {
        module: "readonly",
      },
    },

    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
    },
  },
];