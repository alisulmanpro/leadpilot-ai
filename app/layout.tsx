import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadPilot AI | Find the right leads",
  description: "A fictional B2B outreach SaaS concept. Research prospects, draft personalized outreach and review every message before it goes out.",
  applicationName: "LeadPilot AI",
  icons: { icon: "/leadpilot-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
