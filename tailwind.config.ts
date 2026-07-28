import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      maxWidth: {
        "sub-container": "1200px",
        "sub-container-2": "1100px",
        container: "1300px",
        "1/2": "51%",
        "3/5": "60%",
        "3/4": "75%",
        181: "725px",
      },
      minWidth: {
        156: "700px",
        207: "828px",
      },
      colors: {
        primary: {
          50: "#f8a7aa",
          100: "#f69599",
          200: "#f58388",
          300: "#f37177",
          400: "#f26066",
          500: "#f04e55",
          600: "#d8464d",
          700: "#c03e44",
          800: "#a8373b",
          900: "#902f33",
        },
        plaster: "#EFDCC4",
        "c-gray": "#F4F4F4",
        charcoal: "#5C5D5E",
        "bold-black": "#232524",
        "c-white": "#f2f3f5",
        "milk-white": "#dddddd",
        "dark-yellow": "#EFDDC4",
        skin: "#F3ECE2",
      },
      padding: {
        6.5: "26px",
        15: "60px",
        17: "68px",
        18: "72px",
        19: "76px",
      },
      screens: {
        "2lg": "1120px",
        xs: "400px",
      },
      fontSize: {
        "xs-0": "10px",
        "2xl-2": "26px",
        "2.5xl": "30px",
        "3xl": "32px",
      },
      height: {
        34: "136px",
        41: "164px",
        150: "600px",
        "3/4vh": "75vh",
      },
      minHeight: {
        74: "296px",
        97: "387px",
        112: "450px",
      },
      maxHeight: {
        97: "387px",
        119: "477px",
      },
      margin: {
        25.5: "102px",
        29: "116px",
      },
      lineHeight: {
        10: "41px",
      },
      zIndex: {
        1001: "1001",
        1002: "1002",
        1003: "1003",
        1004: "1004",
      },
      borderRadius: {
        "lg-1": "10px",
      },
      spacing: {
        20.5: "82px",
      },
    },
  },
  plugins: [],
};
export default config;
