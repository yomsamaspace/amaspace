import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useSiteContact } from "@/hooks/useSiteContact";
import { mailtoHref, telHref } from "@/lib/contactDefaults";

const linkClass = "transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300";
const columnTitle = "text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60";

export function Footer() {
  const { phoneDisplay, email, addressLine1, addressLine2 } = useSiteContact();

  return (
    <footer className="bg-[#071b36] text-white">
      <div className="container-site pb-7 pt-14 md:pt-20">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.15fr]">
          <div>
            <Link to="/" aria-label="AMASPACE home" className={"inline-block " + linkClass}>
              <BrandLogo invertOnDark />
            </Link>
            <p className="mt-6 max-w-[260px] text-sm leading-7 text-white/70">
              Engineering services and technical product supply for buildings, industry and critical infrastructure.
            </p>
          </div>

          <div>
            <h2 className={columnTitle}>Engineering services</h2>
            <ul className="mt-6 space-y-3.5 text-[13px] text-white/80">
              <li><Link to="/services/$serviceSlug" params={{ serviceSlug: "hvac" }} className={linkClass}>Mechanical &amp; HVAC</Link></li>
              <li><Link to="/services/$serviceSlug" params={{ serviceSlug: "electrical-engineering" }} className={linkClass}>Electrical engineering</Link></li>
              <li><Link to="/services/$serviceSlug" params={{ serviceSlug: "fire-safety-systems" }} className={linkClass}>Fire protection</Link></li>
              <li><Link to="/services" className={"inline-flex items-center gap-2 " + linkClass}>View all services <ArrowUpRight size={13} aria-hidden="true" /></Link></li>
            </ul>
          </div>

          <div>
            <h2 className={columnTitle}>Engineering products</h2>
            <ul className="mt-6 space-y-3.5 text-[13px] text-white/80">
              <li><Link to="/products" className={linkClass}>Product catalogue</Link></li>
              <li><Link to="/request-quote" className={linkClass}>Request a quotation</Link></li>
              <li><Link to="/projects" className={linkClass}>Project experience</Link></li>
              <li><Link to="/about" className={linkClass}>About AMASPACE</Link></li>
            </ul>
          </div>

          <div>
            <h2 className={columnTitle}>Get in touch</h2>
            <ul className="mt-6 space-y-4 text-[13px] leading-6 text-white/80">
              <li>
                <a href={telHref(phoneDisplay)} className={"inline-flex items-center gap-2.5 " + linkClass}>
                  <Phone size={15} className="shrink-0 text-cyan-300" aria-hidden="true" />
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailtoHref(email)} className={"inline-flex max-w-full items-start gap-2.5 " + linkClass}>
                  <Mail size={15} className="mt-1 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span className="break-all">{email}</span>
                </a>
              </li>
              <li className="text-white/65">
                {addressLine1}<br />{addressLine2}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AMASPACE. All rights reserved.</p>
          <p>Engineering solutions. Quality products. Reliable delivery.</p>
        </div>
      </div>
    </footer>
  );
}
