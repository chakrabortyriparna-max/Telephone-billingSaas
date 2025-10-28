/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // Golden Coral Luxe
        'golden-coral-1': '#FFD7A8',
        'golden-coral-2': '#FFB07C',
        // Citrus Peach & Sand
        'citrus-peach-1': '#FFE29F',
        'citrus-peach-2': '#FFCDB2',
        // Rosé Gold & Cream
        'rose-gold-1': '#E9B7C6',
        'rose-gold-2': '#F8EAE3',
        // Minted Apricot
        'mint-apricot-1': '#FCE9D4',
        'mint-apricot-2': '#FFD6C2',
        // Champagne Beige & Ruby Blush
        'champagne-beige-1': '#EFE0D6',
        'champagne-beige-2': '#F7D7DD',
        'ruby-blush': '#B85A60',
      },
      backgroundImage: theme => ({
        'premium-gradient': `linear-gradient(120deg, #FFD7A8 0%, #FFB07C 20%, #FFE29F 40%, #F8EAE3 60%, #FFD6C2 80%, #B85A60 100%)`,
        'premium-soft': `linear-gradient(90deg, rgba(255,215,168,0.9), rgba(255,176,124,0.85))`,
      }),
      boxShadow: {
        'ambient-lg': '0 20px 50px rgba(184,90,96,0.08), 0 2px 10px rgba(0,0,0,0.04)',
        'glass-soft': '0 8px 30px rgba(184,90,96,0.06)'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}
