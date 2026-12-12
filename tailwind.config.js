/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Editorial Midnight Royal
        canvas: '#031933',        // Fundo base e void absoluto
        surface: '#0b2b52',       // Fundo elevado e botão preenchido único
        'cork-border': '#184173', // Divisores tracejados e bordas sutis
        steel: '#3b699e',         // Divisores secundários
        cream: '#ffedd7',         // Texto principal, títulos e botões ghost
        ember: '#d49b42',         // Destaque raro para lotes/créditos
      },
      fontFamily: {
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        legal: ['Arial', 'system-ui', 'sans-serif'],
      },
      lineHeight: {
        sculptural: '0.9',
        subheading: '1',
        editorial: '1.26',
      },
      borderRadius: {
        card: '12px',
        ghost: '22.5px',
        pill: '36px',
        input: '0px',
      },
      spacing: {
        '18': '18px',
        '31': '31px',
        '41': '41px',
        '45': '45px',
        '68': '68px',
        '204': '204px',
      },
      animation: {
        floating: 'floating 3s ease-in-out infinite',
      },
      keyframes: {
        floating: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};