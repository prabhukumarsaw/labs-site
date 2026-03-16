import { Inter, Cormorant_Garamond } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Metadata } from "next"

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://novasoft.example.com"),
  title: {
    default: "NovaSoft - Software Solutions",
    template: "%s | NovaSoft",
  },
  description: "Advanced software company specializing in digital transformations and state-of-the-art software products.",
  openGraph: {
    title: "NovaSoft - Premium Software Products",
    description: "Discover our premium software products and elevate your digital experience.",
    url: "https://novasoft.example.com",
    siteName: "NovaSoft",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "NovaSoft - Software Company",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaSoft - Premium Software Products",
    description: "Discover our premium software products and elevate your digital experience.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("antialiased", fontSerif.variable, fontSans.variable)}>
      <body className="font-sans min-h-screen bg-background text-foreground flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="flex-1 pt-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
