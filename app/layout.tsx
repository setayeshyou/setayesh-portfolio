import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/vazirmatn";
import "./style.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Setayesh | Computer Science Portfolio",
  description: "Meet Setayesh, a final-year Computer Science student exploring software, data, AI and automation.",
  openGraph: {
    title: "Setayesh | Computer Science Portfolio",
    description: "Selected work in software, data, AI and automation.",
    images: siteUrl ? ["/media/hero-programmer.png"] : undefined,
    type: "website",
  },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" suppressHydrationWarning><body>{children}</body></html>;
}