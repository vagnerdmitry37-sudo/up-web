import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { PageContainer } from "@/components/PageContainer";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeProvider } from "@/components/theme-provider";
import { languageAlternates, siteLanguages } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext", "cyrillic"],
  preload: false,
});

export const generateStaticParams = () => siteLanguages.map((lang) => ({ lang }));

export const generateMetadata = async (): Promise<Metadata> => {
  const dictionary = await getDictionary();
  return {
    title: { default: "UPWeb", template: "%s | UPWeb" },
    description: dictionary.site.description,
    alternates: { languages: languageAlternates() },
  };
};

const RootLayout = async ({ children }: LayoutProps<"/[lang]">) => {
  const language = await getLanguage();

  return (
    <html
      lang={language}
      className={`${geistSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
            <PageContainer className="flex flex-1 flex-col py-4 sm:py-6 lg:py-8">
              {children}
            </PageContainer>
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
