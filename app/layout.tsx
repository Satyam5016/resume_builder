import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://resumeboost-ai.vercel.app"),
  title: "ResumeBoost AI — Professional Resume Bullet Generator",
  description: "Turn simple work descriptions into polished, ATS-friendly resume bullet points in seconds. Free, private, and processed entirely in your browser.",
  keywords: ["resume bullet generator", "ATS resume", "resume builder", "free resume tool"],
  openGraph: {
    title: "ResumeBoost AI — Write stronger resume bullets",
    description: "Transform everyday responsibilities into professional, ATS-friendly achievements—free and private.",
    type: "website",
    siteName: "ResumeBoost AI"
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeBoost AI",
    description: "Turn simple work descriptions into professional resume bullet points."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
