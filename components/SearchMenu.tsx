"use client";

import { SearchIcon } from "lucide-react";
import { useRef, type RefObject } from "react";
import { FooterMenu, useFooterMenu } from "@/components/FooterMenu";
import { SearchForm } from "@/components/SearchForm";

const SearchMenuForm = ({ inputRef }: { inputRef: RefObject<HTMLInputElement | null> }) => {
  const { closeMenu } = useFooterMenu();
  return <SearchForm inputRef={inputRef} onSubmit={closeMenu} />;
};

export const SearchMenu = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <FooterMenu
      icon={SearchIcon}
      openLabel="Search products"
      closeLabel="Close search"
      align="end"
      onOpen={() => inputRef.current?.focus()}
    >
      <SearchMenuForm inputRef={inputRef} />
    </FooterMenu>
  );
};
