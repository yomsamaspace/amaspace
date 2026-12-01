import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";
import { useSiteContact } from "@/hooks/useSiteContact";
import { mailtoHref, telHref } from "@/lib/contactDefaults";

const ENQUIRY_OPTIONS = [
  { type: "services", title: "Engineering services", text: "Share your project location, scope and engineering requirements." },
  { type: "products", title: "Product supply", text: "Tell us which products, models and quantities you need." },
  { type: "both", title: "Services & products", text: "Discuss equipment supply and engineering work as a coordinated package." },
] as const;

export function ContactScreen() {
  const { email, phoneDisplay, addressLine1, addressLine2 } = useSiteContact();

  return (
    <Screen>
      <Seo
        title="Contact AMASPACE"
        description={`Discuss engineering services and technical product supply with AMASPACE. Email ${email} or call ${phoneDisplay}.`}
      />
      <section className="border-b border-slate-200 bg-white py-12 md:py-20">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Contact AMASPACE</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-medium leading-tight tracking-tight text-navy md:text-5xl">Let’s talk about<br />your project.</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">Engineering services, technical product supply, or both. Contact our team directly or prepare an email enquiry with your requirements.</p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-medium text-navy">Get in touch</h2>
            <address className="mt-7 space-y-7 not-italic">
              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</p><a href={mailtoHref(email)} className="mt-2 inline-block break-all text-base font-medium text-navy underline-offset-4 hover:text-blue hover:underline">{email}</a></div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</p><a href={telHref(phoneDisplay)} className="mt-2 inline-block text-base font-medium text-navy underline-offset-4 hover:text-blue hover:underline">{phoneDisplay}</a></div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <div><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Address</p><p className="mt-2 text-base leading-7 text-slate-600">{addressLine1}<br />{addressLine2}</p></div>
              </div>
            </address>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-heading text-2xl font-medium text-navy">What can we help with?</h2>
            <div className="mt-7 border-t border-slate-300">
              {ENQUIRY_OPTIONS.map((option) => (
                <Link key={option.type} to="/request-quote" search={{ type: option.type }} className="group flex items-center justify-between gap-5 border-b border-slate-200 py-6 transition hover:bg-slate-50">
                  <div><h3 className="text-lg font-medium text-navy group-hover:text-blue">{option.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{option.text}</p></div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-blue" aria-hidden />
                </Link>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-500">The quotation page prepares an email draft. Review it and send it from your email app to reach AMASPACE.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-[#f5f7fa] py-10 md:py-12">
        <div className="container-site grid gap-5 md:grid-cols-2 md:gap-12">
          <div><h2 className="font-heading text-xl font-medium text-navy">Help us understand your requirements.</h2><p className="mt-3 text-sm leading-7 text-slate-600">Include your company name, project or delivery location, required scope, and any preferred timescale. For products, add model numbers and quantities where available.</p></div>
          <div><h2 className="font-heading text-xl font-medium text-navy">Have drawings or a specification?</h2><p className="mt-3 text-sm leading-7 text-slate-600">Attach supporting documents in your email app before sending. You can also include a bill of quantities or photographs that explain your project requirements.</p></div>
        </div>
      </section>
    </Screen>
  );
}
