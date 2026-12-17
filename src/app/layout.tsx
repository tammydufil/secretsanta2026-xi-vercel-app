import "./globals.css";
import "./uirender.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Tolaram Secret Santa 2026 — Ho Ho Ho! Less guessing. More gifting.",
  "description": "Tolaram Secret Santa 2026 — Discover gift vibes, share wishlists, chat anonymously with your Santa, trade mystery clues, and unwrap at the Christmas Grand Reveal.",
  "icons": {
    "icon": [
      {
        "url": "https://secretsanta2026-xi.vercel.app/icons/icon-192.png",
        "type": "image/png",
        "sizes": "192x192"
      },
      {
        "url": "https://secretsanta2026-xi.vercel.app/icons/icon-512.png",
        "type": "image/png",
        "sizes": "512x512"
      }
    ],
    "apple": [
      {
        "url": "https://secretsanta2026-xi.vercel.app/icons/icon-192.png",
        "type": "image/png",
        "sizes": "192x192"
      }
    ]
  },
  "manifest": "https://secretsanta2026-xi.vercel.app/manifest.webmanifest"
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1,
  "themeColor": "#991B1B"
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <body className="min-h-screen block text-foreground [font-family:'Plus_Jakarta_Sans',_'Segoe_UI',_system-ui,_-apple-system,_BlinkMacSystemFont,_sans-serif,_system-ui,_-apple-system,_sans-serif] text-base font-normal not-italic leading-6 tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:'cv02',_'cv03',_'cv04',_'cv11'] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background" data-cid="n0">
        {children}
      </body>
    </html>
  );
}
