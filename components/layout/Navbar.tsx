"use client";

import { useEffect, useState } from "react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { navItems, owner } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ui/ThemeProvider";

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    navItems.forEach((item) => {
      const node = document.querySelector(item.href);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <ScrollProgress />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/75 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <a href="#home" className="flex items-center gap-3 font-semibold text-foreground">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 text-sm text-cyan-200 light:text-cyan-700">
              {owner.initials}
            </span>
            <span>{owner.name}</span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn("nav-link", active === item.href.slice(1) && "nav-link-active")}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="icon-button hidden sm:grid" type="button" onClick={() => setCommandOpen(true)} aria-label="Open command menu">
              <Command size={18} />
            </button>
            <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="icon-button lg:hidden" type="button" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      <div className={cn("mobile-drawer", open && "mobile-drawer-open")} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="flex items-center justify-between">
          <span className="font-semibold">{owner.name}</span>
          <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <div className="mt-8 grid gap-2">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="mobile-nav-link" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
      {open ? <button className="fixed inset-0 z-40 bg-black/60 lg:hidden" aria-label="Close menu overlay" onClick={() => setOpen(false)} /> : null}

      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="fixed left-0 top-0 z-[60] h-1 bg-cyan-400 transition-[width]" style={{ width: `${progress}%` }} />;
}

function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-start bg-black/60 px-4 pt-24 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg rounded-xl border border-white/15 bg-background p-3 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-sm text-muted-foreground">
          <Command size={16} />
          Navigate portfolio
        </div>
        <div className="mt-2 grid gap-1">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-sm transition hover:bg-muted focus:bg-muted focus:outline-none" onClick={onClose}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
