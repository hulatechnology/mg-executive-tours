import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import WhatsAppFab from "@/components/WhatsAppFab";
import { businessSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Private Cape Town Tours | MG Executive Travel & Tours",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Private, small-group tours of Cape Town and the Western Cape with Frank Dube: Cape Point and the penguins, the Winelands, safaris, Hermanus whales and Langa. Hotel pickup.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_ZA",
    images: [{ url: "/images/site/table-mountain-sunset-bloubergstrand.webp", width: 1600, height: 1067 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={businessSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
