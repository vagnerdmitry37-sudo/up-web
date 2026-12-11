import { SectionTitle } from "@/components/Typography";
import { ItemGroup } from "@/components/ui/item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PlanStep, ProductDeparture, StepTime } from "@/lib/api/models";
import type { Dictionary } from "@/lib/i18n/dictionary";
import {
  formatDateRange,
  formatDuration,
  formatList,
  formatTime,
  formatWeekday,
} from "@/lib/i18n/format";
import type { SiteLanguage } from "@/lib/i18n/languages";
import { getDictionary, getLanguage } from "@/lib/i18n/server";
import { translate } from "@/lib/translations";
import { TitledItem } from "./TitledItem";
import { planStepIcon } from "./planStepIcons";

const DAYS_IN_WEEK = 7;

type PlanStepsProps = {
  language: SiteLanguage;
  steps: PlanStep[];
  departure?: ProductDeparture;
};

type ProductPlanProps = {
  title: string;
  steps: PlanStep[];
  departures: ProductDeparture[];
};

const daysLabel = (language: SiteLanguage, dictionary: Dictionary, departure: ProductDeparture) => {
  if (departure.days.length === DAYS_IN_WEEK) return dictionary.product.everyDay;
  if (departure.days.length > 0) {
    return formatList(language, departure.days.map((day) => formatWeekday(language, day)));
  }
  return formatList(language, departure.dates.map((dates) => formatDateRange(language, dates)));
};

const stepTimeLabel = (language: SiteLanguage, { start, end }: StepTime) =>
  end && end !== start
    ? `${formatTime(language, start)}–${formatTime(language, end)}`
    : formatTime(language, start);

const stepBadge = (language: SiteLanguage, step: PlanStep, departure?: ProductDeparture) => {
  const stepTime = departure?.stepTimes[step.id];
  if (stepTime) return stepTimeLabel(language, stepTime);
  return step.durationMinutes ? formatDuration(language, step.durationMinutes) : undefined;
};

const PlanSteps = ({ language, steps, departure }: PlanStepsProps) => (
  <ItemGroup>
    {steps.map((step) => {
      const StepIcon = planStepIcon(step.icon);
      return (
        <TitledItem
          key={step.id}
          media={<StepIcon aria-hidden="true" />}
          mediaClassName="text-primary"
          title={translate(step.title, language) ?? ""}
          badge={stepBadge(language, step, departure)}
          description={translate(step.description, language)}
        />
      );
    })}
  </ItemGroup>
);

export const ProductPlan = async ({ title, steps, departures }: ProductPlanProps) => {
  const language = await getLanguage();
  const dictionary = await getDictionary();
  const shownSteps = steps.filter((step) => translate(step.title, language));
  if (shownSteps.length === 0) return null;

  const tabs = departures.map((departure, index) => ({
    value: String(index),
    departure,
    days: daysLabel(language, dictionary, departure),
  }));
  const hasSeveralStartTimes = (days: string) => tabs.filter((tab) => tab.days === days).length > 1;

  return (
    <section className="flex flex-col gap-3">
      <SectionTitle>{title}</SectionTitle>
      {tabs.length > 1 ? (
        <Tabs defaultValue={tabs[0].value}>
          <TabsList
            aria-label={dictionary.product.departure}
            className="max-w-full flex-wrap justify-start group-data-horizontal/tabs:h-auto"
          >
            {tabs.map(({ value, departure, days }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="h-auto min-h-11 px-3 whitespace-normal"
              >
                {hasSeveralStartTimes(days)
                  ? `${days} · ${formatTime(language, departure.startTime)}`
                  : days}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map(({ value, departure }) => (
            <TabsContent key={value} value={value}>
              <PlanSteps language={language} steps={shownSteps} departure={departure} />
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <PlanSteps language={language} steps={shownSteps} departure={departures[0]} />
      )}
    </section>
  );
};
