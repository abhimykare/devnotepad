import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevNotepad - Free Online Notepad & Drawing Canvas | Text Editor & Sketch Tool",
  description: "DevNotepad is a powerful, free online notepad and drawing canvas. Create text notes, edit JSON, and draw with our intuitive canvas tools. Perfect for developers, designers, and note-takers. No signup required.",
  keywords: [
    "online notepad",
    "free notepad",
    "text editor",
    "drawing canvas",
    "sketch tool",
    "JSON editor",
    "note taking app",
    "online drawing tool",
    "web notepad",
    "developer notepad",
    "canvas drawing",
    "free text editor",
    "online notes",
    "digital notepad",
    "web-based notepad",
    "collaborative notepad",
    "markdown editor",
    "code editor",
    "whiteboard online",
    "sketch pad online"
  ],
  authors: [{ name: "DevNotepad Team" }],
  creator: "DevNotepad",
  publisher: "DevNotepad",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://devnotepad.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DevNotepad - Free Online Notepad & Drawing Canvas",
    description: "Create text notes, edit JSON, and draw with our intuitive canvas tools. Perfect for developers and designers. No signup required.",
    url: "https://devnotepad.vercel.app",
    siteName: "DevNotepad",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "DevNotepad Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevNotepad - Free Online Notepad & Drawing Canvas",
    description: "Create text notes, edit JSON, and draw with our intuitive canvas tools. Perfect for developers and designers.",
    images: ["/logo.png"],
    creator: "@devnotepad",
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
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
  category: "productivity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="DevNotepad" />
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: 'Inter, system-ui, -apple-system, sans-serif', WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' }}>
        {children}
      </body>
    </html>
  );
}
