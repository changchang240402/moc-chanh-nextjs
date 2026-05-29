import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#F5F0E8',    // Milk White
          secondary: '#FAF7F2',  // Cream White
        },
        accent: '#87A878',       // Sage Green
        action: {
          DEFAULT: '#2D5A27',    // Forest Green
          hover: '#1E3D1A',      // Forest Green Dark
        },
        border: {
          DEFAULT: '#D4DDC8',    // Soft border
        },
        text: {
          primary: '#2C2C2C',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        'general-sans': ['General Sans', 'sans-serif'],
        satoshi: ['Satoshi', 'sans-serif'],
        sans: ['Satoshi', 'sans-serif'],
      },
      fontSize: {
        'h1': ['36px', { fontWeight: '700', fontFamily: 'General Sans' }],
        'h2': ['24px', { fontWeight: '600', fontFamily: 'General Sans' }],
        'h3': ['20px', { fontWeight: '600', fontFamily: 'General Sans' }],
        'body': ['16px', { fontWeight: '400', fontFamily: 'Satoshi' }],
        'sm': ['14px', { fontWeight: '400', fontFamily: 'Satoshi' }],
      },
      borderRadius: {
        '12': '12px',
        '16': '16px',
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(0, 0, 0, 0.1)',
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
      },
      spacing: {
        safe: 'max(1rem, env(safe-area-inset-left))',
      },
    },
  },
  plugins: [],
};

export default config;
