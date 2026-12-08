import type { Metadata, Viewport } from "next";
import { Cinzel, Cinzel_Decorative, Cormorant_Garamond, Parisienne, Nunito } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const script = Parisienne({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const sans = Nunito({ variable: "--font-sans", subsets: ["latin"] });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "700"] });
const cinzelDeco = Cinzel_Decorative({ variable: "--font-cinzel-deco", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Os Álbuns da Duda",
  description: "A estante de memórias da Duda",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = { themeColor: "#2b1845" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${serif.variable} ${script.variable} ${sans.variable} ${cinzel.variable} ${cinzelDeco.variable}`}>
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
