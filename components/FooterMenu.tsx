"use client";

import { cva } from "class-variance-authority";
import { XIcon, type LucideIcon } from "lucide-react";
import {
  createContext,
  use,
  useId,
  useRef,
  useState,
  type ReactNode,
  type ToggleEvent,
} from "react";

const ICON_TRANSITION =
  "absolute size-5 transition duration-200 ease-out motion-reduce:transition-none";

const footerMenuPanelVariants = cva(
  "fixed inset-x-4 top-auto bottom-[calc(4.5rem+env(safe-area-inset-bottom))] m-0 w-auto rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg sm:w-96",
  {
    variants: {
      align: {
        start:
          "sm:right-auto sm:left-[calc(max(0px,(100vw-64rem)/2)+1.5rem)] lg:left-[calc(max(0px,(100vw-64rem)/2)+2rem)]",
        end: "sm:left-auto sm:right-[calc(max(0px,(100vw-64rem)/2)+1.5rem)] lg:right-[calc(max(0px,(100vw-64rem)/2)+2rem)]",
      },
    },
  },
);

type FooterMenuContextValue = {
  closeMenu: () => void;
};

const FooterMenuContext = createContext<FooterMenuContextValue>({ closeMenu: () => {} });

export const useFooterMenu = () => use(FooterMenuContext);

type FooterMenuProps = {
  icon: LucideIcon;
  openLabel: string;
  closeLabel: string;
  align: "start" | "end";
  onOpen?: () => void;
  children: ReactNode;
};

export const FooterMenu = ({
  icon: Icon,
  openLabel,
  closeLabel,
  align,
  onOpen,
  children,
}: FooterMenuProps) => {
  const menuId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const isOpening = event.newState === "open";
    setIsOpen(isOpening);
    if (isOpening) onOpen?.();
  };

  const closeMenu = () => menuRef.current?.hidePopover();

  return (
    <>
      <button
        type="button"
        popoverTarget={menuId}
        aria-expanded={isOpen}
        aria-label={isOpen ? closeLabel : openLabel}
        className="group relative flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Icon
          aria-hidden
          className={`${ICON_TRANSITION} group-aria-expanded:-rotate-90 group-aria-expanded:scale-50 group-aria-expanded:opacity-0`}
        />
        <XIcon
          aria-hidden
          className={`${ICON_TRANSITION} rotate-90 scale-50 opacity-0 group-aria-expanded:rotate-0 group-aria-expanded:scale-100 group-aria-expanded:opacity-100`}
        />
      </button>
      <div
        ref={menuRef}
        id={menuId}
        popover="auto"
        onToggle={handleMenuToggle}
        className={footerMenuPanelVariants({ align })}
      >
        <FooterMenuContext value={{ closeMenu }}>{children}</FooterMenuContext>
      </div>
    </>
  );
};
