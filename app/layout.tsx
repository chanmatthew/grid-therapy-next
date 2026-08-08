import type { Metadata } from "next";
import localFont from 'next/font/local';
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { asset } from "./basePath";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// Configure the local variable font
const robotoVariable = localFont({
  src: '../public/fonts/Roboto-VariableFont_wdth,wght.ttf', 
  variable: '--font-roboto', // Defines a CSS variable name
  weight: '100 900',          // Specifies the range for variable weights
  display: 'swap',            // Prevents layout shifts during load
});

// Every size in public/favicons, declared so each device can pick the one it
// wants: browser tabs and bookmarks take the small icons, Android home screens
// the 192/512 pair, and iOS the 180 apple-touch-icon.
//
// The paths go through asset() because Next emits these hrefs verbatim — it
// does not apply basePath to metadata URLs, so they would 404 in production.
const ICON_SIZES = [16, 32, 48, 96, 192, 512];

export const metadata: Metadata = {
  title: "Grid Therapy",
  description: "Assess your motor and scanning abilities",
  icons: {
    icon: ICON_SIZES.map(size => ({
      url: asset(`/favicons/favicon${size}.png`),
      sizes: `${size}x${size}`,
      type: "image/png"
    })),
    apple: {
      url: asset("/favicons/favicon180.png"),
      sizes: "180x180",
      type: "image/png"
    }
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
    <html lang="en" className={robotoVariable.variable}>
      <body>{children}</body>
    </html>
  );
}
