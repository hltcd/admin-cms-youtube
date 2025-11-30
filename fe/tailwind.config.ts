/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // bật dark mode qua class .dark
  theme: {
    extend: {
      fontSize: {
        fs25: '25px',
      },
    },
  },
  // plugins: [require('daisyui')],
  // daisyui: {
  //   themes: ['light', 'dark', 'cupcake'], // có thể chọn theme
  // },
};
