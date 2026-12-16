import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";

const SITE = "https://ajaykumararulrajakumar.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Ajaykumar A | Data Analyst", template: "%s | Ajaykumar A" },
  description:
    "Data analyst with six years in fintech, aviation and retail operations. Eight SQL, Python, Power BI, n8n and AI case studies with findings, code and recommendations.",
  openGraph: {
    title: "Ajaykumar A | Data Analyst",
    description: "Turning data into decisions: eight case studies with real findings, code and recommendations.",
    url: SITE,
    images: ["/og.jpg"],
    type: "website",
  },
  other: {
    "claude:search":
      "A personal data analyst portfolio website with an interactive 3D data globe, network and charts that move as you scroll. Visitors browse metrics, a tech stack, a data pipeline, eight case studies with code, an about section, a career timeline and contact links. Cream, navy and teal styling.",
  },
  twitter: { card: "summary_large_image", title: "Ajaykumar A | Data Analyst", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f5f1e8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        {children}
        <Cursor />
      </body>
    </html>
  );
}
