import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { sanityClient } from "@/lib/sanity/client";
import "./home.css";

const projectHighlights = [
  {
    id: "bat-boiler", client: "British American Tobacco", title: "Smart boiler automation",
    discipline: "Industrial automation", image: "/projects/bat-hmi.webp",
    alt: "Siemens SIMATIC HMI showing the boiler process at the British American Tobacco project", position: "50% 46%",
    description: "Siemens PLC and HMI programming, automation integration, installation and commissioning for the smart boiler project.",
    scope: ["Siemens PLC programming", "HMI configuration", "Automation integration", "Installation and commissioning"],
  },
  {
    id: "anoh", client: "ANOH Gas Plant", title: "Control room & auxiliary room",
    discipline: "Critical environments", image: "/projects/anoh-control-room.webp",
    alt: "Electrical and control cabinets at the ANOH Gas Plant project", position: "50% 45%",
    description: "HVAC and precision cooling integration, together with installation and commissioning of fire detection and Novec 1230 suppression systems for the control room and field auxiliary room.",
    scope: ["HVAC and precision cooling integration", "Fire detection systems", "Novec 1230 fire suppression", "Installation and commissioning"],
  },
  {
    id: "miskay-accra", client: "Miskay · Accra, Ghana", title: "Integrated retail engineering",
    discipline: "Mechanical, electrical & security", image: "/projects/miskay-accra.webp",
    alt: "Miskay fashion store frontage in Accra during project works", position: "50% 55%",
    description: "Design, supply, installation and commissioning of HVAC, electrical systems, fire detection and alarm, CCTV and access control for Miskay in Accra, Ghana.",
    scope: ["HVAC and electrical systems", "Fire detection and alarm", "CCTV and access control", "Design through commissioning"],
  },
];
type ProjectHighlight = (typeof projectHighlights)[number];

export function HeroSection() {
  return (
    <section className="corporate-hero" aria-labelledby="home-title">
      <div className="container-site corporate-hero-grid">
        <div className="corporate-hero-copy">
          <p className="corporate-eyebrow"><span /> AMASPACE ENGINEERING SERVICES</p>
          <h1 id="home-title">Engineering<br />solutions.<br /><span>Quality products.</span></h1>
          <p className="corporate-hero-intro">Engineering services and technical product supply for buildings, industrial facilities and critical infrastructure.</p>
          <div className="corporate-hero-actions">
            <Link className="corporate-button corporate-button-primary" to="/services">Explore services <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link className="corporate-button corporate-button-outline" to="/products">Browse products <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
        </div>
        <figure className="corporate-hero-figure">
          <img src="/projects/bat-smart-boiler.webp" width="1600" height="1200" fetchPriority="high" alt="Boiler plant pipework and equipment at the British American Tobacco smart boiler project" />
          <figcaption><span>ENGINEERING IN PRACTICE</span><strong>Smart Boiler Automation</strong><span>British American Tobacco</span></figcaption>
        </figure>
      </div>
      <div className="container-site corporate-hero-foot"><p>From project requirements to installed systems.</p><a href="#our-business">Discover AMASPACE <ArrowDown size={16} aria-hidden="true" /></a></div>
    </section>
  );
}

export function BusinessDivisionsSection() {
  return (
    <section id="our-business" className="corporate-section corporate-divisions" aria-labelledby="business-title">
      <div className="container-site">
        <div className="corporate-section-heading">
          <div><p className="corporate-eyebrow">OUR BUSINESS</p><h2 id="business-title">Two divisions.<br />One engineering partner.</h2></div>
          <p>Technical expertise and the right equipment, brought together around your project.</p>
        </div>
        <div className="corporate-division-grid">
          <article className="corporate-division">
            <span className="corporate-section-number">01 / SERVICES</span>
            <h3>Engineering services</h3>
            <p>Design, installation, integration and commissioning across mechanical, electrical, fire protection, security and automation systems.</p>
            <ul><li>Mechanical & electrical systems</li><li>Fire protection & electronic security</li><li>Building controls & industrial automation</li></ul>
            <Link className="corporate-text-link" to="/services">Explore our services <ArrowRight size={20} aria-hidden="true" /></Link>
          </article>
          <article className="corporate-division">
            <span className="corporate-section-number">02 / PRODUCTS</span>
            <h3>Products for your project</h3>
            <p>Equipment, systems and components to support your specification. Review the catalogue and request a quotation from our team.</p>
            <ul><li>Fire detection & alarm equipment</li><li>Fire suppression systems & accessories</li><li>Controls & engineering components</li></ul>
            <Link className="corporate-text-link" to="/products">Explore our products <ArrowRight size={20} aria-hidden="true" /></Link>
          </article>
        </div>
      </div>
    </section>
  );
}

type CatalogueProduct = {
  _id: string; title: string; slug: string; productCode?: string;
  image: string; category: { title: string; slug: string };
};
const catalogueQuery = `*[_type == "product" && defined(slug.current) && defined(category->slug.current) && category->isActive == true && (!defined(category->parentCategory) || category->parentCategory->isActive == true) && (defined(productImage.asset) || defined(productImages[0].asset))] | order(featured desc, title asc)[0...80] {
  _id, title, "slug": slug.current, productCode,
  "image": coalesce(productImage.asset->url, productImages[0].asset->url),
  "category": category->{title, "slug": slug.current}
}`;
function selectCatalogueProducts(products: CatalogueProduct[]) {
  const chosen: CatalogueProduct[] = [];
  const categories = new Set<string>();
  const valid = products.filter((product) => product.title && product.slug && product.image && product.category?.slug);
  for (const product of valid) {
    if (!categories.has(product.category.slug)) { chosen.push(product); categories.add(product.category.slug); }
    if (chosen.length === 3) return chosen;
  }
  return [...chosen, ...valid.filter((product) => !chosen.some((item) => item._id === product._id))].slice(0, 3);
}
function CatalogueImage({ product }: { product: CatalogueProduct }) {
  const [failed, setFailed] = useState(false);
  return <div className="corporate-product-image">{failed ? <span>Product image unavailable</span> : <img src={`${product.image}?w=640&h=480&fit=max&auto=format`} alt={product.title} width="640" height="480" loading="lazy" onError={() => setFailed(true)} />}</div>;
}

export function ProductCatalogueSection() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["sanity", "home", "catalogue-highlights"],
    queryFn: () => sanityClient.fetch<CatalogueProduct[]>(catalogueQuery),
    staleTime: 5 * 60 * 1000, select: selectCatalogueProducts,
  });
  return (
    <section className="corporate-section corporate-catalogue" aria-labelledby="catalogue-title">
      <div className="container-site">
        <div className="corporate-section-heading">
          <div><p className="corporate-eyebrow">PRODUCT CATALOGUE</p><h2 id="catalogue-title">Specify with confidence.</h2></div>
          <Link className="corporate-text-link" to="/products">View all products <ArrowRight size={20} aria-hidden="true" /></Link>
        </div>
        <p className="corporate-section-intro">Explore technical details, then request a quotation for the products and quantities your project needs.</p>
        {isPending ? <div className="corporate-product-grid" aria-label="Loading product catalogue" aria-busy="true">{[1, 2, 3].map((item) => <div key={item} className="corporate-product-skeleton" />)}</div> : isError ? (
          <div className="corporate-catalogue-message" role="status"><p>The product selection could not be loaded.</p><button onClick={() => void refetch()} className="corporate-text-link">Try again <ArrowRight size={18} aria-hidden="true" /></button><Link to="/products">Browse the catalogue</Link></div>
        ) : data?.length ? (
          <div className="corporate-product-grid">{data.map((product) => (
            <article className="corporate-product" key={product._id}>
              <Link to="/products/$categorySlug/$productSlug" params={{ categorySlug: product.category.slug, productSlug: product.slug }} aria-label={`View ${product.title}`}><CatalogueImage product={product} /></Link>
              <div className="corporate-product-copy">
                <p className="corporate-card-label">{product.category.title}</p><h3><Link to="/products/$categorySlug/$productSlug" params={{ categorySlug: product.category.slug, productSlug: product.slug }}>{product.title}</Link></h3>
                {product.productCode ? <p className="corporate-product-code">Model: {product.productCode}</p> : null}
                <div className="corporate-product-actions"><Link to="/products/$categorySlug/$productSlug" params={{ categorySlug: product.category.slug, productSlug: product.slug }}>View details <ArrowUpRight size={16} aria-hidden="true" /></Link><Link to="/request-quote" search={{ type: "products", product: product.title, sku: product.productCode, category: product.category.title, quantity: 1 }}>Request quotation <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
              </div>
            </article>
          ))}</div>
        ) : <div className="corporate-catalogue-message"><p>Tell us which equipment you are looking for and our team can help with your enquiry.</p><Link className="corporate-text-link" to="/request-quote" search={{ type: "products" }}>Request a product quotation <ArrowRight size={18} aria-hidden="true" /></Link></div>}
      </div>
    </section>
  );
}

function ProjectDialog({ project, onClose }: { project: ProjectHighlight; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal(); document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  return (
    <dialog ref={dialog} className="corporate-project-dialog" aria-labelledby="project-dialog-title" onClose={() => { if (!dialog.current?.open) onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="corporate-dialog-content">
        <button className="corporate-dialog-close" onClick={onClose} aria-label="Close project details"><X size={22} /></button>
        <p className="corporate-eyebrow">{project.client}</p><h2 id="project-dialog-title">{project.title}</h2><p>{project.description}</p>
        <h3>AMASPACE scope</h3><ul>{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link className="corporate-button corporate-button-primary" to="/request-quote" search={{ type: "services", service: project.title }} onClick={onClose}>Discuss a similar project <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </dialog>
  );
}
export function FeaturedProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectHighlight | null>(null);
  return (
    <section className="corporate-section corporate-projects" aria-labelledby="projects-title">
      <div className="container-site">
        <div className="corporate-section-heading"><div><p className="corporate-eyebrow">SELECTED PROJECT EXPERIENCE</p><h2 id="projects-title">Engineering, put to work.</h2></div><Link className="corporate-text-link" to="/projects">Explore our projects <ArrowRight size={20} aria-hidden="true" /></Link></div>
        <div className="corporate-project-grid">{projectHighlights.map((project) => (
          <article className="corporate-project" key={project.id}>
            <button className="corporate-project-image" onClick={() => setSelectedProject(project)} aria-label={`View ${project.client}: ${project.title}`}><img src={project.image} alt={project.alt} style={{ objectPosition: project.position }} width="800" height="600" loading="lazy" /><span><ArrowUpRight size={22} aria-hidden="true" /></span></button>
            <p className="corporate-card-label">{project.discipline}</p><h3><button onClick={() => setSelectedProject(project)}>{project.title}</button></h3><p className="corporate-project-client">{project.client}</p><button className="corporate-text-link" onClick={() => setSelectedProject(project)}>Project scope <ArrowRight size={18} aria-hidden="true" /></button>
          </article>
        ))}</div>
      </div>
      {selectedProject ? <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
    </section>
  );
}

const specialistSolutions = [
  { title: "Building management systems", text: "Integration of building systems for coordinated monitoring and control, with project experience installing Siemens Desigo CC.", service: "Building Management System / Siemens Desigo CC" },
  { title: "Industrial automation", text: "Siemens PLC and HMI programming, automation integration, installation and commissioning for industrial applications.", service: "Siemens PLC/HMI automation" },
  { title: "Critical environments & data centre MEP", text: "Precision cooling and fire protection experience in oil and gas control rooms and electrical equipment rooms. We are developing our data centre MEP offering around these capabilities.", service: "Critical environments / data centre MEP" },
];
export function SpecializedSolutionsSection() {
  return (
    <section className="corporate-section corporate-specialists" aria-labelledby="specialist-title">
      <div className="container-site corporate-specialist-grid">
        <div><p className="corporate-eyebrow">SPECIALIST CAPABILITIES</p><h2 id="specialist-title">Connected systems.<br />Considered solutions.</h2><p className="corporate-specialist-intro">From a single control system to an integrated technical environment, our focus is on your application.</p><Link className="corporate-text-link" to="/services">Discover our capabilities <ArrowRight size={20} aria-hidden="true" /></Link></div>
        <div className="corporate-accordions">{specialistSolutions.map((solution, index) => <details key={solution.title} name="specialist-solutions" open={index === 0}><summary><span className="corporate-accordion-number">0{index + 1}</span><h3>{solution.title}</h3><Plus size={21} aria-hidden="true" /></summary><div className="corporate-accordion-content"><p>{solution.text}</p><Link className="corporate-text-link" to="/request-quote" search={{ type: "services", service: solution.service }}>Discuss your requirements <ArrowRight size={17} aria-hidden="true" /></Link></div></details>)}</div>
      </div>
    </section>
  );
}
export function HomeEnquirySection() {
  return <section className="corporate-enquiry" aria-labelledby="enquiry-title"><div className="container-site corporate-enquiry-grid"><div><p className="corporate-eyebrow">LET’S TALK ABOUT YOUR PROJECT</p><h2 id="enquiry-title">Tell us what<br />your project needs.</h2><p>Engineering services, equipment supply or both.<br />Start a conversation with AMASPACE.</p></div><Link className="corporate-button corporate-button-white" to="/request-quote">Request a quotation <ArrowUpRight size={20} aria-hidden="true" /></Link></div></section>;
}
