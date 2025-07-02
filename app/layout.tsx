'use client';

import localFont from "next/font/local";
import "./globals.css";
import { SessionProvider } from "next-auth/react";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
        <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" sizes="150x150" href="/SeekVens_logo.png" />
        <link rel="apple-touch-icon" href="/SeekVens_logo.png" />
        <title>Seekvens – AI Automation for Enterprise Workflows</title>

        {/* SEO Meta Tags */}
        <meta name="description" content="Seekvens is revolutionizing enterprise workflows with AI-powered automation, decision-making, and intelligent process handling." />
        <meta name="keywords" content="Seekvens, AI automation, enterprise AI, observability, telemetry pipeline, data orchestration, log management, SIEM, data streaming, machine data, business workflows, event processing, process automation, intelligent agents, infrastructure monitoring, real-time analytics, log routing, security analytics, operational intelligence, data transformation, alert management" />
        <meta name="author" content="Seekvens AI" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Seekvens – AI Automation for Enterprise Workflows" />
        <meta property="og:description" content="Transform your operations with Seekvens' intelligent AI agents that automate complex enterprise tasks." />
        <meta property="og:image" content="/SeekVens_logo.png" /> {/* Replace with actual image path */}
        <meta property="og:url" content="https://seekvens.ai" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Seekvens" />

        {/* Twitter Card Tags */}
        {/* <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Seekvens – AI Automation for Enterprise Workflows" />
        <meta name="twitter:description" content="Explore AI-powered enterprise automation with Seekvens." />
        <meta name="twitter:image" content="/seekvens-og.jpg" /> 
        <meta name="twitter:creator" content="@seekvensai" />  */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
         <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
