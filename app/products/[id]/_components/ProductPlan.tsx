import { SectionTitle } from "@/components/Typography";
import { ItemGroup } from "@/components/ui/item";
import type { ProductPlanStep } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { TitledItem } from "./TitledItem";
import { planStepIcon } from "./planStepIcons";

type ProductPlanProps = {
  title: string;
  steps: ProductPlanStep[];
};

export const ProductPlan = ({ title, steps }: ProductPlanProps) => {
  const shownSteps = steps.flatMap((step) => {
    const stepTitle = translate(step.title);
    return stepTitle ? [{ ...step, stepTitle }] : [];
  });
  if (shownSteps.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      <ItemGroup>
        {shownSteps.map((step) => {
          const StepIcon = planStepIcon(step.icon);
          return (
            <TitledItem
              key={step.id}
              media={<StepIcon aria-hidden="true" />}
              mediaClassName="text-primary"
              title={step.stepTitle}
              badge={step.time ?? undefined}
              description={translate(step.description)}
            />
          );
        })}
      </ItemGroup>
    </section>
  );
};
