import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { dictionaries } from "./dictionary";
import { isSiteLanguage, type SiteLanguage } from "./languages";

export const getLanguage = async (): Promise<SiteLanguage> => {
  const language = await lang();
  if (!isSiteLanguage(language)) notFound();
  return language;
};

export const getDictionary = async () => dictionaries[await getLanguage()];
