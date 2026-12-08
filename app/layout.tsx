import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Parisienne, Nunito } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const script = Parisienne({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const sans = Nunito({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Os Álbuns da Duda",
  description: "A estante de memórias da Duda",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = { themeColor: "#f6d3dd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <head>
        {/* pula a abertura ao voltar de um álbum (antes da primeira pintura) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("duda-intro-vista"))document.documentElement.dataset.skipIntro="1"}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
