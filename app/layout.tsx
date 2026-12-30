import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "BPN Fincap | Wealth & Alternatives | Design concept",
 description: "Independent BAZAARVISTAAR demonstration of BPN Fincap's investment distribution website.",
 robots: { index: false, follow: false, noarchive: true },
 referrer: "no-referrer"
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en-IN"><body>{children}</body></html>;
}
