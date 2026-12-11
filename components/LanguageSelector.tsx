"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { textVariants } from "@/components/Typography";
import {
  LANGUAGE_COOKIE,
  languageNames,
  localizedPath,
  pathWithoutLanguage,
  siteLanguages,
  type SiteLanguage,
} from "@/lib/i18n/languages";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

const rememberLanguage = (language: SiteLanguage) => {
  document.cookie = `${LANGUAGE_COOKIE}=${language}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
};

type LanguageSelectorProps = {
  language: SiteLanguage;
  legend: string;
};

export const LanguageSelector = ({ language, legend }: LanguageSelectorProps) => {
  const path = pathWithoutLanguage(usePathname());

  return (
    <nav aria-label={legend} className="flex flex-col gap-2">
      <p className={textVariants({ variant: "muted", className: "mb-2" })}>{legend}</p>
      <div className="grid grid-cols-3 gap-2">
        {siteLanguages.map((option) => (
          <Button
            key={option}
            variant={option === language ? "secondary" : "outline"}
            className="min-h-11"
            nativeButton={false}
            render={
              <a
                href={localizedPath(option, path)}
                hrefLang={option}
                lang={option}
                aria-current={option === language ? "page" : undefined}
                onClick={() => rememberLanguage(option)}
              />
            }
          >
            {languageNames[option]}
          </Button>
        ))}
      </div>
    </nav>
  );
};
