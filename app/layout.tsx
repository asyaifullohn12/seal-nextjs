import type { Metadata } from "next";
import Script from "next/script";
import { Header, Footer } from "./navigation";
import "./globals.css";
import "./company.css";

export const metadata: Metadata = {
  title: {
    default: "SEAL | Program dan Magang Digital",
    template: "%s · SEAL",
  },
  description:
    "Social Economic Accelerator Lab (SEAL) di KEK Singhasari, Malang: program pelatihan teknologi, Magang Mandiri, dan Talent Pool.",
  icons: { icon: "/favicon.svg" },
};

const initialTheme = `
  try {
    const savedTheme = localStorage.getItem("seal-theme");
    const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme =
      savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme;
  } catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script id="seal-initial-theme" strategy="beforeInteractive">
          {initialTheme}
        </Script>
        <a className="skip-link" href="#konten">
          Langsung ke konten
        </a>
        <Header />
        <div id="konten" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
