import { Globe, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { BrandLockup } from "@/components/brand/logo";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/brand/social-icons";
import { emailLink, externalLink, telLink, whatsappLink } from "@/lib/links";
import type { LogoAsset, SocialLink } from "@/lib/site-types";
import { isPlaceholder } from "@/lib/utils";

/** Plain text until a real address is set, so no link ever leads nowhere. */
function Contact({
  href,
  icon,
  external = true,
  children,
}: {
  href: string | null;
  icon: ReactNode;
  external?: boolean;
  children: ReactNode;
}) {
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
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${className} transition-colors hover:text-gold`}
    >
      <span className="text-gold">{icon}</span>
      {children}
    </a>
  );
}

function socialIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return <InstagramIcon />;
    case "facebook":
      return <FacebookIcon />;
    case "youtube":
      return <YouTubeIcon />;
    case "whatsapp":
      return <WhatsAppIcon />;
    default:
      return <Globe aria-hidden="true" className="size-5" />;
  }
}

export function Footer({
  logo,
  name,
  line,
  city,
  email,
  phone,
  whatsapp,
  whatsappMessage,
  instagram,
  facebook,
  youtube,
  socialLinks,
}: {
  logo: LogoAsset;
  name: string;
  line: string;
  city: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  instagram: { handle: string; url: string };
  facebook: { label: string; url: string };
  youtube: { label: string; url: string };
  socialLinks: SocialLink[];
}) {
  const mailHref = emailLink(email);
  const phoneHref = telLink(phone);
  const ytHref = externalLink(youtube.url);

  return (
    <footer className="relative border-t border-gold/25 bg-[#0e162b]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
      />
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
        <div className="flex flex-col items-start">
          <BrandLockup asset={logo} name={name} size="lg" idPrefix="footer-logo" />
          <p className="mt-5 max-w-[30ch] text-[0.95rem] leading-relaxed text-ivory/75">
            {line}
          </p>
        </div>
        <div>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-0.5">
            <li>
              <Contact
                href={isPlaceholder(whatsapp) ? null : whatsappLink(whatsappMessage, whatsapp)}
                icon={<WhatsAppIcon />}
              >
                <span className="sr-only">WhatsApp </span>
                {whatsapp}
              </Contact>
            </li>
            {phone && phone.trim() !== whatsapp.trim() && (
              <li>
                <Contact href={phoneHref} external={false} icon={<Phone aria-hidden="true" className="size-5" />}>
                  <span className="sr-only">Phone </span>
                  {phone}
                </Contact>
              </li>
            )}
            {email && (
              <li>
                <Contact href={mailHref} external={false} icon={<Mail aria-hidden="true" className="size-5" />}>
                  <span className="sr-only">Email </span>
                  {email}
                </Contact>
              </li>
            )}
            <li className="py-2 text-ivory/80">Based in {city}</li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-xs font-medium tracking-[0.2em] text-gold uppercase">
            Follow
          </h2>
          <ul className="mt-4 space-y-0.5">
            <li>
              <Contact href={externalLink(instagram.url)} icon={<InstagramIcon />}>
                <span className="sr-only">Instagram </span>
                {instagram.handle}
              </Contact>
            </li>
            {externalLink(facebook.url) && (
              <li>
                <Contact href={externalLink(facebook.url)} icon={<FacebookIcon />}>
                  {facebook.label}
                </Contact>
              </li>
            )}
            {ytHref && (
              <li>
                <Contact href={ytHref} icon={<YouTubeIcon />}>
                  {youtube.label}
                </Contact>
              </li>
            )}
            {socialLinks.map((item) => {
              const href = externalLink(item.url);
              if (!href) return null;
              return (
                <li key={`${item.platform}-${item.label}-${item.url}`}>
                  <Contact href={href} icon={socialIcon(item.platform)}>
                    {item.label}
                  </Contact>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-6 pb-24 text-xs text-ivory/65 md:pb-8">
        <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
        {!isPlaceholder(city) && <p>{city}</p>}
      </div>
    </footer>
  );
}
