/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1e3a5f',
          hover: '#15294a',
          indigo: '#3a4778',
        },
        teal: {
          deepest: '#063b39',
          primary: '#0f766e',
          text: '#18322f',
        },
        accent: {
          gold: '#e09f3e',
          brick: '#bc4749',
          soft: '#f5cb5c',
          emerald: '#15825f',
          sage: '#44928a',
        },
        surface: {
          page: '#f7f8f4',
          card: '#ffffff',
          subtle: '#fbfbfc',
          back: '#ffffff/90',
        },
        onDark: {
          text: '#ffffff',
          muted: '#ffffff/70',
          body: '#ffffff/78',
          caption: '#ffffff/65',
          ring: 'border-white/45',
          shape1: 'bg-white/10',
          shape2: 'bg-[#f5cb5c]/20',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '2px',
        card: '28px',
        blob: '35%',
        full: '9999px',
      },
      boxShadow: {
        card: '0 24px 70px rgba(24,50,47,0.12)',
        'focus-ring': '0 0 0 3px rgba(30, 58, 95, 0.12)',
      },
      fontFamily: {
        sans: ['Cairo', 'Segoe UI', 'Noto Sans Arabic', 'system-ui', 'sans-serif'],
        serif: ['Cairo', 'Segoe UI', 'Noto Sans Arabic', 'Georgia', 'serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        '0.18em': '0.18em',
        '0.22em': '0.22em',
        '0.3em': '0.3em',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(125deg, #063b39 0%, #0f766e 38%, #e09f3e 70%, #bc4749 100%)',
        'submit-gradient': 'linear-gradient(90deg, #15825f, #3a4778)',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        floatShape: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(22px, -18px, 0) rotate(8deg)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        signupFade: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        countryPanelIn: {
          from: { opacity: '0', transform: 'translateY(calc(-100% - 2px)) scaleY(0.94)' },
          to: { opacity: '1', transform: 'translateY(calc(-100% - 8px)) scaleY(1)' },
        },
      },
      animation: {
        'gradient-shift': 'gradientShift 14s ease infinite',
        'float-shape': 'floatShape 9s ease-in-out infinite',
        'fade-in': 'fadeIn 650ms cubic-bezier(.2,.8,.2,1) both',
        'signup-fade': 'signupFade 350ms ease-out both',
        'spin': 'spin 700ms linear infinite',
        'country-panel-in': 'countryPanelIn 200ms cubic-bezier(.2,.8,.2,1) both',
        'reveal': 'fadeIn 650ms cubic-bezier(.2,.8,.2,1) both',
        'reveal-delay': 'fadeIn 650ms cubic-bezier(.2,.8,.2,1) 100ms both',
        'reveal-delay-2': 'fadeIn 650ms cubic-bezier(.2,.8,.2,1) 180ms both',
        'reveal-delay-3': 'fadeIn 650ms cubic-bezier(.2,.8,.2,1) 260ms both',
      },
    },
  },
  plugins: [],
}