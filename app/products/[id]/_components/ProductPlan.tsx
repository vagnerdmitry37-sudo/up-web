import { SectionTitle } from "@/components/Typography";
import { ItemGroup } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PlanStep, ProductDeparture } from "@/lib/api/models";
import { translate } from "@/lib/translations";
import { TitledItem } from "./TitledItem";
import { planStepIcon } from "./planStepIcons";

type PlanStepsProps = {
  steps: PlanStep[];
  departure?: ProductDeparture;
};

type ProductPlanProps = {
  title: string;
  steps: PlanStep[];
  departures: ProductDeparture[];
};

const hasSeveralStartTimes = (departures: ProductDeparture[], days: string) =>
  departures.filter((departure) => departure.days === days).length > 1;

const PlanSteps = ({ steps, departure }: PlanStepsProps) => (
  <ItemGroup>
    {steps.map((step) => {
      const StepIcon = planStepIcon(step.icon);
      return (
        <TitledItem
          key={step.id}
          media={<StepIcon aria-hidden="true" />}
          mediaClassName="text-primary"
          title={translate(step.title) ?? ""}
          badge={departure?.stepTimes[step.id] ?? step.duration ?? undefined}
          description={translate(step.description)}
        />
      );
    })}
  </ItemGroup>
);

export const ProductPlan = ({ title, steps, departures }: ProductPlanProps) => {
  const shownSteps = steps.filter((step) => translate(step.title));
  if (shownSteps.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      {departures.length > 1 ? (
        <Tabs defaultValue={departures[0].startTime}>
          <TabsList
            aria-label="Departure"
            className="max-w-full flex-wrap justify-start group-data-horizontal/tabs:h-auto"
          >
            {departures.map(({ startTime, days }) => (
              <TabsTrigger
                key={startTime}
                value={startTime}
                className="h-auto min-h-11 px-3 whitespace-normal"
              >
                {hasSeveralStartTimes(departures, days) ? `${days} · ${startTime}` : days}
              </TabsTrigger>
            ))}
          </TabsList>
          {departures.map((departure) => (
            <TabsContent key={departure.startTime} value={departure.startTime}>
              <PlanSteps steps={shownSteps} departure={departure} />
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <PlanSteps steps={shownSteps} departure={departures[0]} />
      )}
    </section>
  );
};
