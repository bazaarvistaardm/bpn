import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "BPN Fincap | A Legacy of Trust | BAZAARVISTAAR Design Concept",
 description: "A tailored BAZAARVISTAAR website concept for BPN Fincap, featuring its Lucknow heritage, published wealth products and team.",
 robots: { index: false, follow: false, noarchive: true },
 referrer: "no-referrer"
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en-IN"><body>{children}</body></html>;
}
