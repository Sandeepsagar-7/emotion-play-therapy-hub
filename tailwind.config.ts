
/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
	],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        'dyslexic': ['OpenDyslexic', 'sans-serif'],
        'lexend': ['Lexend', 'sans-serif'],
        'bubblegum': ['Lexend', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Therapy theme colors
        therapy: {
          'vibrant-purple': 'var(--therapy-vibrant-purple)',
          'vibrant-blue': 'var(--therapy-vibrant-blue)',
          'vibrant-green': 'var(--therapy-vibrant-green)',
          'vibrant-yellow': 'var(--therapy-vibrant-yellow)',
          'vibrant-orange': 'var(--therapy-vibrant-orange)',
          'vibrant-red': 'var(--therapy-vibrant-red)',
          'yellow': 'var(--therapy-yellow)',
          'orange': 'var(--therapy-orange)',
          'green': 'var(--therapy-green)',
          'pink': 'var(--therapy-pink)',
          'purple': 'var(--therapy-purple)',
          'peach': 'var(--therapy-peach)',
          'gray': 'var(--therapy-gray)',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)"
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        "fade-out": {
          "0%": {
            opacity: "1",
            transform: "translateY(0)"
          },
          "100%": {
            opacity: "0",
            transform: "translateY(10px)"
          }
        },
        "scale-in": {
          "0%": {
            transform: "scale(0.95)",
            opacity: "0"
          },
          "100%": {
            transform: "scale(1)",
            opacity: "1"
          }
        },
        "scale-out": {
          from: { transform: "scale(1)", opacity: "1" },
          to: { transform: "scale(0.95)", opacity: "0" }
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" }
        },
        "slide-out-right": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(100%)" }
        },
        "bounce": {
          "0%, 100%": {
            transform: "translateY(0)"
          },
          "50%": {
            transform: "translateY(-5px)"
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "fade-out": "fade-out 0.3s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
        "scale-out": "scale-out 0.2s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-out-right": "slide-out-right 0.3s ease-out",
        "bounce": "bounce 1s infinite ease-in-out",
        "enter": "fade-in 0.3s ease-out, scale-in 0.2s ease-out",
        "exit": "fade-out 0.3s ease-out, scale-out 0.2s ease-out"
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    plugin(function({ addUtilities }) {
      const newUtilities = {
        // Animation utilities
        ".backface-hidden": {
          "backface-visibility": "hidden"
        },
        ".transform-style-preserve-3d": {
          "transform-style": "preserve-3d"
        },
        ".rotate-y-180": {
          transform: "rotateY(180deg)"
        },
        ".perspective-500": {
          perspective: "500px"
        },
        ".origin-bottom-left": {
          "transform-origin": "bottom left"
        },
        ".origin-bottom-right": {
          "transform-origin": "bottom right"
        },
        // Accessibility improvements
        ".high-contrast": {
          "color-contrast": "high"
        },
        ".text-spacing-improved": {
          "letter-spacing": "0.05em",
          "word-spacing": "0.1em",
          "line-height": "1.5"
        }
      };
      addUtilities(newUtilities);
    }),
  ],
}
