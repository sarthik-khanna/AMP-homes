import clsx from "clsx";
import { FacebookIcon, InstagramIcon, XIcon } from "@/components/ui/BrandIcons";
import { SITE } from "@/lib/site";

const LINKS = [
  { label: "Facebook", href: SITE.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SITE.social.instagram, Icon: InstagramIcon },
  { label: "X (Twitter)", href: SITE.social.twitter, Icon: XIcon },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={clsx("flex items-center gap-3", className)}>
      {LINKS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`AMP Custom Homes on ${label}`}
            className="grid size-10 place-items-center rounded-full border border-current/20 transition-colors duration-500 hover:border-bronze hover:bg-bronze hover:text-bone"
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
