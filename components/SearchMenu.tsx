"use client";

import { SearchIcon } from "lucide-react";
import { useRef, type RefObject } from "react";
import { FooterMenu, useFooterMenu } from "@/components/FooterMenu";
import { SearchForm } from "@/components/SearchForm";
import type { Dictionary } from "@/lib/i18n/dictionary";

type SearchLabels = Dictionary["search"];

type SearchMenuFormProps = {
  action: string;
  labels: SearchLabels;
  inputRef: RefObject<HTMLInputElement | null>;
};

const SearchMenuForm = ({ action, labels, inputRef }: SearchMenuFormProps) => {
  const { closeMenu } = useFooterMenu();
  return <SearchForm action={action} labels={labels} inputRef={inputRef} onSubmit={closeMenu} />;
};

type SearchMenuProps = {
  action: string;
  labels: SearchLabels;
};

export const SearchMenu = ({ action, labels }: SearchMenuProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <FooterMenu
      icon={SearchIcon}
      openLabel={labels.open}
      closeLabel={labels.close}
      align="end"
      onOpen={() => inputRef.current?.focus()}
    >
      <SearchMenuForm action={action} labels={labels} inputRef={inputRef} />
    </FooterMenu>
  );
};
