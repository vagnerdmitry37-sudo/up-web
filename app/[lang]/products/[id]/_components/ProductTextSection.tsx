import { RichText } from "@/components/RichText";
import { isEmptyHtml } from "@/lib/rich-text";
import { SectionTitle } from "@/components/Typography";

const itemListTextClassName =
  "prose-sm prose-p:leading-normal prose-li:leading-normal prose-p:text-muted-foreground prose-li:text-muted-foreground prose-h3:text-sm prose-h3:font-medium prose-h3:leading-snug prose-h3:text-foreground prose-h3:mb-1 prose-strong:text-foreground";

type ProductTextSectionProps = {
  title: string;
  html: string | undefined;
};

export const ProductTextSection = ({ title, html }: ProductTextSectionProps) => {
  if (isEmptyHtml(html)) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <RichText html={html} className={itemListTextClassName} />
    </section>
  );
};
