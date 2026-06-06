export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 80px rgba(99, 102, 241, 0.18)'
      },
      colors: {
        surface: '#0f172a',
        panel: '#111827'
      }
    }
  },
  plugins: []
};
