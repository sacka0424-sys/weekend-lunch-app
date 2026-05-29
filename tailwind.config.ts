import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1C244C',
        sunshine: '#F9CC59',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(28, 36, 76, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
