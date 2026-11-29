import ClickSound from "@/components/ClickSound";
import CookieConsent from "@/components/CookieConsent";
import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, JetBrains_Mono, Nunito } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blurrdstudio.com"),
  title: {
    default:
      "BLURRD Studio | Brand, Website & Operating Systems for Service Businesses",
    template: "%s | BLURRD Studio",
  },
  description:
    "BLURRD builds brands, websites, and custom operating systems for service, construction, and logistics companies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ibmPlexMono.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} ${nunito.variable} w-mod-js w-mod-touch`}
    >
      <head>
        <link rel="icon" href="/images/favicon.png" />
        <link rel="apple-touch-icon" href="/images/webclip.png" />
      </head>
      <body>
        <ClickSound />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GDFV1NKNKZ"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            gtag('js', new Date());
            gtag('config', 'G-GDFV1NKNKZ');
          `}
        </Script>
        <CookieConsent>{children}</CookieConsent>
      </body>
    </html>
  );
}
