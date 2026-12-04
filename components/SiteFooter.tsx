import { PageContainer } from "@/components/PageContainer";
import { SearchMenu } from "@/components/SearchMenu";
import { SettingsMenu } from "@/components/SettingsMenu";

export const SiteFooter = () => {
  return (
    <footer className="shrink-0 border-t bg-background pb-[env(safe-area-inset-bottom)]">
      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <SettingsMenu />
        <SearchMenu />
      </PageContainer>
    </footer>
  );
};
