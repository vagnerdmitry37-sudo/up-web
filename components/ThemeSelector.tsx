"use client";

import { MonitorIcon, MoonIcon, SunIcon, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textVariants } from "@/components/Typography";
import { useTheme } from "next-themes";
import { useIsClient } from "@/hooks/useIsClient";
import type { Dictionary } from "@/lib/i18n/dictionary";

type ThemeOption = {
  value: "system" | "light" | "dark";
  icon: LucideIcon;
};

const themeOptions: ThemeOption[] = [
  { value: "system", icon: MonitorIcon },
  { value: "light", icon: SunIcon },
  { value: "dark", icon: MoonIcon },
];

type ThemeSelectorProps = {
  labels: Dictionary["settings"];
};

export const ThemeSelector = ({ labels }: ThemeSelectorProps) => {
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();
  const isSelected = (value: string) => isClient && theme === value;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={textVariants({ variant: "muted", className: "mb-2" })}>{labels.theme}</legend>
      <div className="grid grid-cols-3 gap-2">
        {themeOptions.map(({ value, icon: Icon }) => (
          <Button
            key={value}
            type="button"
            variant={isSelected(value) ? "secondary" : "outline"}
            aria-pressed={isSelected(value)}
            onClick={() => setTheme(value)}
            className="min-h-11"
          >
            <Icon aria-hidden />
            {labels[value]}
          </Button>
        ))}
      </div>
    </fieldset>
  );
};
