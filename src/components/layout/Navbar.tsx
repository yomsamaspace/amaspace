import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const navigation = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

const focusStyle = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0075c9]";

export function Navbar() {
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const mobileDialog = useRef<HTMLDivElement>(null);

  useEffect(() => router.subscribe("onBeforeNavigate", () => setMobileOpen(false)), [router]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = mobileButton.current;
    mobileDialog.current?.querySelector<HTMLButtonElement>("button")?.focus();

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
      }

      if (event.key !== "Tab") return;
      const links = mobileDialog.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex="0"]',
      );
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 1024px)");
    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeydown);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeydown);
      desktop.removeEventListener("change", handleResize);
      trigger?.focus();
    };
  }, [mobileOpen]);

  const active = (path: string) => pathname === path || pathname.startsWith(path + "/");
  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white">
      <div className="container-site flex h-[90px] items-center justify-between gap-6 sm:h-[108px]">
        <Link to="/" aria-label="AMASPACE home" className={"shrink-0 " + focusStyle} onClick={closeMenu}>
          <BrandLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active(item.to) ? "page" : undefined}
              className={"border-b-2 py-2 text-[13px] font-medium transition-colors " + focusStyle + " " + (
                active(item.to)
                  ? "border-[#0075c9] text-[#0075c9]"
                  : "border-transparent text-[#071b36] hover:border-[#0075c9] hover:text-[#0075c9]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/request-quote"
          className={"hidden min-h-11 items-center justify-center gap-3 bg-[#071b36] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#0075c9] lg:inline-flex " + focusStyle}
        >
          Request a quotation
          <ArrowRight size={15} aria-hidden="true" />
        </Link>

        <button
          ref={mobileButton}
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
          aria-label="Open navigation menu"
          onClick={() => setMobileOpen(true)}
          className={"inline-flex h-11 w-11 items-center justify-center text-[#071b36] lg:hidden " + focusStyle}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>

      {mobileOpen ? (
        <div
          ref={mobileDialog}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden"
        >
          <div className="container-site flex h-[90px] shrink-0 items-center justify-between border-b border-slate-200 sm:h-[108px]">
            <Link to="/" aria-label="AMASPACE home" onClick={closeMenu} className={focusStyle}>
              <BrandLogo />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className={"inline-flex h-11 w-11 items-center justify-center text-[#071b36] " + focusStyle}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="container-site flex flex-1 flex-col py-7">
            {navigation.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active(item.to) ? "page" : undefined}
                onClick={closeMenu}
                className={"flex items-center justify-between border-b border-slate-200 py-5 text-2xl font-medium " + focusStyle + " " + (active(item.to) ? "text-[#0075c9]" : "text-[#071b36]")}
              >
                <span>{item.label}</span>
                <span className="text-xs font-normal text-slate-500" aria-hidden="true">0{index + 1}</span>
              </Link>
            ))}
            <Link
              to="/request-quote"
              onClick={closeMenu}
              className={"mt-8 inline-flex items-center justify-between gap-4 bg-[#071b36] px-5 py-4 text-sm font-semibold text-white hover:bg-[#0075c9] " + focusStyle}
            >
              Request a quotation
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <p className="mt-6 text-xs leading-relaxed text-slate-500">Engineering services &amp; technical product supply.</p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
