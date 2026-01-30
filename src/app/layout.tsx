import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const acidGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/AcidGrotesk-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/AcidGrotesk-Medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-acid-grotesk",
  preload: true,
  display: "swap",
});

const allianceNo2 = localFont({
  src: [
    {
      path: "../../public/fonts/Alliance No.2 Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Alliance No.2 Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Alliance No.2 Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Alliance No.2 SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Alliance No.2 Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-alliance-no2",
  preload: true,
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bashful - AI Dating Agent",
  description: "Let your AI find your match while you focus on being you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${acidGrotesk.variable} ${allianceNo2.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
