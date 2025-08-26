/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Victorian Steampunk Theme
        primary: {
          50: '#f4f2ed',
          100: '#e8e4d6',
          200: '#d1c9ad',
          300: '#baae85',
          400: '#a3935c',
          500: '#c9a961', // Main gold/brass
          600: '#b8860b', // Darker gold
          700: '#96700a',
          800: '#755908',
          900: '#544207',
        },
        secondary: {
          50: '#e8f0ed',
          100: '#d0e1da',
          200: '#a1c3b5',
          300: '#72a590',
          400: '#43876b',
          500: '#1a3a2e', // Deep Victorian green
          600: '#153025',
          700: '#10251c',
          800: '#0b1a13',
          900: '#06100a',
        },
        accent: {
          50: '#fdf8f3',
          100: '#fbf0e7',
          200: '#f7e1cf',
          300: '#f3d2b7',
          400: '#efc39f',
          500: '#b87333', // Copper/Bronze
          600: '#a06029',
          700: '#884d1f',
          800: '#703a15',
          900: '#58270b',
        },
        brass: {
          light: '#d4af37',
          DEFAULT: '#c9a961',
          dark: '#b8860b',
        },
        copper: {
          light: '#da8a67',
          DEFAULT: '#b87c4c',
          dark: '#96633a',
        },
        patina: {
          light: '#7fb5a6',
          DEFAULT: '#5f9e8f',
          dark: '#4a7c70',
        },
        steam: {
          white: '#f8f8f6',
          gray: '#d3d3d1',
          dark: '#4a4a48',
        },
        victorian: {
          green: '#1a3a2e',
          darkGreen: '#0f1f19',
          gold: '#c9a961',
          bronze: '#8b6239',
          brown: '#3d2817',
          burgundy: '#5c1e1e',
          cream: '#faf7f0',
          parchment: '#f4f0e8',
        },
        'gear-gold': '#c9a961',
        'gear-shadow': '#2d2416',
        'mechanism-silver': '#c0c0bd',
        'rust-orange': '#b7410e',
      },
      fontFamily: {
        'sherlock': ['Playfair Display', 'serif'],
        'body': ['Crimson Text', 'serif'],
      },
      backgroundImage: {
        'victorian-pattern': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect width=\"100\" height=\"100\" fill=\"%23f3f0e8\"/><g fill=\"%238b4513\" opacity=\"0.1\"><circle cx=\"20\" cy=\"20\" r=\"2\"/><circle cx=\"80\" cy=\"20\" r=\"2\"/><circle cx=\"20\" cy=\"80\" r=\"2\"/><circle cx=\"80\" cy=\"80\" r=\"2\"/></g></svg>')",
      }
    },
  },
  plugins: [
    require('daisyui'),
    require('@tailwindcss/forms'),
  ],
  daisyui: {
    themes: [
      {
        steampunk: {
          "primary": "#c9a961",      // Brass gold
          "secondary": "#1a3a2e",     // Victorian green
          "accent": "#b87333",        // Copper
          "neutral": "#3d2817",       // Dark brown
          // "base-100": "#0f1f19",   // Removed to show body background
          "base-200": "#1a3a2e",      // Slightly lighter
          "base-300": "#2d4f42",      // Even lighter
          "info": "#5f9e8f",          // Patina
          "success": "#7fb5a6",       // Light patina
          "warning": "#b7410e",       // Rust orange
          "error": "#8b2c2c",         // Deep red
        },
      },
    ],
  },
}