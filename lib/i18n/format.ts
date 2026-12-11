import type { DayOfWeek, DepartureDates } from "@/lib/api/models";
import type { PluralForms } from "./dictionaries/en";
import { locales, type SiteLanguage } from "./languages";

export const format = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  );

export const plural = (language: SiteLanguage, count: number, forms: PluralForms) => {
  const category = new Intl.PluralRules(language).select(count);
  const text =
    category === "one" || category === "few" || category === "many"
      ? (forms[category] ?? forms.other)
      : forms.other;
  return format(text, { count });
};

const MINUTES_PER_HOUR = 60;
const DAYS_FROM_MONDAY: Record<DayOfWeek, number> = {
  Monday: 0,
  Tuesday: 1,
  Wednesday: 2,
  Thursday: 3,
  Friday: 4,
  Saturday: 5,
  Sunday: 6,
};

const utcDate = (date: string) => new Date(`${date}T00:00:00Z`);

const dateFormat = (language: SiteLanguage) =>
  new Intl.DateTimeFormat(locales[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const unit = (language: SiteLanguage, value: number, name: "hour" | "minute") =>
  new Intl.NumberFormat(locales[language], { style: "unit", unit: name, unitDisplay: "short" }).format(value);

export const formatMoney = (language: SiteLanguage, amount: number, currencyCode: string) =>
  new Intl.NumberFormat(locales[language], { style: "currency", currency: currencyCode }).format(amount);

export const formatTime = (language: SiteLanguage, time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(locales[language], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(1970, 0, 1, hours, minutes)));
};

export const formatDateRange = (language: SiteLanguage, { from, to }: DepartureDates) =>
  from === to
    ? dateFormat(language).format(utcDate(from))
    : dateFormat(language).formatRange(utcDate(from), utcDate(to));

export const formatWeekday = (language: SiteLanguage, day: DayOfWeek) =>
  new Intl.DateTimeFormat(locales[language], { weekday: "short", timeZone: "UTC" }).format(
    new Date(Date.UTC(2024, 0, 1 + DAYS_FROM_MONDAY[day])),
  );

export const formatList = (language: SiteLanguage, items: string[]) =>
  new Intl.ListFormat(locales[language], { style: "short", type: "unit" }).format(items);

export const formatDuration = (language: SiteLanguage, minutes: number) => {
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const restMinutes = minutes % MINUTES_PER_HOUR;
  if (hours === 0) return unit(language, restMinutes, "minute");
  if (restMinutes === 0) return unit(language, hours, "hour");
  return `${unit(language, hours, "hour")} ${unit(language, restMinutes, "minute")}`;
};
