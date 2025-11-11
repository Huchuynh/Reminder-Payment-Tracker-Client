import type { Config } from "tailwindcss";
import { DEFAULT_CIPHERS } from "tls";

const config: Config = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	safelist: [
		'bg-green-100', 'text-green-800',
		'bg-red-700', 'text-white',
		'bg-light-100', 'text-light-800',
		'bg-yellow-100', 'text-yellow-800',
		'bg-blue-700', 'text-white',
		'bg-gray-100', 'text-gray-800',
	],
	theme: {
		extend: {
			colors: {
				brand: {
					'100': '#EA6365',
					DEFAULT: '#FA7275'
				},
				red: {
					DEFAULT: '#FF7474',
					400: "#F46F70",
					500: "#E27233",
					800: "#EF3A4B",
				},
				error: '#b80000',
				green: {
					DEFAULT: "#3DD9B3",
					100: "#ECFDF3",
					400: "#4C7B62",
					500: "#2CC171",
					800: "#027A48",
				},
				blue: {
					DEFAULT: '#56B8FF',
					100: "#0089F1",
				},
				pink: '#EEA8FD',
				orange: '#F9AB72',
				light: {
					'100': '#333F4E',
					'200': '#A3B2C7',
					'300': '#F2F5F9',
					'400': '#F2F4F8',
					500: "#8D8D8D",
					600: "#F9FAFB",
					700: "#E2E8F0",
					800: "#F8FAFC",
				},
				dark: {
					'100': '#04050C',
					'200': '#131524',
					300: "#232839",
					400: "#1E293B",
					500: "#0F172A",
					600: "#333C5C",
					700: "#464F6F",
					800: "#1E2230",
				},
				gray: {
					100: "#CBD5E1",
				},
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					admin: "#25388C",
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))',
				}
			},
			fontFamily: {
				poppins: [
					'var(--font-poppins)'
				]
			},
			boxShadow: {
				'drop-1': '0px 10px 30px 0px rgba(66, 71, 97, 0.1)',
				'drop-2': '0 8px 30px 0 rgba(65, 89, 214, 0.3)',
				'drop-3': '0 8px 30px 0 rgba(65, 89, 214, 0.1)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'caret-blink': {
					'0%,70%,100%': {
						opacity: '1'
					},
					'20%,50%': {
						opacity: '0'
					}
				}
			},
			animation: {
				'caret-blink': 'caret-blink 1.25s ease-out infinite'
			},
			screens: {
				'xs': '480px',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
};
export default config;
