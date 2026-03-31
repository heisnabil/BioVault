import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "BioVault — No Seed Phrases. Just You.",
  description:
    "BioVault is the next generation biometric-powered Web3 wallet. No seed phrases, no passwords — your identity is your wallet. Secure, instant, and privacy-first.",
  keywords: [
    "BioVault",
    "Web3 wallet",
    "biometric wallet",
    "seedless wallet",
    "crypto",
    "blockchain",
    "decentralized identity",
  ],
  openGraph: {
    title: "BioVault — No Seed Phrases. Just You.",
    description:
      "Your identity is your wallet. Biometric-powered, seedless, privacy-first Web3 wallet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
