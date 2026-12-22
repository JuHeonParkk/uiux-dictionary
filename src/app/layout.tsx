import { DocumentLoading } from "@/components/layout/document-loading";
import { description, siteOrigin, siteTitle } from "@/lib/site";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: siteTitle,
    template: "%s | UIlingo",
  },
  description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{const theme=localStorage.getItem("uilingo:theme");if(theme==="dark"||theme==="light")document.documentElement.dataset.theme=theme}catch{}` }} />
        <link rel="preload" href="/fonts/uilingo.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-dvh flex-col">
        <DocumentLoading />
        {children}
      </body>
    </html>
  );
}
