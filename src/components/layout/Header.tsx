"use client";

import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScrollPosition";

interface HeaderProps {
  onOpenDrawer: (focusSearch?: boolean) => void;
}

export function Header({ onOpenDrawer }: HeaderProps) {
  const isScrolled = useScrollPosition(48);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-16 transition-colors duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm text-ink border-b border-border-light"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenDrawer(false)}
            aria-label="Open navigation menu"
            className="p-1.5 -ml-1.5 transition-opacity hover:opacity-70 cursor-pointer"
          >
            <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
        </div>

        <a
          href="#"
          className="text-[13px] font-medium tracking-[0.28em] uppercase select-none transition-opacity hover:opacity-80"
        >
          ATTICUS FINCH
        </a>

        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => onOpenDrawer(true)}
            aria-label="Search catalog"
            className="p-1 transition-opacity hover:opacity-70 cursor-pointer"
          >
            <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
          </button>
          <a
            href="#footer"
            aria-label="Account"
            className="hidden sm:inline-flex p-1 transition-opacity hover:opacity-70"
          >
            <User className="h-[17px] w-[17px]" strokeWidth={1.5} />
          </a>
          <a
            href="#footwear"
            aria-label="Shopping bag"
            className="p-1 -mr-1 transition-opacity hover:opacity-70"
          >
            <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </header>
  );
}
