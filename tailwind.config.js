// tailwind.config.js (only if you need it)
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#ff4e94",
                accent: "#8dc63f",
            },
            fontFamily: {
                display: ['"Baloo 2"', "system-ui", "sans-serif"],
                body: ['"Quicksand"', "system-ui", "sans-serif"],
                cursive: ['"Satisfy"', "cursive"],
            },
            keyframes: {
                wiggle: {
                    "0%,100%": { transform: "translateY(0) rotate(0deg)" },
                    "50%": { transform: "translateY(-2px) rotate(-1deg)" },
                },
                shine: {
                    "0%": { transform: "translateX(-120%)" },
                    "100%": { transform: "translateX(120%)" },
                },
            },
            animation: {
                wiggle: "wiggle 1.6s ease-in-out infinite",
                shine: "shine 0.9s ease-in-out",
            },
        },
    },
    plugins: [],
};
