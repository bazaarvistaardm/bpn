import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "BAZAARVISTAAR | Sample Template for MFDs",
 description: "A customizable mutual fund distributor website design demonstration.", featuring its Lucknow heritage, published wealth products and team.",
 robots: { index: false, follow: false, noarchive: true },
 referrer: "no-referrer"
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en-IN"><body>{children}</body></html>;
}
