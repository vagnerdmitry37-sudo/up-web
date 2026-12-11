import { PageContainer } from "@/components/PageContainer";
import { SearchMenu } from "@/components/SearchMenu";
import { SettingsMenu } from "@/components/SettingsMenu";
import { localizedPath } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";

export const SiteFooter = async () => {
  const language = await getLanguage();
  const dictionary = await getDictionary();

  return (
    <footer className="shrink-0 border-t bg-background pb-[env(safe-area-inset-bottom)]">
      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <SettingsMenu language={language} labels={dictionary.settings} />
        <SearchMenu action={localizedPath(language)} labels={dictionary.search} />
      </PageContainer>
    </footer>
  );
};
