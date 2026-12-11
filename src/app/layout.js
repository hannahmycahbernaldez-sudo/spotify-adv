import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HomePlayerProvider } from "./components/HomePlayer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spotify Clone",
  description: "A Spotify-inspired music browsing experience.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-base leading-normal">
        <HomePlayerProvider>{children}</HomePlayerProvider>
      </body>
    </html>
  );
}
