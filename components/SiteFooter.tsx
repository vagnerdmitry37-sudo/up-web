import { PageContainer } from "@/components/PageContainer";
import { SearchMenu } from "@/components/SearchMenu";
import { CurrencySelector } from "@/components/CurrencySelector";
import { SettingsMenu } from "@/components/SettingsMenu";
import { getCurrencies, getCurrency } from "@/lib/currencies";
import { localizedPath, type SiteLanguage } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";

const CurrencyChoice = async ({ language, legend }: { language: SiteLanguage; legend: string }) => {
  const currency = await getCurrency(language);
  const currencies = await getCurrencies();
  if (currencies.length < 2) return null;
  return (
    <CurrencySelector
      currencies={currencies.map(({ code }) => code)}
      currency={currency}
      legend={legend}
    />
  );
};

export const SiteFooter = async () => {
  const language = await getLanguage();
  const dictionary = await getDictionary();

  return (
    <footer className="shrink-0 border-t bg-background pb-[env(safe-area-inset-bottom)]">
      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <SettingsMenu
          language={language}
          labels={dictionary.settings}
          currencySelector={<CurrencyChoice language={language} legend={dictionary.settings.currency} />}
        />
        <SearchMenu action={localizedPath(language)} labels={dictionary.search} />
      </PageContainer>
    </footer>
  );
};
