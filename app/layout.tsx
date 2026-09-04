import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Help Nearby — Small moments. Useful help.",
  description: "A human-reviewed Singapore pilot matching residents' everyday needs with volunteers who have 10, 20, 30, or 60 minutes to help.",
  metadataBase: new URL("https://helpnearby-sg.github.io"),
  openGraph: { title: "Help Nearby — Small moments. Useful help.", description: "See how a resident request becomes a safe, human-reviewed volunteer match.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Help Nearby — Small moments. Useful help.", description: "See how a resident request becomes a safe, human-reviewed volunteer match.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
