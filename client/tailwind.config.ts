import type { Config } from 'tailwindcss'
import daisyui from 'daisyui'

export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
            }
        },
    },
    plugins: [
        daisyui,
    ],
    daisyui: {
        themes: [
            "light",
            "dark",
            "retro",
            {
                cyberpunk: {
                    "primary": "#ff00ff",
                    "secondary": "#00ffff",
                    "accent": "#ffff00",
                    "neutral": "#111827",
                    "base-100": "#000000",
                    "base-200": "#151515",
                    "base-300": "#202020",
                    "info": "#0000ff",
                    "success": "#00ff00",
                    "warning": "#ff9900",
                    "error": "#ff0000",
                    //"--rounded-box": "0rem",
                    //"--rounded-btn": "0rem",
                    //"--rounded-badge": "0rem",
                    //"--tab-radius": "0rem",
                },
            },
        ],
    },
} satisfies Config