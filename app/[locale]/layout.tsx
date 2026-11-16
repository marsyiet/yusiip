import "../globals.css";
import type { Metadata } from "next";
import { Public_Sans, Literata, Special_Gothic_Condensed_One, Geist_Mono, Pirata_One  } from "next/font/google";
import { routing } from "@/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";

import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const inter = Public_Sans({
  subsets: ["latin"],
  variable: "--font-inter",
});

const merriweather = Literata({
  subsets: ["latin"],
  variable: "--font-merriweather",
});

const oswald = Special_Gothic_Condensed_One({
  weight: "400",
  variable: "--font-oswald",
});

const pirata = Pirata_One ({
  weight: "400",
  variable: "--font-pirata",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YUSIIP",
  description: "yusiip - Yaounde Urban Studies and Information Integration Platform",
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        inter.variable,
        merriweather.variable,
        oswald.variable,
        geistMono.variable,
        pirata.variable
      )}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}