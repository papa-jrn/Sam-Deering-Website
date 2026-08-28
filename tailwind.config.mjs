/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Sampled from the campaign yard sign
        navy: {
          DEFAULT: '#1601A6',
          dark: '#0D0166',
          light: '#2B1FD0',
        },
        gold: {
          DEFAULT: '#74631E',
          bright: '#C9A649',
          pale: '#E9DFB8',
        },
        sky: '#7EC8F0',
        cream: '#F7F5EE',
      },
      fontFamily: {
        display: ['Oswald', 'Arial Narrow', 'sans-serif'],
        serif: ['Alegreya', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
