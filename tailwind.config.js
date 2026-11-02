/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'near-black': '#090909',
        'almost-white': '#f7f9fa',
        'soft-white': '#f0f0f0',
        'steel': '#828384',
        'graphite': '#474747',
        'iron': '#423738',
        'ash': '#6b6b6b',
        'signal-violet': '#af50ff',
        'lavender-mist': '#e1bdff',
        'translucent-panel': 'rgba(51, 50, 72, 0.7)',
      },
      fontFamily: {
        'whyte': ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'stamp-mono': ['JetBrains Mono', 'ui-monospace', 'monospace'],
        'display-italic': ['Lora', 'Georgia', 'serif'],
      },
      borderRadius: {
        'cards': '19.2px',
        'pills': '1584px',
        'buttons': '8px',
        'smallcontrols': '6px',
      },
      letterSpacing: {
        'stamp': '0.2em',
        'label': '0.07em',
      },
      boxShadow: {
        'subtle': 'rgba(16, 24, 40, 0.05) 0px 1px 2px 0px',
        'violet-glow': '0 0 35px -5px rgba(175, 80, 255, 0.35)',
      }
    },
  },
  plugins: [],
}

