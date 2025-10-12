/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        sage: 'var(--color-sage)',
        cream: 'var(--color-cream)',
        'warm-gray': 'var(--color-warm-gray)',
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        muted: 'var(--color-muted)',
      },
      fontFamily: {
        serif: ['var(--font-mameron)', 'serif'],
        sans: ['var(--font-lato)', 'sans-serif'],
        mameron: ['var(--font-mameron)', 'serif'],
        'eyesome-script': ['var(--font-eyesome-script)', 'cursive'],
      },
    },
  },
  plugins: [],
}