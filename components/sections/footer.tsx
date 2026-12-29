import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/brand/social-icons";
import { site } from "@/content/site";
import type { LogoAsset } from "@/lib/assets";
import { whatsappLink } from "@/lib/links";
import { isPlaceholder } from "@/lib/utils";

/** Plain text until a real address is set, so no link ever leads nowhere. */
function Contact({ href, icon, children }: { href: string | null; icon: ReactNode; children: ReactNode }) {
  const className = "inline-flex min-h-11 items-center gap-3";
  if (!href) {
    return (
      <span className={className}>
        <span className="text-gold">{icon}</span>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${className} transition-colors hover:text-gold`}>
      <span className="text-gold">{icon}</span>
      {children}
    </a>
  );
}

const live = (url: string) => (isPlaceholder(url) ? null : url);

export function Footer({ logo }: { logo: LogoAsset }) {
  return (
    <footer className="border-t border-gold/30">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo asset={logo} className="h-14 max-w-[14rem]" />
          <p className="mt-4 max-w-[32ch] text-ivory/80">{site.footer.line}</p>
        </div>
        <div>
          <h2 className="text-xl">Contact</h2>
          <ul className="mt-3">
            <li>
              <Contact href={isPlaceholder(site.whatsapp) ? null : whatsappLink()} icon={<WhatsAppIcon />}>
                <span className="sr-only">WhatsApp </span>
                {site.whatsapp}
              </Contact>
            </li>
            <li className="py-2 text-ivory/80">Based in {site.city}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl">Follow</h2>
          <ul className="mt-3">
            <li>
              <Contact href={live(site.instagram.url)} icon={<InstagramIcon />}>
                <span className="sr-only">Instagram </span>
                {site.instagram.handle}
              </Contact>
            </li>
            <li>
              <Contact href={live(site.facebook.url)} icon={<FacebookIcon />}>
                {site.facebook.label}
                {isPlaceholder(site.facebook.url) && ` ${site.facebook.url}`}
              </Contact>
            </li>
          </ul>
        </div>
      </div>
      <p className="wrap border-t border-ivory/15 pt-6 pb-24 text-sm text-ivory/75 md:pb-8">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
