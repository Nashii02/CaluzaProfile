/**
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  content: [
    "./src/views/**/*.ejs",
    "./src/views/layouts/**/*.ejs",
    "./src/views/partials/**/*.ejs",
    "./src/views/pages/**/*.ejs",
    "./public/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        // We'll define our brand colors
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#26323f',
          900: '#1e293b',
        },
      },
      spacing: {
        // We can add custom spacing if needed, but Tailwind's default is extensive
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            color: theme('colors.gray.800'),
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: theme('colors.primary.600'),
              },
            },
            h1: {
              color: theme('colors.gray.900'),
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h2: {
              color: theme('colors.gray.900'),
              fontWeight: '600',
            },
            h3: {
              color: theme('colors.gray.800'),
              fontWeight: '600',
            },
            'strong': {
              color: theme('colors.gray.900'),
            },
            ol: {
              marginLeft: theme('spacing.8'),
            },
            ul: {
              marginLeft: theme('spacing.8'),
            },
            li: {
              marginTop: theme('spacing.2'),
              marginBottom: theme('spacing.2'),
            },
            blockquote: {
              borderLeftWidth: theme('spacing.4'),
              borderLeftColor: theme('colors.gray.300'),
              paddingLeft: theme('spacing.4'),
              fontStyle: 'italic',
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
