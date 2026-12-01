/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
    './contexts/**/*.{js,ts,jsx,tsx}',
    './utils/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Helvetica', 'Arial', 'sans-serif'],
        mono: ['Courier New', 'Courier', 'monospace'],
      },
      colors: {
        primary: {
          '50': '#fee2e2',
          '100': '#fecaca',
          '200': '#fca5a5',
          '300': '#f87171',
          '400': '#ef4444',
          '500': '#e4191e',
          '600': '#dc2626',
          '700': '#b91c1c',
          '800': '#991b1b',
          '900': '#7f1d1d',
          '950': '#450a0a',
        },
        'action-border': '#37bdee',
        'process-cyan': '#49c0ef',
        'academy-teal': '#006A6A',
        'academy-teal-dark': '#005c5c',
        'academy-blue': '#37BDEE',
        'void-blue': '#020617',
        sapphire: '#0ea5e9',
        caution: '#f97316',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
};
