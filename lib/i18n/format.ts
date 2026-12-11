import type { PluralForms } from "./dictionaries/en";
import type { SiteLanguage } from "./languages";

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
