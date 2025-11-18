// tailwind.config.js

/** @type {import('tailwindcss').Config} */
const config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0F4C5C',   // Azul petróleo
                secondary: '#6B1A3D', // Guindo
                bg: '#F4F6F8',       // Gris claro
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            dropShadow: {
                'lg': '0 4px 6px rgba(0,0,0,0.1)',
            },
        },
    },
    plugins: [],
};

// La magia está aquí: cambia 'export default' por 'module.exports'
module.exports = config;