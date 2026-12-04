"use client";

import { MonitorIcon, MoonIcon, SunIcon, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textVariants } from "@/components/Typography";
import { useTheme } from "next-themes";
import { useIsClient } from "@/hooks/useIsClient";

type ThemeOption = {
  value: string;
  label: string;
  icon: LucideIcon;
};

const themeOptions: ThemeOption[] = [
  { value: "system", label: "System", icon: MonitorIcon },
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
];

export const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();
  const isSelected = (value: string) => isClient && theme === value;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className={textVariants({ variant: "muted", className: "mb-2" })}>Theme</legend>
      <div className="grid grid-cols-3 gap-2">
        {themeOptions.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            type="button"
            variant={isSelected(value) ? "secondary" : "outline"}
            aria-pressed={isSelected(value)}
            onClick={() => setTheme(value)}
            className="min-h-11"
          >
            <Icon aria-hidden />
            {label}
          </Button>
        ))}
      </div>
    </fieldset>
  );
};
