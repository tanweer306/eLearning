import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduAI - AI-Powered Learning Platform",
  description:
  "Transform your learning with AI. Upload books, generate quizzes, get AI answers, and receive automated grading."
};

export default function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" data-oid="qz4shro">
      <body className="antialiased" data-oid="skr5.3d">
        {children}
        <Script
          type="module"
          strategy="afterInteractive"
          src="https://cdn.jsdelivr.net/gh/onlook-dev/onlook@main/apps/web/client/public/onlook-preload-script.js"
          data-oid="nulrwlp" />

      </body>
    </html>);

}