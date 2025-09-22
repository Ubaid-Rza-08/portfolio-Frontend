module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        'spin-reverse': 'spin 1.5s linear infinite reverse',
      },
      spacing: {
        '15': '3.75rem',
        '18': '4.5rem',
        '25': '6.25rem',
        '55': '13.75rem',
        '62.5': '15.625rem',
        '125': '31.25rem',
      },
      scale: {
        '102': '1.02',
      },
    },
  },
  plugins: [],
}