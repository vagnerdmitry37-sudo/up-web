import { RichText } from "@/components/RichText";
import { isEmptyHtml } from "@/lib/rich-text";
import { SectionTitle } from "@/components/Typography";

type ProductTextSectionProps = {
  title: string;
  html: string | undefined;
};

export const ProductTextSection = ({ title, html }: ProductTextSectionProps) => {
  if (isEmptyHtml(html)) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <RichText html={html} />
    </section>
  );
};
