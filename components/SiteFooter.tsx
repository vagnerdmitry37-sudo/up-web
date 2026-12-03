import { PageContainer } from "@/components/PageContainer";
import { SearchMenu } from "@/components/SearchMenu";
import { textVariants } from "@/components/Typography";

export const SiteFooter = () => {
  return (
    <footer className="shrink-0 border-t bg-background pb-[env(safe-area-inset-bottom)]">
      <PageContainer className={textVariants({ variant: "muted", className: "flex h-16 items-center justify-between gap-4" })}>
        UPWeb
        <SearchMenu />
      </PageContainer>
    </footer>
  );
};
