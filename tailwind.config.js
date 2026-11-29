export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { cream: '#FBF5E9', maroon: '#6B0F1A', gold: '#C9A14A' },
    fontFamily: { serif: ['"Playfair Display"', 'serif'], sans: ['Poppins', 'sans-serif'] },
    keyframes: { fade: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } } },
    animation: { fade: 'fade .8s ease both' }
  } },
  plugins: []
}
