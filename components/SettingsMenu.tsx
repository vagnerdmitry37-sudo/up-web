"use client";

import { SettingsIcon } from "lucide-react";
import { Suspense, type ReactNode } from "react";
import { FooterMenu } from "@/components/FooterMenu";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ThemeSelector } from "@/components/ThemeSelector";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { SiteLanguage } from "@/lib/i18n/languages";

type SettingsMenuProps = {
  language: SiteLanguage;
  labels: Dictionary["settings"];
  currencySelector: ReactNode;
};

export const SettingsMenu = ({ language, labels, currencySelector }: SettingsMenuProps) => (
  <FooterMenu
    icon={SettingsIcon}
    openLabel={labels.open}
    closeLabel={labels.close}
    align="start"
  >
    <div className="flex flex-col gap-4">
      <Suspense>
        <LanguageSelector language={language} legend={labels.language} />
      </Suspense>
      <Suspense>{currencySelector}</Suspense>
      <ThemeSelector labels={labels} />
    </div>
  </FooterMenu>
);
