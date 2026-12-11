import { NextResponse, type NextRequest } from "next/server";
import {
  defaultSiteLanguage,
  isSiteLanguage,
  LANGUAGE_COOKIE,
  localizedPath,
  type SiteLanguage,
} from "@/lib/i18n/languages";

const acceptedLanguages = (header: string) =>
  header
    .split(",")
    .map((part) => {
      const [tag, quality] = part.trim().split(";q=");
      return { language: tag.split("-")[0].toLowerCase(), quality: quality ? Number(quality) : 1 };
    })
    .sort((a, b) => b.quality - a.quality)
    .map(({ language }) => language);

const preferredLanguage = (request: NextRequest): SiteLanguage => {
  const chosen = request.cookies.get(LANGUAGE_COOKIE)?.value;
  if (isSiteLanguage(chosen)) return chosen;
  const accepted = acceptedLanguages(request.headers.get("accept-language") ?? "");
  return accepted.find(isSiteLanguage) ?? defaultSiteLanguage;
};

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const [, first] = pathname.split("/");
  if (isSiteLanguage(first)) return;

  request.nextUrl.pathname = localizedPath(preferredLanguage(request), pathname);
  return NextResponse.redirect(request.nextUrl);
};

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
