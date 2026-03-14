import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          bg: '#0B0F19',       // Fundo escuro profundo (base do app)
          panel: '#151C2C',    // Fundo dos cards neumórficos
          cyan: '#00F0FF',     // Ciano Glitch (Acentos e ícones)
          magenta: '#FF0055',  // Magenta Glitch (Botões de CTA e conversão)
        }
      },
      boxShadow: {
        // Neumorfismo Dark (Para cards e botões não clicados)
        'neo-dark': '8px 8px 16px #080b12, -8px -8px 16px #0e1320', 
        // Neumorfismo Pressionado (Para inputs e botões clicados)
        'neo-pressed': 'inset 5px 5px 10px #080b12, inset -5px -5px 10px #0e1320',
        // Glow Glassmórfico (Para o botão principal de "Gerar Roteiro")
        'glass-glow': '0 4px 30px rgba(0, 240, 255, 0.15)',
      },
      backgroundImage: {
        // Fundo semitransparente para os cards de Glassmorfismo
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      }
    },
  },
  plugins: [],
};

export default config;