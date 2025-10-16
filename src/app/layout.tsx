import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'LinkedIn Post Formatter - Rich Text Editor with Smart Copy',
  description: 'Free online rich text editor for creating professional LinkedIn posts. Create formatted text that preserves bold, italic, underline when pasted into LinkedIn. No registration required.',
  keywords: 'LinkedIn post formatter, rich text editor, LinkedIn formatting, copy text formatting, bold text generator, italic text, online text editor, professional posts, LinkedIn content',
  authors: [{ name: 'LinkedIn Post Formatter' }],
  creator: 'LinkedIn Post Formatter',
  publisher: 'LinkedIn Post Formatter',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://linkedinpostformatter.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'LinkedIn Post Formatter - Rich Text Editor with Smart Copy',
    description: 'Free online rich text editor for creating professional LinkedIn posts. Create formatted text that preserves formatting in LinkedIn.',
    url: 'https://linkedinpostformatter.app',
    siteName: 'LinkedIn Post Formatter',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'LinkedIn Post Formatter Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkedIn Post Formatter - Rich Text Editor with Smart Copy',
    description: 'Free online rich text editor for creating professional LinkedIn posts with advanced formatting.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "LinkedIn Post Formatter",
              "description": "Free online rich text editor specifically designed for creating professional LinkedIn posts with advanced copy functionality that preserves formatting.",
              "url": "https://linkedinpostformatter.app",
              "applicationCategory": "UtilityApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "featureList": [
                "Rich text editing with bold, italic, underline, strikethrough",
                "Smart copy functionality for LinkedIn formatting",
                "Professional LinkedIn post formatting",
                "No registration required",
                "Dark and light theme support",
                "Auto-save to localStorage"
              ],
              "screenshot": "/logo.png",
              "author": {
                "@type": "Organization",
                "name": "LinkedIn Post Formatter"
              }
            })
          }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider storageKey="tempnote-theme">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
