import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, Cpu, Flame, ShieldCheck, Wind, Zap, type LucideIcon } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";
import { BasicPage } from "@/features/common/BasicPage";
import { ServiceLandingView } from "@/features/services/ServiceLanding";
import { getServiceConfig, type ServiceSlug } from "@/features/services/service-data";
import { truncateMeta } from "@/lib/seo/truncate";

type BuildingService = {
  id: string;
  title: string;
  description: string;
  scope: string[];
  icon: LucideIcon;
  quoteService: string;
  detailSlug?: ServiceSlug;
  detailLabel?: string;
};

const BUILDING_SERVICES: BuildingService[] = [
  {
    id: "mechanical-hvac-plumbing",
    title: "Mechanical, HVAC & plumbing",
    description: "Cooling, ventilation and plumbing systems designed around the building and the people who use it.",
    scope: ["Air conditioning and ventilation", "Water supply, drainage and plumbing", "Installation, testing and commissioning"],
    icon: Wind,
    quoteService: "Mechanical, HVAC & plumbing",
    detailSlug: "hvac",
    detailLabel: "Explore HVAC",
  },
  {
    id: "electrical-engineering",
    title: "Electrical engineering",
    description: "Electrical services coordinated with a facility’s equipment, operating requirements and other building systems.",
    scope: ["Electrical design and installation", "Power distribution and lighting", "Testing and commissioning"],
    icon: Zap,
    quoteService: "electrical-engineering",
    detailSlug: "electrical-engineering",
    detailLabel: "Explore electrical services",
  },
  {
    id: "fire-safety-systems",
    title: "Fire detection, alarm & suppression",
    description: "Fire systems for commercial, industrial and equipment-room environments, with the scope defined for each project.",
    scope: ["Fire detection and alarm systems", "Beam detection and suppression systems", "Supply, installation and commissioning"],
    icon: Flame,
    quoteService: "fire-safety-systems",
    detailSlug: "fire-safety-systems",
    detailLabel: "Explore fire systems",
  },
  {
    id: "security",
    title: "CCTV & access control",
    description: "Security systems that support site visibility and controlled access, coordinated with the wider engineering works.",
    scope: ["CCTV system design and installation", "Access control systems", "Integration, testing and commissioning"],
    icon: ShieldCheck,
    quoteService: "security",
  },
];

const linkClass = "inline-flex items-center gap-2 text-sm font-semibold text-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue";
const buttonClass = "inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue sm:w-auto";

export function ServicesScreen() {
  return (
    <Screen>
      <Seo
        title="Engineering services"
        description="AMASPACE engineering services: HVAC, plumbing, electrical, fire detection and suppression, CCTV, access control, BMS with Siemens Desigo CC, and PLC/HMI automation."
      />
      <section className="border-b border-slate-200 bg-white py-12 md:py-20">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Engineering services</p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-navy md:text-5xl lg:text-6xl">Connected systems.<br />Considered engineering.</h1>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-12">
            <p className="max-w-2xl text-base leading-8 text-slate-600 md:text-lg lg:col-span-7">From building services to industrial controls, AMASPACE brings engineering design, supply, installation and commissioning together around your project.</p>
            <div className="flex items-start lg:col-span-5 lg:justify-end">
              <Link to="/request-quote" search={{ type: "services" }} className={buttonClass}>Discuss your project <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
          <nav aria-label="Service sections" className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-slate-200 pt-5 text-sm font-medium text-navy">
            <a href="#building-systems" className="underline-offset-4 hover:text-blue hover:underline">Building systems</a>
            <a href="#specialist-solutions" className="underline-offset-4 hover:text-blue hover:underline">Specialist solutions</a>
            <a href="#data-centre-mep" className="underline-offset-4 hover:text-blue hover:underline">Data centre MEP</a>
          </nav>
        </div>
      </section>

      <section id="building-systems" className="scroll-mt-32 bg-white py-12 md:py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Building systems</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">The disciplines behind your facility.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Engage us for a single discipline or a coordinated package of mechanical, electrical, fire and security services.</p>
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:gap-x-16">
            {BUILDING_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.id} id={service.id} className="scroll-mt-32 border-t border-slate-300 pt-7">
                  <Icon className="h-7 w-7 text-blue" strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-5 font-heading text-xl font-bold text-navy md:text-2xl">{service.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">{service.description}</p>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-700">
                    {service.scope.map((scope) => <li key={scope} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-blue" aria-hidden /><span>{scope}</span></li>)}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                    {service.detailSlug && <Link to="/services/$serviceSlug" params={{ serviceSlug: service.detailSlug }} className={linkClass}>{service.detailLabel}<ArrowRight className="h-4 w-4" aria-hidden /></Link>}
                    <Link to="/request-quote" search={{ type: "services", service: service.quoteService }} className={linkClass}>Request a quotation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="specialist-solutions" className="scroll-mt-32 border-y border-slate-200 bg-[#f5f7fa] py-12 md:py-20">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Specialist solutions</p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">Controls, automation & critical environments.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Specialist engineering shaped by practical installation and commissioning experience.</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article id="building-management-systems" className="flex scroll-mt-32 flex-col rounded-lg border border-slate-200 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Building management systems</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-navy">Siemens Desigo CC</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">Our project experience includes installing Siemens Desigo CC. We help define a BMS scope around the systems to be monitored and the way your facility team needs to operate them.</p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-700">
                <li>Centralised monitoring and system integration requirements</li>
                <li>Alarm, graphics and operator interface requirements</li>
                <li>Installation and commissioning scope</li>
              </ul>
              <figure className="mt-6 grid grid-cols-[6rem_1fr] items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <img src="/projects/bms-automation-cabinet.webp" alt="Building automation cabinet with rows of controls and wiring" className="h-24 w-24 rounded object-cover" loading="lazy" decoding="async" />
                <figcaption className="text-xs leading-5 text-slate-600">Building automation cabinet from the AMASPACE project portfolio.</figcaption>
              </figure>
              <div className="mt-auto pt-7"><Link to="/request-quote" search={{ type: "services", service: "building-management-systems" }} className={linkClass}>Discuss your BMS requirements <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
            </article>
            <article id="automation" className="flex scroll-mt-32 flex-col rounded-lg border border-slate-200 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Industrial automation</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-navy">Siemens PLC & HMI</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">Programming and automation integration, supported by installation and commissioning experience on the British American Tobacco smart boiler project.</p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-700">
                <li>Siemens PLC programming</li>
                <li>HMI configuration and automation integration</li>
                <li>Installation, testing and commissioning</li>
              </ul>
              <div className="mt-auto pt-7"><Link to="/request-quote" search={{ type: "services", service: "automation" }} className={linkClass}>Discuss an automation project <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
            </article>
            <article id="critical-environments" className="flex scroll-mt-32 flex-col rounded-lg border border-slate-200 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Control & equipment rooms</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-navy">Mission-critical environments</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">Spaces where a loss of cooling, power or fire protection can interrupt essential operations. Our control-room experience includes HVAC and precision cooling integration, alongside fire detection and suppression installation and commissioning.</p>
              <p className="mt-4 border-l-2 border-blue pl-4 text-sm leading-7 text-slate-600">Relevant project experience: fire detection and suppression for the Anoh Gas Plant control room and field auxiliary room.</p>
              <div className="mt-auto pt-7"><Link to="/request-quote" search={{ type: "services", service: "Control rooms, precision cooling & fire protection" }} className={linkClass}>Discuss a critical environment <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
            </article>
            <article id="data-centre-mep" className="flex scroll-mt-32 flex-col rounded-lg border border-slate-200 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Developing specialist business area</p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-navy">Data centre MEP</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">We are developing our data centre MEP offering from experience in rack-dense control rooms, equipment rooms, precision cooling, and fire detection and suppression.</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">Talk to us about cooling, electrical coordination, fire protection, and monitoring requirements so we can define a suitable engineering scope for your project.</p>
              <div className="mt-auto pt-7"><Link to="/request-quote" search={{ type: "services", service: "data-centre-mep" }} className={linkClass}>Discuss data centre requirements <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-site grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Your next project</p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy md:text-3xl">Start with your scope.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Share your facility type, location and technical requirements. Include drawings or specifications in your email so we can discuss the services and products your project needs.</p>
            <Link to="/request-quote" search={{ type: "services" }} className={`${buttonClass} mt-6`}>Request a quotation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="border-t border-slate-300 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <Cpu className="h-7 w-7 text-blue" strokeWidth={1.5} aria-hidden />
            <h2 className="mt-4 font-heading text-xl font-bold text-navy">Looking for engineering products?</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">Explore product categories, view equipment details and request pricing for your selected models and quantities.</p>
            <Link to="/products" className={`${linkClass} mt-6`}>Browse products <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </section>
    </Screen>
  );
}

export function ServiceDetailScreen() {
  const { serviceSlug } = useParams({ from: "/services/$serviceSlug" });
  const config = getServiceConfig(serviceSlug);

  if (!config) {
    return (
      <>
        <Seo title="Service not found" description="The requested service page does not exist on Amaspace." noindex />
        <BasicPage title="Service not found" sub="This service page does not exist." />
      </>
    );
  }

  const pageTitle = config.layout === "fire" ? config.title : config.sectionTitle;
  const pageDescription = truncateMeta(config.heroSub);

  return (
    <>
      <Seo
        title={pageTitle}
        description={pageDescription}
        pathname={`/services/${serviceSlug}`}
      />
      <ServiceLandingView config={config} />
    </>
  );
}
