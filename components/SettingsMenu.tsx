"use client";

import { SettingsIcon } from "lucide-react";
import { FooterMenu } from "@/components/FooterMenu";
import { ThemeSelector } from "@/components/ThemeSelector";

export const SettingsMenu = () => (
  <FooterMenu
    icon={SettingsIcon}
    openLabel="Open settings"
    closeLabel="Close settings"
    align="start"
  >
    <ThemeSelector />
  </FooterMenu>
);
