import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function SiteCta() {
  return (
    <section className="border-t border-slate-200 bg-[#f3f6fa] py-12 md:py-16">
      <div className="container-site flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0075c9]">Start a conversation</p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-medium tracking-tight text-[#071b36] md:text-4xl">
            Tell us what your project needs.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
            Discuss engineering services, equipment supply or an integrated project requirement with our team.
          </p>
        </div>
        <Link
          to="/request-quote"
          className="inline-flex min-h-12 w-fit shrink-0 items-center justify-center gap-5 bg-[#071b36] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0075c9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0075c9]"
        >
          Request a quotation
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
