import { useRouterState } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { SiteCta } from "@/components/layout/SiteCta";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export function RootLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hideSiteCta = pathname === "/" || pathname === "/services" || pathname === "/contact" || pathname === "/request-quote" || pathname.startsWith("/request-quote/");

  return (
    <ErrorBoundary>
      <OrganizationJsonLd />
      <a
        href="#main-content"
        className="sr-only bg-[#071b36] px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <PageTransition />
      </main>
      {!hideSiteCta ? <SiteCta /> : null}
      <Footer />
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </ErrorBoundary>
  );
}
