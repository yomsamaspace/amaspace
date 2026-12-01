import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, Check, Sun } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";

export const Route = createFileRoute("/products/power-solutions")({
  component: PowerSolutions,
});

const packageName = "6 kVA hybrid inverter + 15 kWh lithium battery";
const options = [
  {
    title: "Backup Power",
    icon: BatteryCharging,
    purpose: "Keep essential loads running during outages, with charging from the grid or a compatible generator.",
    includes: ["Hybrid inverter and lithium battery", "System configuration and agreed protection devices", "Installation, commissioning and handover"],
  },
  {
    title: "Solar Power",
    icon: Sun,
    purpose: "Add daytime solar generation and battery charging, with panels sized for your loads and site.",
    includes: ["Everything in Backup Power", "Solar panels, mounts and cabling sized after assessment", "Solar installation, testing and handover"],
  },
] as const;

function PowerSolutions() {
  return (
    <Screen>
      <Seo title="6 kVA inverter and 15 kWh battery systems" description="Compare AMASPACE backup and solar power packages with a 6 kVA hybrid inverter and 15 kWh lithium battery. Request a site and load assessment." />
      <section className="bg-navy py-12 text-white md:py-16">
        <div className="container-site grid items-center gap-9 md:grid-cols-[1.35fr_0.65fr]">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-white/80"><Link to="/products" className="underline underline-offset-4 hover:text-white">Products</Link><span aria-hidden="true"> / </span>Power Solutions</nav>
            <p className="mt-7 text-xs font-bold uppercase tracking-widest text-blue-200">Power solutions</p>
            <h1 className="mt-3 max-w-2xl font-heading text-4xl font-bold leading-tight text-white md:text-5xl">Backup power, with solar when you need it</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/85">A 6 kVA hybrid inverter paired with a 15 kWh lithium battery for homes and businesses. Choose a backup system or add solar panels sized for your site.</p>
            <dl className="mt-7 grid max-w-lg grid-cols-2 gap-4">
              <div className="rounded-lg border border-white/25 p-4"><dt className="text-xs text-white/80">Hybrid inverter</dt><dd className="mt-1 text-2xl font-bold">6 kVA</dd></div>
              <div className="rounded-lg border border-white/25 p-4"><dt className="text-xs text-white/80">Lithium battery</dt><dd className="mt-1 text-2xl font-bold">15 kWh</dd></div>
            </dl>
          </div>
          <figure className="m-0 rounded-2xl bg-white p-3 text-slate-700">
            <img src="/products/power/battery-crates.webp" alt="Crated lithium battery equipment shown in the AMASPACE brochure" width={643} height={850} className="max-h-80 w-full rounded-xl object-contain" />
            <figcaption className="px-2 py-2 text-center text-xs">Equipment photo supplied by AMASPACE.</figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-[#f4f7fa] py-12 md:py-16" aria-labelledby="power-packages">
        <div className="container-site">
          <h2 id="power-packages" className="font-heading text-3xl font-bold text-navy">Choose your package</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {options.map(({ title, icon: Icon, purpose, includes }) => (
              <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
                <Icon className="h-7 w-7 text-blue" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-2xl font-bold text-navy">{title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{purpose}</p>
                <ul className="mb-6 mt-5 flex-1 space-y-3 text-sm leading-6 text-slate-700">
                  {includes.map((item) => <li key={item} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-blue" aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
                <Link to="/request-quote" search={{ type: "products", product: `${packageName} | ${title}`, category: "Power Solutions", quantity: 1 }} className="inline-flex min-h-11 items-center justify-between gap-4 self-start rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white hover:bg-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue">
                  Get a {title.toLowerCase()} quote <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8 max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-heading text-xl font-bold text-navy">What we confirm before you order</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">Anern and WHC are brand options. We confirm the exact model, availability, warranty and final price with your quotation. Backup runtime depends on your appliances and usage; solar panel sizing, installation scope and coverage are confirmed after a load and site assessment.</p>
          </div>
        </div>
      </section>
    </Screen>
  );
}
