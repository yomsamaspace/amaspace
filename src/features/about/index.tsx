import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";

const DELIVERY_STAGES = [
  { title: "Design", text: "Understand the application and coordinate the engineering scope across the required disciplines." },
  { title: "Supply", text: "Identify equipment, systems and components against the project specification." },
  { title: "Install & integrate", text: "Bring equipment and building systems together on site, including controls and automation where required." },
  { title: "Test & commission", text: "Test the installed systems and commission the agreed engineering scope." },
];

const linkClass = "inline-flex items-center gap-4 text-sm font-semibold text-blue underline-offset-4 hover:underline";

export function AboutScreen() {
  return (
    <Screen>
      <Seo
        title="About AMASPACE"
        description="AMASPACE Engineering Services provides engineering project delivery and technical product supply, with project experience in Nigeria and Ghana."
      />
      <section className="bg-white py-12 md:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">About AMASPACE</p>
            <h1 className="mt-4 font-heading text-4xl font-medium leading-tight tracking-tight text-navy md:text-5xl">Engineering expertise.<br />Practical delivery.</h1>
            <p className="mt-6 text-base leading-8 text-slate-600">AMASPACE Engineering Services brings together engineering project delivery and technical product supply for buildings, industrial facilities and critical environments.</p>
            <p className="mt-4 text-base leading-8 text-slate-600">Our project experience spans Nigeria and Ghana, across retail, commercial, industrial and oil and gas environments.</p>
            <Link to="/projects" className={`${linkClass} mt-7`}>Explore our project experience <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <figure className="min-w-0">
            <img src="/projects/miskay-accra.webp" alt="Miskay fashion store frontage in Accra, Ghana, during the engineering project" width={800} height={600} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="mt-3 text-xs leading-6 text-slate-500">Miskay, Accra, Ghana — HVAC, electrical, fire detection and alarm, CCTV and access control.</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#f5f7fa] py-12 md:py-16">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">What we do</p>
          <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-navy md:text-4xl">Two divisions, working together.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <article className="border-t border-slate-300 pt-6">
              <h3 className="font-heading text-xl font-medium text-navy md:text-2xl">Engineering services</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">Mechanical, HVAC and plumbing; electrical engineering; fire detection, alarm and suppression; CCTV and access control. Specialist work includes building management systems, industrial automation, and cooling and fire protection for control and equipment rooms.</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Our experience includes Siemens Desigo CC installation and Siemens PLC/HMI programming, automation integration, installation and commissioning.</p>
              <Link to="/services" className={`${linkClass} mt-6`}>Explore services <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
            </article>
            <article className="border-t border-slate-300 pt-6">
              <h3 className="font-heading text-xl font-medium text-navy md:text-2xl">Technical product supply</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">Equipment, systems and components for engineering projects, including fire detection and alarm equipment, suppression systems and controls.</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Browse product categories and technical details, then request a quotation for the models and quantities you need. Engineering services and product supply can be discussed together as one project requirement.</p>
              <Link to="/products" className={`${linkClass} mt-6`}>Explore products <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Project delivery</p>
            <h2 className="mt-3 font-heading text-3xl font-medium tracking-tight text-navy md:text-4xl">From requirements to working systems.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">Our work spans the engineering lifecycle. The disciplines and deliverables are defined around each project’s scope.</p>
          </div>
          <ol className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STAGES.map((stage, index) => (
              <li key={stage.title} className="border-t border-slate-300 pt-5">
                <span className="text-xs font-semibold text-blue">0{index + 1}</span>
                <h3 className="mt-4 font-heading text-lg font-medium text-navy">{stage.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Screen>
  );
}
