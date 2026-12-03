import { toTitledPoints } from "@/lib/rich-text";
import { ProductTextSection } from "./ProductTextSection";
import { StepList } from "./StepList";

type ProductPlanProps = {
  title: string;
  html: string | undefined;
};

export const ProductPlan = ({ title, html }: ProductPlanProps) => {
  const points = toTitledPoints(html);
  const isWrittenAsSteps = points.some((point) => point.description);

  if (!isWrittenAsSteps) return <ProductTextSection title={title} html={html} />;

  return <StepList title={title} points={points} />;
};
