"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { whatsappLink } from "@/lib/links";

/** Appears after the hero and steps aside for the enquiry form. */
export function WhatsAppFloat({
  whatsapp,
  whatsappMessage,
}: {
  whatsapp: string;
  whatsappMessage: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["top", "book"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const onScreen = new Set<Element>(targets.slice(0, 1));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setVisible(onScreen.size === 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={whatsappLink(whatsappMessage, whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full border-2 border-navy bg-gold text-navy shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] md:right-7 md:bottom-7"
        >
          <WhatsAppIcon className="size-7" />
        </m.a>
      )}
    </AnimatePresence>
  );
}
