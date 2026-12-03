import { RichText } from "@/components/RichText";
import { isEmptyHtml } from "@/lib/rich-text";

type ProductTextSectionProps = {
  title: string;
  html: string | undefined;
};

export const ProductTextSection = ({ title, html }: ProductTextSectionProps) => {
  if (isEmptyHtml(html)) return null;

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <RichText html={html} />
    </section>
  );
};
