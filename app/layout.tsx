import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type React from "react";
import "./globals.css";
import { ClientToaster } from "@/components/client-toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geist = Geist({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-geist",
});

const mono = Geist_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-geist-mono",
});

export const metadata: Metadata = {
	title: {
		default: "Nozen",
		template: "%s | Nozen",
	},
	description:
		"Tu espacio personal para reflexionar, escribir y hacer seguimiento de tu bienestar emocional día a día.",
	keywords: [
		"diario",
		"journal",
		"bienestar",
		"emociones",
		"reflexión",
		"escritura",
		"mood tracker",
	],
	authors: [{ name: "Jonathan Huertas", url: "https://github.com/minn09" }],
	creator: "Jonathan Huertas",
	metadataBase: new URL("https://nozen-coral.vercel.app"),
	openGraph: {
		type: "website",
		locale: "es_PE",
		url: "https://nozen-coral.vercel.app",
		siteName: "Nozen",
		title: "Nozen - Tu espacio de reflexión",
		description:
			"Escribe, reflexiona y haz seguimiento de tu bienestar emocional cada día.",
		images: [
			{
				url: "/icon-light.svg",
				width: 1200,
				height: 630,
				alt: "Nozen",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Nozen",
		description: "Tu espacio personal para reflexionar y escribir día a día.",
		images: ["/icon-light.svg"],
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		icon: [
			{
				url: "/icon-light.svg",
				media: "(prefers-color-scheme: light)",
			},
			{
				url: "/icon-dark.svg",
				media: "(prefers-color-scheme: dark)",
			},
			{
				url: "/notepad-text.png",
				type: "image/svg+xml",
			},
		],
		apple: "/icon-dark.svg",
	},
	manifest: "/manifest.json",
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
	width: "device-width",
	initialScale: 1,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es" suppressHydrationWarning className={geist.variable}>
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin="anonymous"
				/>
			</head>
			<body className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground">
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					{children}
					<ClientToaster />
					<Analytics />
				</ThemeProvider>
			</body>
		</html>
	);
}
