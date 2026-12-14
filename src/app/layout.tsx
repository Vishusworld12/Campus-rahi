import type { Metadata } from "next";
import { Lato, Fredoka } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreProvider } from "@/lib/store";
import { WaProvider } from "@/components/WaContext";
import { SITE } from "@/lib/site";
import { coverage } from "@/data/colleges";

const lato = Lato({ subsets: ["latin"], weight: ["300", "400", "700", "900"], variable: "--font-lato" });
const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-fredoka" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    url: SITE.domain,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: { card: "summary" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Computed on the server so the header never ships the full dataset
  // to the browser and the counts can never drift from the data.
  const districtCounts = Object.fromEntries(
    coverage().filter((d) => d.colleges.length > 0).map((d) => [d.slug, d.colleges.length])
  );

  return (
    <html lang="en" className={`${lato.variable} ${fredoka.variable}`}>
      <body>
        <StoreProvider>
          <WaProvider>
            <Header districtCounts={districtCounts} />
            <main>{children}</main>
            <Footer />
          </WaProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
