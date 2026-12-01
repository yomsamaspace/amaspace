import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useSearch } from "@tanstack/react-router";
import { ArrowRight, Check, Copy, FileText, Mail, MapPin, Phone, Plus, X } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";
import { useSiteContact } from "@/hooks/useSiteContact";
import { mailtoHref, telHref } from "@/lib/contactDefaults";

const SERVICE_OPTIONS = [
  { value: "fire-safety-systems", label: "Fire detection, alarm & suppression" },
  { value: "hvac", label: "HVAC & precision cooling" },
  { value: "electrical-engineering", label: "Electrical engineering" },
  { value: "plumbing", label: "Plumbing & public health" },
  { value: "building-management-systems", label: "Building management systems / Siemens Desigo CC" },
  { value: "automation", label: "PLC / HMI programming & automation" },
  { value: "security", label: "CCTV & access control" },
  { value: "data-centre-mep", label: "Data centre MEP & critical environments" },
  { value: "other", label: "Other / multiple disciplines" },
];

const ENQUIRY_TYPES = [
  { value: "services", label: "Services" },
  { value: "products", label: "Products" },
  { value: "both", label: "Both" },
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];
type EmailDraft = { recipient: string; subject: string; body: string };
type ProductLine = { id: number; product?: string; sku?: string; quantity?: number };

const inputClass =
  "min-w-0 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue focus:ring-2 focus:ring-blue/15";
const labelClass = "mb-2 block text-sm font-semibold text-navy";
const primaryClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue";

export function RequestQuoteScreen() {
  const formId = useId();
  const search = useSearch({ from: "/request-quote" });
  const { phoneDisplay, email, addressLine1, addressLine2 } = useSiteContact();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(() =>
    search.type ??
    (search.service && (search.product || search.sku || search.category)
      ? "both"
      : search.product || search.sku || search.category
        ? "products"
        : "services"),
  );
  const [productLines, setProductLines] = useState<ProductLine[]>([
    { id: 0, product: search.product, sku: search.sku, quantity: search.quantity ?? 1 },
  ]);
  const nextProductId = useRef(1);
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [formError, setFormError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);
  const needsServices = enquiryType !== "products";
  const needsProducts = enquiryType !== "services";
  const initialService = search.service ?? "";
  const customService = initialService && !SERVICE_OPTIONS.some((option) => option.value === initialService);

  useEffect(() => {
    if (draft) draftHeading.current?.focus();
  }, [draft]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const read = (name: string) => String(values.get(name) ?? "").trim();
    const requiredFields = ["fullName", "company", "email"];
    if (needsServices) requiredFields.push("service", "details");
    if (needsProducts) productLines.forEach((line) => requiredFields.push(`product-${line.id}`));
    const missingField = requiredFields.find((name) => !read(name));
    if (missingField) {
      setFormError("Please complete the required fields with your enquiry details.");
      const field = form.elements.namedItem(missingField);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const productText: string[] = [];
    if (needsProducts) {
      for (const line of productLines) {
        const quantity = Number(read(`quantity-${line.id}`));
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
          setFormError("Enter a whole-number quantity of at least 1 for each product.");
          const field = form.elements.namedItem(`quantity-${line.id}`);
          if (field instanceof HTMLElement) field.focus();
          return;
        }
        const sku = read(`sku-${line.id}`);
        productText.push(`- ${read(`product-${line.id}`)}${sku ? ` | Model / SKU: ${sku}` : ""} | Quantity: ${quantity}`);
      }
    }

    const serviceValue = read("service");
    const serviceLabel = SERVICE_OPTIONS.find((option) => option.value === serviceValue)?.label ?? serviceValue;
    const typeLabel = ENQUIRY_TYPES.find((type) => type.value === enquiryType)!.label;
    const subjectDetail = needsProducts ? read(`product-${productLines[0].id}`) : serviceLabel;
    const subject = `AMASPACE quotation enquiry — ${typeLabel}${subjectDetail ? ` — ${subjectDetail}` : ""}`;
    const body = [
      "Hello AMASPACE team,",
      "",
      "I would like to request a quotation for the following:",
      "",
      `Enquiry: ${typeLabel}`,
      ...(needsServices ? [`Service: ${serviceLabel}`] : []),
      ...(needsProducts && read("category") ? [`Product category: ${read("category")}`] : []),
      ...(needsProducts ? ["", "Products:", ...productText] : []),
      ...(read("location") ? ["", `Project / delivery location: ${read("location")}`] : []),
      ...(read("details") ? ["", "Requirements / additional details:", read("details")] : []),
      "",
      "Contact details:",
      `Name: ${read("fullName")}`,
      `Company: ${read("company")}`,
      `Email: ${read("email")}`,
      ...(read("phone") ? [`Phone: ${read("phone")}`] : []),
    ].join("\n");

    setFormError("");
    setCopyStatus("");
    setDraft({ recipient: email.trim(), subject, body });
  }

  const draftText = draft ? `To: ${draft.recipient}\nSubject: ${draft.subject}\n\n${draft.body}` : "";
  const draftHref = draft
    ? `${mailtoHref(draft.recipient)}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
    : "";

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus("Enquiry copied. Paste it into an email and send it to AMASPACE.");
    } catch {
      setCopyStatus("Automatic copying is unavailable. Select and copy the enquiry text below, then paste it into an email.");
    }
  }

  return (
    <Screen>
      <Seo
        title="Request a quotation"
        description="Discuss an engineering project or request product pricing from AMASPACE Engineering Services. Prepare an email enquiry with your scope, product models and quantities."
      />
      <section className="border-b border-slate-200 bg-white py-12 md:py-20">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue">Let’s discuss your requirements</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold tracking-tight text-navy md:text-5xl">Request a quotation.</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            Engineering services, project products, or a complete package. Tell us what you need and prepare an enquiry for our team.
          </p>
        </div>
      </section>

      <section className="bg-[#f5f7fa] py-10 md:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <h2 className="font-heading text-xl font-bold text-navy">Speak with AMASPACE</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">For a product enquiry, include the model, quantity and delivery location. For engineering services, describe your site and the scope of work.</p>
            <ul className="mt-7 space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <a href={mailtoHref(email)} className="break-all font-medium text-navy underline-offset-4 hover:underline">{email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <a href={telHref(phoneDisplay)} className="font-medium text-navy underline-offset-4 hover:underline">{phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden />
                <span className="leading-6 text-slate-600">{addressLine1}<br />{addressLine2}</span>
              </li>
            </ul>
            <div className="mt-8 border-t border-slate-300 pt-6">
              <FileText className="h-6 w-6 text-blue" aria-hidden />
              <h3 className="mt-3 text-sm font-semibold text-navy">Have a specification or drawing?</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">Attach your files in your email app before sending. This form prepares your enquiry; you send the email yourself.</p>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-5 sm:p-8 lg:p-10">
              {draft && (
                <section aria-labelledby={`${formId}-draft-heading`}>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blue/10 text-blue"><Check className="h-5 w-5" aria-hidden /></span>
                  <h2 ref={draftHeading} tabIndex={-1} id={`${formId}-draft-heading`} className="mt-4 font-heading text-2xl font-bold text-navy outline-none">Email draft prepared</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">Your enquiry has not been sent. Open your email app, review the details, add any attachments, and send it to AMASPACE.</p>
                  <p className="mt-4 break-all text-sm text-navy"><span className="font-semibold">Send to:</span> {draft.recipient}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <a href={draftHref} className={primaryClass}>Open email app <ArrowRight className="h-4 w-4" aria-hidden /></a>
                    <button type="button" onClick={copyEnquiry} className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3.5 text-sm font-semibold text-navy transition hover:bg-slate-50"><Copy className="h-4 w-4" aria-hidden />Copy enquiry</button>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">If your email app does not open, copy the enquiry below and send it from your preferred email service.</p>
                  <p role="status" aria-live="polite" className="mt-3 text-sm font-medium text-blue">{copyStatus}</p>
                  <label htmlFor={`${formId}-draft`} className={`${labelClass} mt-5`}>Your enquiry</label>
                  <textarea id={`${formId}-draft`} value={draftText} readOnly rows={15} className={`${inputClass} resize-y font-mono text-xs leading-6`} />
                  <button type="button" onClick={() => { setDraft(null); setCopyStatus(""); requestAnimationFrame(() => formHeading.current?.focus()); }} className="mt-5 text-sm font-semibold text-blue underline underline-offset-4">Edit enquiry</button>
                </section>
              )}

              <form onSubmit={handleSubmit} className={draft ? "hidden" : "space-y-6"}>
                <div>
                  <h2 ref={formHeading} tabIndex={-1} className="font-heading text-xl font-bold text-navy outline-none">Tell us what you need</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">Fields marked * are required. We’ll prepare an email for you to review and send.</p>
                </div>
                {formError && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{formError}</p>}
                <fieldset>
                  <legend className={labelClass}>I’m enquiring about *</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {ENQUIRY_TYPES.map((type) => (
                      <label key={type.value} className="relative cursor-pointer">
                        <input className="peer sr-only" type="radio" name="enquiryType" value={type.value} checked={enquiryType === type.value} onChange={() => setEnquiryType(type.value)} />
                        <span className="block rounded-md border border-slate-300 px-2 py-3 text-center text-sm font-semibold text-slate-600 transition peer-checked:border-blue peer-checked:bg-blue/5 peer-checked:text-blue peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor={`${formId}-name`} className={labelClass}>Full name *</label><input id={`${formId}-name`} name="fullName" type="text" required maxLength={120} autoComplete="name" className={inputClass} /></div>
                  <div><label htmlFor={`${formId}-company`} className={labelClass}>Company name *</label><input id={`${formId}-company`} name="company" type="text" required maxLength={160} autoComplete="organization" className={inputClass} /></div>
                  <div><label htmlFor={`${formId}-email`} className={labelClass}>Email address *</label><input id={`${formId}-email`} name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} /></div>
                  <div><label htmlFor={`${formId}-phone`} className={labelClass}>Phone number</label><input id={`${formId}-phone`} name="phone" type="tel" maxLength={50} autoComplete="tel" className={inputClass} /></div>
                </div>
                <div className={needsServices ? "" : "hidden"}>
                  <label htmlFor={`${formId}-service`} className={labelClass}>Service required *</label>
                  <select id={`${formId}-service`} name="service" required={needsServices} disabled={!needsServices} defaultValue={initialService} className={inputClass}>
                    <option value="" disabled>Select a service area</option>
                    {SERVICE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    {customService && <option value={initialService}>{initialService}</option>}
                  </select>
                </div>
                <fieldset disabled={!needsProducts} className={needsProducts ? "space-y-4" : "hidden"}>
                  <legend className={`${labelClass} mb-3`}>Products required</legend>
                  <div><label htmlFor={`${formId}-category`} className={labelClass}>Product category (optional)</label><input id={`${formId}-category`} name="category" type="text" defaultValue={search.category ?? ""} maxLength={160} className={inputClass} /></div>
                  {productLines.map((line, index) => (
                    <div key={line.id} className="rounded-md border border-slate-200 bg-slate-50 p-4">
                      <div className="mb-3 flex items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Product {index + 1}</p>{productLines.length > 1 && <button type="button" onClick={() => setProductLines((lines) => lines.filter((item) => item.id !== line.id))} aria-label={`Remove product ${index + 1}`} className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-navy"><X className="h-4 w-4" aria-hidden /></button>}</div>
                      <label htmlFor={`${formId}-product-${line.id}`} className={labelClass}>Product name / description *</label>
                      <input id={`${formId}-product-${line.id}`} name={`product-${line.id}`} type="text" required={needsProducts} defaultValue={line.product ?? ""} maxLength={300} placeholder="e.g. Fire alarm control panel" className={inputClass} />
                      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_110px]">
                        <div><label htmlFor={`${formId}-sku-${line.id}`} className={labelClass}>Model / SKU (if known)</label><input id={`${formId}-sku-${line.id}`} name={`sku-${line.id}`} type="text" defaultValue={line.sku ?? ""} maxLength={100} className={inputClass} /></div>
                        <div><label htmlFor={`${formId}-quantity-${line.id}`} className={labelClass}>Quantity *</label><input id={`${formId}-quantity-${line.id}`} name={`quantity-${line.id}`} type="number" inputMode="numeric" min={1} step={1} required={needsProducts} defaultValue={line.quantity ?? 1} className={inputClass} /></div>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => { const id = nextProductId.current++; setProductLines((lines) => [...lines, { id, quantity: 1 }]); }} className="inline-flex items-center gap-2 text-sm font-semibold text-blue"><Plus className="h-4 w-4" aria-hidden />Add another product</button>
                </fieldset>
                <div><label htmlFor={`${formId}-location`} className={labelClass}>Project / delivery location</label><input id={`${formId}-location`} name="location" type="text" maxLength={200} placeholder="City and country" className={inputClass} /></div>
                <div>
                  <label htmlFor={`${formId}-details`} className={labelClass}>Requirements &amp; additional details {needsServices ? "*" : "(optional)"}</label>
                  <textarea id={`${formId}-details`} name="details" required={needsServices} maxLength={4000} rows={5} placeholder="Tell us about your scope, specifications, required delivery date or installation needs." className={`${inputClass} min-h-[130px] resize-y`} />
                </div>
                <button type="submit" className={primaryClass}>Prepare email enquiry <ArrowRight className="h-4 w-4" aria-hidden /></button>
                <p className="text-xs leading-6 text-slate-500">This form creates an email draft. Your enquiry reaches AMASPACE only after you send it from your email app. No payment is required here.</p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Screen>
  );
}
