import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: messages.en.metaTitle,
  description: messages.en.metaDescription,
  metadataBase: new URL("https://clearbison.com"),
  alternates: { canonical: "/" },
  icons: { icon: "/mark.png" },
  openGraph: {
    title: messages.en.metaTitle,
    description: messages.en.metaDescription,
    url: "https://clearbison.com",
    siteName: "ClearBison",
    type: "website",
  },
};

const localeBootScript = `
(function () {
  try {
    var key = "clearbison.lang";
    var stored = localStorage.getItem(key);
    var locale = stored === "en" || stored === "es"
      ? stored
      : ((navigator.language || "").toLowerCase().indexOf("es") === 0 ? "es" : "en");
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body>
        <LocaleProvider>
          <span id="top" />
          <SiteNav />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
