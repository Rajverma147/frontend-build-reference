"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { drawerNavLinks } from "@/data/navigation";

interface NavDrawerProps {
  isOpen: boolean;
  focusSearch: boolean;
  onClose: () => void;
}

export function NavDrawer({ isOpen, focusSearch, onClose }: NavDrawerProps) {
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    if (focusSearch) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 150);
      return () => {
        clearTimeout(timer);
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
      };
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, focusSearch, onClose]);

  const filteredLinks = drawerNavLinks.filter((link) =>
    link.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-y-0 left-0 z-50 flex w-[320px] max-w-[88vw] flex-col bg-white text-ink shadow-xl sm:w-[360px]"
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-4">
              <span className="text-[11px] font-medium tracking-[0.2em] text-ink-muted uppercase">
                MENU
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-1 -mr-1 text-ink-secondary transition-colors hover:text-ink cursor-pointer"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-6 pb-5">
              <div className="relative flex items-center border border-border-light">
                <Search
                  className="pointer-events-none absolute left-3 h-[14px] w-[14px] text-ink-muted"
                  strokeWidth={1.5}
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  aria-label="Search categories"
                  className="w-full bg-transparent py-2.5 pr-3 pl-9 text-[12px] text-ink placeholder:text-ink-muted focus:outline-none"
                />
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-border-light/70">
                {filteredLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="block py-3.5 text-[12px] font-normal tracking-[0.12em] text-ink uppercase transition-opacity hover:opacity-60"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                {filteredLinks.length === 0 && (
                  <li className="py-4 text-[12px] text-ink-muted">
                    No matching categories.
                  </li>
                )}
              </ul>
            </nav>

            <div className="border-t border-border-light px-6 py-5 text-[11px] tracking-[0.06em] text-ink-muted">
              ATTICUS FINCH CLOTHING — AUD ($)
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
