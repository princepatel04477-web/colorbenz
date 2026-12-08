import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { site } from "@/content/site";
import { copy } from "@/content/copy";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { QuoteDrawer } from "@/components/quote/QuoteDrawer";
import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";
import { ContactRail } from "@/components/chrome/ContactRail";
import { PageCurtain } from "@/components/chrome/PageCurtain";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, organizationSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://colorbenz.com"),
  title: {
    default: copy.metadata.defaultTitle,
    template: "%s | ColorBenz Surat",
  },
  description: copy.metadata.defaultDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: copy.metadata.defaultOgTitle,
    description: site.tagline,
    url: "https://colorbenz.com",
  },
  twitter: {
    card: "summary_large_image",
    title: copy.metadata.defaultOgTitle,
    description: site.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F1F17",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main-content">{copy.navigation.skip}</a>
        <JsonLd data={organizationSchema} />
        <JsonLd data={localBusinessSchema} />
        <MotionProvider>
          <SmoothScroll>
            <QuoteProvider>
              <PageCurtain />
              <Header />
              <main id="main-content">{children}</main>
              <Footer />
              <ContactRail />
              <QuoteDrawer />
            </QuoteProvider>
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
