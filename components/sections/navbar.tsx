"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { Logo } from "@/components/brand/logo";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import type { LogoAsset } from "@/lib/assets";
import { whatsappLink } from "@/lib/links";
import { lockScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";

export function Navbar({ logo }: { logo: LogoAsset }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function onOpenChange(next: boolean) {
    setOpen(next);
    lockScroll(next);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 border-b border-gold/25 bg-navy/85 backdrop-blur-lg transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="wrap relative flex h-18 items-center justify-between gap-4">
        <a href="#top" aria-label={`${site.name}, back to top`}>
          <Logo asset={logo} className="max-w-[8.75rem] gap-2 sm:max-w-[11rem] sm:gap-3" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative block py-2 text-ivory/85 transition-colors hover:text-ivory"
                >
                  {item.label}
                  <span className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <Magnetic>
            <Button asChild className="min-h-11 px-3.5 text-sm sm:px-5 sm:text-base">
              <a href="#book">{site.navCta}</a>
            </Button>
          </Magnetic>

          <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger
              aria-label="Open menu"
              className="-mr-2 grid size-11 place-items-center rounded-full lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="wrap flex h-18 shrink-0 items-center justify-between">
                  <Logo asset={logo} />
                  <Dialog.Close
                    aria-label="Close menu"
                    className="-mr-2 grid size-11 place-items-center rounded-full"
                  >
                    <X aria-hidden="true" className="size-6" />
                  </Dialog.Close>
                </div>
                <ul className="wrap my-auto py-8">
                  {site.nav.map((item) => (
                    <li key={item.href} className="border-b border-gold/25">
                      <a
                        href={item.href}
                        onClick={() => onOpenChange(false)}
                        className="block py-4 font-serif text-3xl"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="wrap flex flex-col gap-3 pb-8">
                  <Button asChild>
                    <a href="#book" onClick={() => onOpenChange(false)}>
                      {site.navCta}
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
