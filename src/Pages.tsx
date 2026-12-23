import { useEffect, useRef, useState, type FormEvent } from "react";

export type PageKey = "about-us" | "collections" | "products" | "services" | "blog" | "contact-us";

const pageContent: Record<
  PageKey,
  { title: string; accent: string; intro: string; image: string; eyebrow: string }
> = {
  "about-us": {
    title: "A passion for quality",
    accent: "and unlimited choice.",
    intro:
      "Established in 2000, Options Unlimited is an Indian flooring importer and distributor offering carefully selected interior and exterior wood solutions.",
    image: "/assets/interior-light.jpg",
    eyebrow: "About us",
  },
  collections: {
    title: "Curated surfaces",
    accent: "for every space.",
    intro:
      "Explore our flooring and exterior collections, with each range selected for quality, character and architectural performance.",
    image: "/assets/interior-light.jpg",
    eyebrow: "Collections",
  },
  products: {
    title: "Explore flooring",
    accent: "and exterior surfaces.",
    intro:
      "Discover engineered floors, hardwood, laminates, exterior woods, WPC cladding and decks, aluminium cladding and more.",
    image: "/assets/interior-dark.jpg",
    eyebrow: "Products",
  },
  services: {
    title: "Professional floor",
    accent: "restoration & care.",
    intro:
      "Restore, protect and maintain natural wood floors with our trained team and Swedish tools and products.",
    image: "/assets/exterior-deck.jpg",
    eyebrow: "Services",
  },
  blog: {
    title: "Stories, ideas",
    accent: "and floor knowledge.",
    intro:
      "Explore practical articles on engineered flooring, furniture projects and Options Unlimited’s recent work.",
    image: "/assets/exterior-cladding.jpg",
    eyebrow: "Blog",
  },
  "contact-us": {
    title: "We love referrals",
    accent: "and recommendations.",
    intro:
      "Visit the showroom or studio, or call and email our team to discuss flooring and exterior surface requirements.",
    image: "/assets/interior-light.jpg",
    eyebrow: "Contact us",
  },
};

const navigation = [
  ["Home", "/"],
  ["About Us", "/about-us"],
  ["Collections", "/collections"],
  ["Services", "/services"],
  ["Blog", "/blog"],
  ["Contact Us", "/contact-us"],
];

function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h15M14 7l5 5-5 5" />
    </svg>
  );
}

function PageHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header page-header">
      <a href="/" className="logo" aria-label="Options Unlimited home">
        <img className="logo-img" src="/assets/logo.png" alt="Options Unlimited" />
      </a>
      <nav
        className={menuOpen ? "nav page-nav open" : "nav page-nav"}
        aria-label="Primary navigation"
      >
        {navigation.map(([label, href]) => (
          <a
            key={label}
            href={href}
            aria-current={window.location.pathname === href ? "page" : undefined}
          >
            {label}
          </a>
        ))}
        <a className="mobile-phone" href="tel:+919090488848">
          +91 909 048 8848
        </a>
      </nav>
      {menuOpen && (
        <button
          className="page-nav-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        />
      )}
      <div className="header-actions">
        <a href="tel:+919090488848">
          <span>Talk to an expert</span>+91 909 048 8848
        </a>
        <button
          className="menu-button page-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? <path d="m5 5 14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}

function PageFooter() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="/" className="logo footer-logo" aria-label="Options Unlimited home">
            <img className="logo-img" src="/assets/logo-white.png" alt="Options Unlimited" />
          </a>
          <p>Premium wooden flooring and exterior solutions, defined by craftsmanship, quality and unlimited choice.</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          {navigation.slice(1).map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>
        <div className="footer-contact">
          <h3>Contact</h3>
          <a href="tel:+919090488848">+91 909 048 8848</a>
          <a href="mailto:info@theoptionsunlimited.com">info@theoptionsunlimited.com</a>
          <address>
            Showroom: 109, 1st Floor, Grand Mall,
            <br />
            Sector 28, DLF Phase 1,
            <br />
            Gurgaon, Haryana – 122002
          </address>
        </div>
        <div className="footer-enquire">
          <span>Have a project in mind?</span>
          <h3>
            Let’s create something
            <br />
            <em>exceptional.</em>
          </h3>
          <a href="/contact-us" aria-label="Contact us"><Arrow /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Options Unlimited. All rights reserved.</span>
        <span>Premium floors. Remarkable spaces.</span>
      </div>
    </footer>
  );
}

function PageHero({ page }: { page: PageKey }) {
  const content = pageContent[page];

  if (page === "about-us") {
    return (
      <section className="about-hero" style={{ backgroundImage: 'url("/assets/interior-light.jpg")' }}>
        <div className="about-hero-shade" />
        <div className="about-hero-copy">
          <div className="eyebrow light"><span /> A little about us</div>
          <p className="about-hero-kicker">Quality that feels like <em>home.</em></p>
          <h1>Building possibilities through quality, craftsmanship and timeless surfaces <em>since 2000.</em></h1>
          <a className="about-hero-link" href="#our-journey">Discover our story <Arrow /></a>
        </div>
        <div className="about-hero-index"><span>01</span><i /><span>Our story</span></div>
        <a className="about-scroll" href="#our-journey" aria-label="Scroll to our story"><span />Scroll</a>
      </section>
    );
  }

  return (
    <section className="inner-hero" style={{ backgroundImage: `url("${content.image}")` }}>
      <div className="inner-hero-shade" />
      <div className="inner-hero-copy">
        <div className="eyebrow light"><span /> {content.eyebrow}</div>
        <h1>{content.title}<br /><em>{content.accent}</em></h1>
        <p>{content.intro}</p>
      </div>
      <div className="inner-hero-note">Options Unlimited <i /> Gurgaon, India</div>
    </section>
  );
}

function AboutContent() {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="our-journey" className="section about-journey">
        <div className="about-journey-heading about-reveal">
          <div className="eyebrow"><span /> Our journey</div>
          <h2>More than flooring.<br /><em>A world of possibilities.</em></h2>
        </div>
        <div className="about-journey-copy about-reveal">
          <p className="about-lead">The name of Options Unlimited is a synonym for fulfilling your dreams.</p>
          <p>Established in 2000, we are an importer and distributor of flooring in India. Our range includes outdoor wood from Brazil, Weathertex cladding from Australia, exotic and engineered floors and laminates from Belgium and Europe, and other selected wood products.</p>
          <p>We combine a wide product range with outstanding technical knowledge, dedicated sales support and close work with acclaimed architects and interior designers.</p>
          <a className="editorial-link" href="/products">Discover our world <Arrow size={16} /></a>
        </div>
        <div className="about-journey-media about-reveal">
          <img src="/assets/interior-dark.jpg" alt="Premium wooden flooring in a refined architectural interior" />
          <span>Established 2000 <i /> India</span>
        </div>
      </section>

      <section className="about-philosophy">
        <div className="about-philosophy-intro about-reveal">
          <div className="eyebrow light"><span /> What guides us</div>
          <h2>Quality as our signature.<br /><em>Choice as our promise.</em></h2>
          <p>We focus on finest-quality hardwood, engineered wood, outdoor wood and laminate, quick deliveries and workmanship that does justice to every product.</p>
        </div>
        <div className="about-stat-row about-reveal">
          <div><strong>2000</strong><span>Established in India</span></div>
          <div><strong>4</strong><span>Specialist team leads</span></div>
          <div><strong>∞</strong><span>Possibilities to explore</span></div>
        </div>
      </section>

      <section className="section about-team">
        <div className="section-intro about-reveal">
          <div><div className="eyebrow"><span /> Meet the team</div><h2>The people behind <em>the spaces.</em></h2></div>
          <p>Dedicated leadership across administration, marketing and renovation, working together to bring the right flooring and exterior solutions to every project.</p>
        </div>
        <div className="about-team-grid">
          <article className="team-card about-reveal">
            <div className="team-photo"><img src="https://www.theoptionsunlimited.com/wp-content/uploads/2021/09/manish.jpg" alt="Manish Gulati" /></div>
            <div><span>C.E.O.</span><h3>Manish Gulati</h3></div>
          </article>
          <article className="team-card about-reveal">
            <div className="team-photo"><img src="https://www.theoptionsunlimited.com/wp-content/uploads/2021/09/Ms.-Gulati.jpg" alt="Jyoti Gulati" /></div>
            <div><span>Administration Head</span><h3>Jyoti Gulati</h3></div>
          </article>
          <article className="team-card about-reveal">
            <div className="team-photo"><img src="https://www.theoptionsunlimited.com/wp-content/uploads/2021/09/nitin.jpg" alt="Nitin Batra" /></div>
            <div><span>Marketing Manager</span><h3>Nitin Batra</h3></div>
          </article>
          <article className="team-card about-reveal">
            <div className="team-photo"><img src="https://www.theoptionsunlimited.com/wp-content/uploads/2021/09/rohit-1.jpg" alt="Rohit Pal" /></div>
            <div><span>Renovation Department</span><h3>Rohit Pal</h3></div>
          </article>
        </div>
      </section>

      <section className="about-surfaces">
        <div className="about-surfaces-heading about-reveal">
          <div className="eyebrow"><span /> Our world of surfaces</div>
          <h2>Spaces begin with <em>a vision.</em></h2>
          <p>Explore the craftsmanship, material range and project approach behind Options Unlimited.</p>
        </div>
        <div className="about-gallery">
          <figure className="about-gallery-main about-reveal"><img src="/assets/interior-light.jpg" alt="Premium hardwood flooring in a luxury interior" /><figcaption>Premium hardwood</figcaption></figure>
          <figure className="about-gallery-top about-reveal"><img src="/assets/exterior-deck.jpg" alt="Outdoor wooden decking" /><figcaption>Outdoor decking</figcaption></figure>
          <figure className="about-gallery-bottom about-reveal"><img src="/assets/exterior-cladding.jpg" alt="Architectural exterior cladding" /><figcaption>Exterior cladding</figcaption></figure>
        </div>
        <a className="editorial-link about-surfaces-link" href="/products">Explore our world <Arrow size={16} /></a>
      </section>

      <section className="about-closing" style={{ backgroundImage: 'url("/assets/architecture-grid.png")' }}>
        <div className="about-closing-shade" />
        <div className="about-closing-copy about-reveal">
          <div className="eyebrow light"><span /> Begin a project</div>
          <h2>Let&apos;s bring your vision <em>to life.</em></h2>
          <p>Looking for the right surface for your next project? Our team is here to help you explore the possibilities.</p>
          <a className="button light-button" href="/contact-us">Get in touch <Arrow /></a>
        </div>
      </section>
    </>
  );
}

export const products = [
  {
    slug: "bole-floor",
    name: "Bole Floor",
    category: "Engineered Floors",
    image: "/assets/product-1.jpg",
    description: "Bole Floor Curve 8 Collection, featuring curved smoked European oak planks manufactured in Denmark.",
    specs: [
      ["Finish", "Curved planks"],
      ["Wood species", "Smoked European Oak"],
      ["Manufacture", "Made in Denmark"],
      ["Size", "1800 × 260 × 12 mm"],
    ],
  },
  {
    slug: "metallic-classic-bronze-h8",
    name: "Metallic Collection – Classic Bronze H8",
    category: "Engineered Floors",
    image: "/assets/product-2.jpg",
    description: "An engineered European oak floor from the Woodwalk Metallic Collection, with a classic bronze finish and click-lock system.",
    specs: [
      ["Wood species", "European Oak"],
      ["Type", "Engineered floor"],
      ["Lock system", "Click lock"],
      ["Size", "2200 × 220 × 15/4 mm"],
      ["Coverage", "31.25 sq.ft. per box"],
    ],
  },
  { slug: "metallic-precious-silver-d8", name: "Metallic Collection – Precious Silver D8", category: "Engineered Floors", image: "/assets/product-3.jpg" },
  { slug: "metallic-rustic-copper-g8", name: "Metallic Collection – Rustic Copper G8", category: "Engineered Floors", image: "/assets/product-4.jpg" },
  { slug: "metallic-rich-bronze-a8", name: "Metallic Collection – Rich Bronze A8", category: "Engineered Floors", image: "/assets/product-5.jpg" },
  { slug: "rectangle-square-oak-mixed-brown", name: "Rectangle Square – Oak Mixed Brown", category: "Engineered Floors", image: "/assets/interior-dark.jpg" },
  { slug: "rectangle-square-oak-mixed-natural", name: "Rectangle Square – Oak Mixed Natural", category: "Engineered Floors", image: "/assets/interior-light.jpg" },
  { slug: "rectangle-square-oak-mink-grey", name: "Rectangle Square – Oak Mink Grey", category: "Engineered Floors", image: "/assets/products-grid.png" },
  { slug: "wood-art-merbau", name: "Wood Art – Merbau", category: "Engineered Floors", image: "/assets/architecture-grid.png" },
  {
    slug: "wood-art-american-walnut-brushed",
    name: "Wood Art – American Walnut Brushed",
    category: "Engineered Floors",
    image: "/assets/product-1.jpg",
    description: "Brushed American walnut engineered flooring from the Wood Art Collection, supplied with a click-lock system.",
    specs: [
      ["Wood species", "American Walnut"],
      ["Type", "Engineered floor"],
      ["Lock system", "Click lock"],
      ["Size", "1900 × 190 × 15/3 mm"],
      ["Coverage", "23.32 sq.ft. per box"],
    ],
  },
  { slug: "wood-art-ash-jasan", name: "Wood Art – Ash Jasan", category: "Engineered Floors", image: "/assets/product-2.jpg" },
  { slug: "wood-art-kaya-kuku", name: "Wood Art – Kaya Kuku", category: "Engineered Floors", image: "/assets/product-3.jpg" },
  { slug: "wood-art-oak-brown", name: "Wood Art – Oak Brown", category: "Engineered Floors", image: "/assets/product-4.jpg" },
  { slug: "wood-art-oak-carbonised-dark", name: "Wood Art – Oak Carbonised Dark", category: "Engineered Floors", image: "/assets/product-5.jpg" },
  { slug: "wood-art-oak-carbonised-light", name: "Wood Art – Oak Carbonised Light", category: "Engineered Floors", image: "/assets/interior-light.jpg" },
  { slug: "wood-art-oak-castle-grey", name: "Wood Art – Oak Castle Grey", category: "Engineered Floors", image: "/assets/interior-dark.jpg" },
  { slug: "american-walnut-hardwood", name: "American Walnut Hardwood", category: "Hardwood Floors", image: "/assets/interior-dark.jpg" },
  { slug: "bamboo-solid-wood", name: "Bamboo Solid Wood", category: "Hardwood Floors", image: "/assets/interior-light.jpg" },
  { slug: "ipe-exterior-wood", name: "IPE Exterior Wood", category: "Hardwood Floors", image: "/assets/exterior-deck.jpg" },
  { slug: "thermo-pine-exterior-wood", name: "Thermo Pine Exterior Wood", category: "Hardwood Floors", image: "/assets/exterior-cladding.jpg" },
  { slug: "balterio-laminate-flooring", name: "Balterio Laminate Flooring", category: "Laminate Floors", image: "/assets/products-grid.png" },
  { slug: "laminate-flooring-classic", name: "Laminate Flooring – Classic Range", category: "Laminate Floors", image: "/assets/interior-light.jpg" },
  {
    slug: "wpc-cladding",
    name: "WPC Cladding",
    category: "Exterior / WPC",
    image: "/assets/exterior-cladding.jpg",
    description: "Low-maintenance co-extruded WPC exterior cladding with anti-UV protection, matching starter profiles and outside corners.",
    specs: [
      ["Size", "2400 × 213 × 25 mm"],
      ["Coverage", "33.10 sq.ft. per box"],
      ["Coverage", "5.52 sq.ft. per plank"],
      ["Pack", "6 planks per box"],
      ["Emission", "EO formaldehyde emission"],
      ["Certification", "SGS test certified"],
      ["Material", "100% recyclable and eco-friendly"],
    ],
  },
  {
    slug: "wpc-decks",
    name: "WPC Decks",
    category: "Exterior / WPC",
    image: "/assets/exterior-deck.jpg",
    description: "WPC decking with a natural texture and groove finish, designed for an invisible installation system over an aluminium substructure.",
    specs: [
      ["Size", "25 × 140 × 2400 mm"],
      ["Finish", "Natural texture / grooves"],
      ["Weight", "2.80 kg per metre"],
      ["Substructure", "Aluminium"],
      ["Installation", "Invisible technology"],
      ["Fixing", "Stainless steel powder-coated screw system"],
    ],
  },
];

function ProductsContent() {
  return (
    <>
      <section className="section inner-products">
        <div className="section-intro">
          <div><div className="eyebrow"><span /> Complete catalogue</div><h2>All <em>products</em></h2></div>
          <p>Browse the complete range of flooring and exterior products available from Options Unlimited.</p>
        </div>
        <div className="product-toolbar">
          <span>{products.length} products</span>
        </div>
        <div className="inner-product-grid">
          {products.map((item) => (
            <a className="inner-product" href={`/products/${item.slug}`} key={item.name} aria-label={`View ${item.name}`}>
              <div className="inner-product-image">
                <img src={item.image} alt={item.name} />
                <span>View product <Arrow size={16} /></span>
              </div>
              <div className="inner-product-meta">
                <div className="eyebrow"><span /> {item.category}</div>
                <h3>{item.name}</h3>
                <div className="inner-product-bottom">
                  <span>Available on enquiry</span>
                  <span className="inner-product-arrow" aria-hidden="true"><Arrow size={16} /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="inner-cta">
        <div className="eyebrow light"><span /> Need a little direction?</div>
        <h2>Let’s find the surface that feels <em>right.</em></h2>
        <a className="button light-button" href="/contact-us">Talk to a specialist <Arrow /></a>
      </section>
    </>
  );
}

const services = [
  ["01", "Scratch removal", "Remove scratches from old natural wood floors and restore their appearance using Swedish machines and products."],
  ["02", "Colour restoration", "Change the colour of an existing natural wood floor to give it a renewed and cohesive finish."],
  ["03", "Professional cleaning", "Clean wooden floors with professional Bona power scrubber equipment and a trained handling team."],
  ["04", "Deck & cladding care", "Oil and maintain exterior wooden decks and cladding to protect them and restore their character."],
  ["05", "Maintenance products", "Choose appropriate wooden flooring maintenance products for ongoing care and protection."],
];

const pastProjects = [
  "Hotel ITC Grand Bharat, Manesar",
  "Prakriti Farm, New Delhi",
  "Nirvana Country, Gurugram",
  "Hyatt Hotel, New Delhi",
  "Prithvi Raj, New Delhi",
  "Model Town, New Delhi",
  "Baani Group, Gurugram",
  "China Town Restaurant, Gurugram",
  "Leela Hotel, Karkardooma",
  "Niti Bagh, New Delhi",
  "Apple Store, Bengaluru",
  "Kailash Colony, New Delhi",
  "Taj Falaknuma Palace, Hyderabad",
  "The Oberoi Amarvilas, Agra",
];

function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const update = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };
  return (
    <section className="section" style={{ background: "#f5f1ea" }}>
      <div className="section-intro">
        <div><div className="eyebrow"><span /> THE TRANSFORMATION</div><h2>See the Beauty of <em>Restoration.</em></h2></div>
        <p>From worn and weathered surfaces to beautifully restored floors. Discover the difference professional flooring care can make.</p>
      </div>
      <div
        ref={containerRef}
        style={{ position: "relative", width: "100%", height: "min(480px, 60vw)", minHeight: 260, overflow: "hidden", cursor: "ew-resize", userSelect: "none" }}
        onPointerDown={(e) => { dragging.current = true; (e.target as HTMLElement).setPointerCapture(e.pointerId); update(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
      >
        <img src="/assets/interior-dark.jpg" alt="before" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src="https://static.wixstatic.com/media/9ebeba_130bcd8cc2dc4cfaafb4c287c372b951~mv2.jpg/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/9ebeba_130bcd8cc2dc4cfaafb4c287c372b951~mv2.jpg?utm_source=chatgpt.com" alt="after" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <span style={{ position: "absolute", left: 16, top: 16, background: "rgba(0,0,0,.5)", color: "#fff", padding: "4px 10px", borderRadius: 4, fontSize: 12 }}>BEFORE</span>
        <span style={{ position: "absolute", right: 16, top: 16, background: "rgba(0,0,0,.5)", color: "#fff", padding: "4px 10px", borderRadius: 4, fontSize: 12 }}>AFTER</span>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 2, background: "#b8965a", transform: "translateX(-50%)" }} />
      </div>
    </section>
  );
}

function ServicesContent() {
  return (
    <>
      <BeforeAfterSlider />
      <section className="section inner-services">
        <div className="section-intro">
          <div><div className="eyebrow"><span /> Here when you need us</div><h2>Expertise at <em>every step.</em></h2></div>
          <p>Good results begin with the right advice. We help you navigate decisions from first ideas through installation and ongoing care.</p>
        </div>
        <div className="inner-service-list">
          {services.map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span><div><h3>{title}</h3><p>{text}</p></div>
              <a href="/contact-us" aria-label={`Ask us about ${title}`}><Arrow /></a>
            </article>
          ))}
        </div>
        <div className="inner-restoration-callout">
          <div><div className="eyebrow"><span /> Free demo</div><h3>Restore old wood flooring</h3></div>
          <p>Call our trained flooring restoration team for a free demo at your home, office or hotel.</p>
          <a href="tel:+919810072116">+91 981 007 2116 <Arrow size={16} /></a>
        </div>
      </section>
      <section className="section inner-projects">
        <div className="section-intro">
          <div><div className="eyebrow"><span /> Past projects</div><h2>Spaces we have <em>worked on.</em></h2></div>
          <p>From hotels and restaurants to residences and retail, our team has delivered floor and exterior restoration work across India.</p>
        </div>
        <div className="inner-project-grid">
          {pastProjects.map((project, index) => (
            <div key={project}><span>0{index + 1}</span><strong>{project}</strong></div>
          ))}
        </div>
      </section>
      <section className="inner-service-photo">
        <div className="eyebrow light"><span /> A considered approach</div>
        <h2>Made to suit your space, <em>not the other way around.</em></h2>
        <p>Every project is different. Let’s talk through yours.</p>
        <a className="button light-button" href="/contact-us">Start a conversation <Arrow /></a>
      </section>
    </>
  );
}

const articles = [
  { category: "Flooring", title: "Why are engineered floors more feasible than hardwood floors?", summary: "A practical look at the advantages and considerations of engineered floor construction.", image: "/assets/interior-dark.jpg", href: "https://www.theoptionsunlimited.com/2020/01/01/why-are-engineered-floors-more-feasible-than-hardwood-floors/" },
  { category: "Events", title: "The Options Unlimited Participation in ACETECH 2015", summary: "A glimpse of Options Unlimited’s participation at ACETECH 2015, Pragati Maidan.", image: "/assets/exterior-deck.jpg", href: "https://www.theoptionsunlimited.com/2020/01/01/the-options-unlimited-participation-in-acetech-2015-pragati-madan/" },
  { category: "DIY", title: "Modern Farmhouse Bed Frame", summary: "An inspired farmhouse furniture project shared in the Options Unlimited journal.", image: "/assets/exterior-cladding.jpg", href: "https://www.theoptionsunlimited.com/2021/10/12/modern-farmhouse-bed-frame/" },
  { category: "DIY", title: "2×4 Modern Adirondack Chair", summary: "A modern outdoor chair project and plan from the Options Unlimited blog.", image: "/assets/interior-light.jpg", href: "https://www.theoptionsunlimited.com/2021/10/12/2x4-modern-adirondack-chair/" },
  { category: "DIY", title: "Farmhouse Table – Updated Pocket Hole Plans", summary: "Updated pocket-hole plans for a modern farmhouse table.", image: "/assets/interior-dark.jpg", href: "https://www.theoptionsunlimited.com/2021/10/12/farmhouse-table-updated-pocket-hole-plans/" },
];

function BlogContent() {
  return (
    <section className="section inner-blog">
      <div className="section-intro">
        <div><div className="eyebrow"><span /> The Options journal</div><h2>Notes on living <em>well.</em></h2></div>
        <p>Ideas, guidance and inspiration for choosing, enjoying and caring for beautiful surfaces.</p>
      </div>
      <div className="inner-blog-grid">
        {articles.map((article, index) => (
          <article className="blog-card" key={article.title}>
            <div className="blog-image"><img src={article.image} alt="" /><span>0{index + 1}</span></div>
            <div className="blog-meta"><span>{article.category}</span><i /><span>Options journal</span></div>
            <h3>{article.title}</h3><p>{article.summary}</p>
            <a className="text-link" href={article.href} target="_blank" rel="noreferrer">Read article <Arrow size={16} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactContent() {
  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone") || "Not provided"}\nProject: ${form.get("project")}`,
    );
    window.location.href = `mailto:info@theoptionsunlimited.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section inner-contact">
      <div className="inner-contact-mobile-copy">
        <div className="eyebrow"><span /> We’d love to hear from you</div>
        <h2>Tell us about <em>your project.</em></h2>
        <p>Share a few details and our team will be in touch to help you explore the possibilities.</p>
      </div>
      <form className="inner-contact-form" onSubmit={submitEnquiry}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Tell us about your project<textarea name="project" rows={4} required /></label>
        <button className="button dark-button" type="submit">Send an enquiry <Arrow /></button>
        <small>Submitting opens your email app with your enquiry ready to send.</small>
      </form>
      <div className="inner-contact-copy">
        <div className="eyebrow"><span /> We’d love to hear from you</div>
        <h2>Tell us about <em>your project.</em></h2>
        <p>Share a few details and our team will be in touch to help you explore the possibilities.</p>
        <div className="inner-contact-details">
          <a href="tel:+919090488848"><span>Call us</span>+91 909 048 8848</a>
          <a href="mailto:info@theoptionsunlimited.com"><span>Email us</span>info@theoptionsunlimited.com</a>
          <div><span>Visit the showroom</span>109, 1st Floor, Grand Mall,<br />Sector 28, DLF Phase 1,<br />Gurgaon, Haryana – 122002</div>
          <div><span>Visit the studio</span>J 1092, Basement, Palam Vihar,<br />Gurgaon – 122017</div>
          <div><span>Opening hours</span>Monday – Saturday<br />10:30 AM – 6:30 PM</div>
        </div>
      </div>
    </section>
  );
}

export function ProductDetailPage({ slug }: { slug: string }) {
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="site interior-site">
        <PageHeader />
        <main className="product-detail-not-found">
          <div className="eyebrow"><span /> Product not found</div>
          <h1>This product is no longer available.</h1>
          <a className="button dark-button" href="/products">Back to products <Arrow /></a>
        </main>
        <PageFooter />
      </div>
    );
  }

  const categoryProducts = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);

  return (
    <div className="site interior-site">
      <PageHeader />
      <main>
        <section className="product-detail">
          <div className="product-detail-breadcrumb">
            <a href="/products">Products</a><span>/</span><span>{product.category}</span><span>/</span><b>{product.name}</b>
          </div>
          <div className="product-detail-grid">
            <div className="product-detail-gallery">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-detail-copy">
              <div className="eyebrow"><span /> {product.category}</div>
              <h1>{product.name}</h1>
              <p className="product-detail-lead">
                {"description" in product
                  ? product.description
                  : `A product from the ${product.category} range. Enquire with our team for the available finish, format and specifications.`}
              </p>
              <dl className="product-specs">
                <div><dt>Category</dt><dd>{product.category}</dd></div>
                {"specs" in product && product.specs
                  ? product.specs.map(([label, value]) => (
                      <div key={`${label}-${value}`}><dt>{label}</dt><dd>{value}</dd></div>
                    ))
                  : <><div><dt>Availability</dt><dd>Available on enquiry</dd></div><div><dt>Finish</dt><dd>Options available</dd></div></>}
              </dl>
              <div className="product-detail-actions">
                <a className="button dark-button" href={`/contact-us?product=${encodeURIComponent(product.name)}`}>Enquire about this product <Arrow /></a>
                <a className="product-call-link" href="tel:+919090488848">Call +91 909 048 8848</a>
              </div>
            </div>
          </div>
        </section>
        {categoryProducts.length > 0 && (
          <section className="section product-related">
            <div className="section-intro">
              <div><div className="eyebrow"><span /> You may also like</div><h2>Related <em>products</em></h2></div>
              <a className="text-link" href="/products">View all <Arrow size={16} /></a>
            </div>
            <div className="inner-product-grid">
              {categoryProducts.map((item) => (
                <a className="inner-product related-product" href={`/products/${item.slug}`} key={item.slug} aria-label={`Explore ${item.name}`}>
                  <div className="inner-product-image">
                    <img src={item.image} alt={item.name} />
                    <span>View product <Arrow size={16} /></span>
                  </div>
                  <div className="inner-product-meta">
                    <div className="eyebrow"><span /> {item.category}</div>
                    <h3>{item.name}</h3>
                    <div className="inner-product-bottom"><span>Explore Product</span><span className="inner-product-arrow" aria-hidden="true"><Arrow size={16} /></span></div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <PageFooter />
    </div>
  );
}

const collections = [
  { slug: "engineered-floors", name: "Engineered Floors", detail: "Natural wood character in carefully constructed engineered formats.", image: "/assets/interior-light.jpg", category: "Engineered Floors" },
  { slug: "hardwood-floors", name: "Hardwood Floors", detail: "Classic hardwood selections for warm, distinctive interiors.", image: "/assets/interior-dark.jpg", category: "Hardwood Floors" },
  { slug: "laminate-floors", name: "Laminate Floors", detail: "Versatile laminate surfaces for homes and commercial spaces.", image: "/assets/products-grid.png", category: "Laminate Floors" },
  { slug: "exterior-wpc", name: "Exterior / WPC", detail: "WPC cladding and deck surfaces for modern exterior applications.", image: "/assets/exterior-deck.jpg", category: "Exterior / WPC" },
];

function CollectionsContent() {
  return (
    <section className="section inner-products">
      <div className="section-intro">
        <div><div className="eyebrow"><span /> Shop by collection</div><h2>Our <em>collections</em></h2></div>
        <p>Explore each collection and find the surfaces suited to your interior or exterior project.</p>
      </div>
      <div className="inner-collection-grid">
        {collections.map((item, index) => (
          <a className="inner-collection" href={`/collections/${item.slug}`} key={item.slug} aria-label={`Explore ${item.name}`}>
            <div className="inner-collection-image">
              <img src={item.image} alt={`${item.name} collection`} />
              <span>0{index + 1} <Arrow size={16} /></span>
            </div>
            <div className="eyebrow"><span /> Collection</div>
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
            <span className="text-link">Explore collection <Arrow size={16} /></span>
          </a>
        ))}
      </div>
      <a className="button dark-button collection-all-button" href="/products">View All Products <Arrow /></a>
    </section>
  );
}

export function CollectionDetailPage({ slug }: { slug: string }) {
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) {
    return (
      <div className="site interior-site">
        <PageHeader />
        <main className="product-detail-not-found">
          <div className="eyebrow"><span /> Collection not found</div>
          <h1>This collection is unavailable.</h1>
          <a className="button dark-button" href="/collections">Back to collections <Arrow /></a>
        </main>
        <PageFooter />
      </div>
    );
  }

  const collectionProducts = products.filter((item) => item.category === collection.category);
  return (
    <div className="site interior-site">
      <PageHeader />
      <main>
        <section className="inner-hero" style={{ backgroundImage: `url("${collection.image}")` }}>
          <div className="inner-hero-shade" />
          <div className="inner-hero-copy">
            <div className="eyebrow light"><span /> Collection</div>
            <h1>{collection.name}</h1>
            <p>{collection.detail}</p>
          </div>
        </section>
        <section className="section inner-products">
          <div className="section-intro">
            <div><div className="eyebrow"><span /> In this collection</div><h2>{collection.name}</h2></div>
            <span>{collectionProducts.length} products</span>
          </div>
          {collectionProducts.length > 0 ? (
            <div className="inner-product-grid">
              {collectionProducts.map((item) => (
                <a className="inner-product" href={`/products/${item.slug}`} key={item.slug} aria-label={`View ${item.name}`}>
                  <div className="inner-product-image"><img src={item.image} alt={item.name} /><span>View product <Arrow size={16} /></span></div>
                  <div className="inner-product-meta"><div className="eyebrow"><span /> {item.category}</div><h3>{item.name}</h3><div className="inner-product-bottom"><span>Available on enquiry</span><span className="inner-product-arrow" aria-hidden="true"><Arrow size={16} /></span></div></div>
                </a>
              ))}
            </div>
          ) : (
            <div className="product-empty">
              <span>Collection update</span>
              <h3>No products are currently listed in this collection.</h3>
              <p>View the complete catalogue or contact our team for current availability.</p>
              <a className="button dark-button" href="/products">View All Products <Arrow /></a>
            </div>
          )}
        </section>
      </main>
      <PageFooter />
    </div>
  );
}

export default function InteriorPage({ page }: { page: PageKey }) {
  useEffect(() => {
    document.querySelectorAll<HTMLImageElement>('img[src^="/assets/"]').forEach((image) => {
      if (!image.src.includes('?v=')) image.src = `${image.getAttribute('src')}?v=f3ba7b3`;
    });
  }, [page]);

  return (
    <div className="site interior-site">
      <PageHeader />
      <main>
        <PageHero page={page} />
        {page === "about-us" && <AboutContent />}
        {page === "collections" && <CollectionsContent />}
        {page === "products" && <ProductsContent />}
        {page === "services" && <ServicesContent />}
        {page === "blog" && <BlogContent />}
        {page === "contact-us" && <ContactContent />}
      </main>
      <PageFooter />
    </div>
  );
}
