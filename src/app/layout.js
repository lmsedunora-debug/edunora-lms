import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Forsa LMS",
  description: "Forsa is an online platform that helps student view online courses and lessons . also teachers to manage their lessons easily",
};

export default function RootLayout({ children }) {
  return (
    <>
    <head>
      <link rel="icon" href="/favicon.ico" sizes="any" />

    </head>
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
    </>
  );
}