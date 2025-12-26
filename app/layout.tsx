import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScriptGen AI - AI-Powered Content Creator",
  description: "Generate engaging scripts for YouTube, TikTok, Instagram, and more with our AI-powered content creation platform. Create viral content in seconds.",
  keywords: ["AI content generator", "script writer", "social media", "content creator", "YouTube scripts", "TikTok scripts"],
  authors: [{ name: "ScriptGen AI" }],
  creator: "ScriptGen AI",
  publisher: "ScriptGen AI",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://scriptgen.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://scriptgen.ai",
    title: "ScriptGen AI - AI-Powered Content Creator",
    description: "Generate engaging scripts for YouTube, TikTok, Instagram, and more with our AI-powered content creation platform.",
    siteName: "ScriptGen AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ScriptGen AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ScriptGen AI - AI-Powered Content Creator",
    description: "Generate engaging scripts for YouTube, TikTok, Instagram, and more with our AI-powered content creation platform.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ScriptGen AI",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var theme = stored || 'system';
                  if (theme === 'dark' || (theme === 'system' && preferred === 'dark')) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
