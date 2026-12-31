import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qbit Digitals | Web Design, Branding & Digital Marketing",
  description:
    "A Sri Lankan creative studio designing websites, building brands and running digital campaigns. Explore Qbit Digitals and plan a project.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Qbit Digitals — Engineering Brand Growth.",
    description:
      "Web design, brand identity and digital marketing from Sri Lanka.",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#060711" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
