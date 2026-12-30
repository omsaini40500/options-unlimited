import { useEffect, useRef, useState, type FormEvent } from "react";
import { collections, products } from "./productsData";
export { products };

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

function ProductsContent() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeSubcategory, setActiveSubcategory] = useState<string>("All");
  const categoryList = ["All", ...collections.map((c) => c.category)];
  const selectedCollection = collections.find((c) => c.category === activeCategory);
  const availableSubcategories = selectedCollection?.subcategories ?? [];

  const filteredProducts = products.filter((item) => {
    if (activeCategory !== "All" && item.category !== activeCategory) return false;
    if (activeSubcategory !== "All" && item.subcategory !== activeSubcategory) return false;
    return true;
  });

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setActiveSubcategory("All");
  };

  return (
    <>
      <section className="section inner-products">
        <div className="section-intro">
          <div><div className="eyebrow"><span /> Complete catalogue</div><h2>All <em>products</em></h2></div>
          <p>Browse our Engineered Floors, Laminate Floors, Hardwood Floors and Exterior collections.</p>
        </div>
        <div className="product-toolbar">
          <span>{filteredProducts.length} products</span>
          <div className="product-filters" role="tablist" aria-label="Filter products by category">
            {categoryList.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={activeCategory === cat ? "active" : undefined}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        {availableSubcategories.length > 1 && (
          <div className="subcat-filter-row" role="tablist" aria-label="Filter products by subcategory">
            <button
              type="button"
              role="tab"
              aria-selected={activeSubcategory === "All"}
              className={activeSubcategory === "All" ? "subcat-pill active" : "subcat-pill"}
              onClick={() => setActiveSubcategory("All")}
            >
              All {activeCategory}
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub.slug}
                type="button"
                role="tab"
                aria-selected={activeSubcategory === sub.name}
                className={activeSubcategory === sub.name ? "subcat-pill active" : "subcat-pill"}
                onClick={() => setActiveSubcategory(sub.name)}
              >
                {sub.label ?? sub.name}
              </button>
            ))}
          </div>
        )}
        {filteredProducts.length > 0 ? (
          <div className="inner-product-grid">
            {filteredProducts.map((item) => (
              <a className="inner-product" href={`/products/${item.slug}`} key={item.slug} aria-label={`View ${item.name}`}>
                <div className="inner-product-image">
                  <img src={item.image} alt={item.name} />
                  <span>View product <Arrow size={16} /></span>
                </div>
                <div className="inner-product-meta">
                  <div className="eyebrow"><span /> {item.subcategory}</div>
                  <h3>{item.name}</h3>
                  <div className="inner-product-bottom">
                    <span>{item.specs[2]?.[1] ?? "Available on enquiry"}</span>
                    <span className="inner-product-arrow" aria-hidden="true"><Arrow size={16} /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="product-empty">
            <span>Collection update</span>
            <h3>{selectedCollection?.name ?? activeCategory}</h3>
            <p>{selectedCollection?.emptyMessage ?? "List will be provided soon."}</p>
            <a className="button dark-button" href="/contact-us">Enquire for availability <Arrow /></a>
          </div>
        )}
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
  {
    number: "01",
    title: "Scratch removal",
    method: "Swedish Dust-Free Sanding",
    text: "Remove surface scratches, scuffs and wear from old natural wood floors and restore their original grain using Swedish machines and finishes.",
  },
  {
    number: "02",
    title: "Colour restoration",
    method: "Custom Tone & Stain",
    text: "Transform or refresh the colour of an existing natural wood floor to achieve a renewed, cohesive architectural tone across your space.",
  },
  {
    number: "03",
    title: "Professional cleaning",
    method: "Bona Power Scrubber",
    text: "Deep-clean engineered and solid wooden floors with professional Bona power scrubber equipment operated by our trained handling team.",
  },
  {
    number: "04",
    title: "Deck & cladding care",
    method: "Exterior UV & Weather Shield",
    text: "Oil, clean and maintain exterior wooden decks and facade cladding to protect them against sun and rain while restoring natural character.",
  },
  {
    number: "05",
    title: "Maintenance products",
    method: "Ongoing Surface Care",
    text: "Select tailored wooden flooring cleaners, oils and protective care kits for effortless day-to-day maintenance and long-term durability.",
  },
];

type ProjectShowcaseItem = {
  id: string;
  slug: string;
  name: string;
  location: string;
  service: string;
  category: string;
  spaceType: string;
  systemUsed: string;
  scope: string;
  image: string;
};

const pastProjects: ProjectShowcaseItem[] = [
  {
    id: "01",
    slug: "hotel-itc-grand-bharat-manesar",
    name: "Hotel ITC Grand Bharat",
    location: "Manesar, Haryana",
    service: "Scratch Removal & Refinishing",
    category: "Scratch removal",
    spaceType: "Luxury Hospitality",
    systemUsed: "Swedish Dust-Free Sanding & Satin Matte Coat",
    scope: "Full suite hardwood sanding and satin matte protective coating across luxury guest suites.",
    image: "/assets/projects/itc-grand-bharat.jpg",
  },
  {
    id: "02",
    slug: "taj-falaknuma-palace-hyderabad",
    name: "Taj Falaknuma Palace",
    location: "Hyderabad, Telangana",
    service: "Colour Restoration",
    category: "Colour restoration",
    spaceType: "Heritage Palace Hotel",
    systemUsed: "Custom Timber Stain & Hand-Finished Sealing",
    scope: "Heritage timber floor tone revival and hand-finished sealing preserving historic grain.",
    image: "/assets/projects/taj-falaknuma.jpg",
  },
  {
    id: "03",
    slug: "the-oberoi-amarvilas-agra",
    name: "The Oberoi Amarvilas",
    location: "Agra, Uttar Pradesh",
    service: "Professional Cleaning",
    category: "Professional cleaning",
    spaceType: "Luxury Hospitality",
    systemUsed: "Bona Power Scrubber & Commercial Wood Care",
    scope: "Deep Bona power-scrubber treatment across luxury guest corridors and lounge areas.",
    image: "/assets/projects/oberoi-amarvilas.jpg",
  },
  {
    id: "04",
    slug: "apple-store-bengaluru",
    name: "Apple Store",
    location: "Bengaluru, Karnataka",
    service: "Professional Cleaning",
    category: "Professional cleaning",
    spaceType: "Flagship Retail",
    systemUsed: "Bona Deep Clean & Ultra-Matte Protection",
    scope: "High-traffic commercial wood floor deep cleaning and matte surface care.",
    image: "/assets/projects/apple-store-bengaluru.jpg",
  },
  {
    id: "05",
    slug: "hyatt-hotel-new-delhi",
    name: "Hyatt Hotel",
    location: "New Delhi",
    service: "Scratch Removal",
    category: "Scratch removal",
    spaceType: "Luxury Hospitality",
    systemUsed: "Swedish Precision Sanding & Traffic Finish",
    scope: "Ballroom & lounge wood floor scratch removal with dust-controlled Swedish machines.",
    image: "/assets/projects/hyatt-new-delhi.jpg",
  },
  {
    id: "06",
    slug: "prakriti-farm-new-delhi",
    name: "Prakriti Farm",
    location: "New Delhi",
    service: "Deck & Cladding Care",
    category: "Deck & cladding care",
    spaceType: "Private Estate",
    systemUsed: "Exterior UV Decking Oil & Weather Shield",
    scope: "Exterior timber deck oiling and weather-resistant facade care for outdoor entertaining.",
    image: "/assets/projects/prakriti-farm.jpg",
  },
  {
    id: "07",
    slug: "leela-hotel-karkardooma",
    name: "Leela Hotel",
    location: "Karkardooma, New Delhi",
    service: "Colour Restoration",
    category: "Colour restoration",
    spaceType: "Luxury Hospitality",
    systemUsed: "Warm Walnut Toning & Multi-Coat Sealant",
    scope: "Uniform warm-walnut colour restoration across hospitality suites and public spaces.",
    image: "/assets/projects/leela-hotel.jpg",
  },
  {
    id: "08",
    slug: "nirvana-country-gurugram",
    name: "Nirvana Country",
    location: "Gurugram, Haryana",
    service: "Deck & Cladding Care",
    category: "Deck & cladding care",
    spaceType: "Residential Villa",
    systemUsed: "Deep Deck Scrub & UV Protective Oil",
    scope: "Villa patio decking restoration and UV protective oil finish against sun and monsoon.",
    image: "/assets/projects/nirvana-country.jpg",
  },
  {
    id: "09",
    slug: "baani-group-gurugram",
    name: "Baani Group",
    location: "Gurugram, Haryana",
    service: "Professional Cleaning",
    category: "Professional cleaning",
    spaceType: "Corporate Headquarters",
    systemUsed: "Bona Power Scrubber & Scheduled Maintenance",
    scope: "Corporate lobby wood surface cleaning and ongoing protective maintenance program.",
    image: "/assets/projects/baani-group.jpg",
  },
  {
    id: "10",
    slug: "china-town-restaurant-gurugram",
    name: "China Town Restaurant",
    location: "Gurugram, Haryana",
    service: "Scratch Removal",
    category: "Scratch removal",
    spaceType: "Fine Dining Restaurant",
    systemUsed: "Swedish Sanding & Slip-Resistant Commercial Coat",
    scope: "Dining floor scuff removal and slip-resistant commercial finish for heavy daily footfall.",
    image: "/assets/projects/china-town.jpg",
  },
  {
    id: "11",
    slug: "prithvi-raj-residence-new-delhi",
    name: "Prithvi Raj Residence",
    location: "New Delhi",
    service: "Colour Restoration",
    category: "Colour restoration",
    spaceType: "Private Residence",
    systemUsed: "Custom Natural Oak Stain & Matte Lacquer",
    scope: "Bespoke natural oak colour renewal across formal living and dining spaces.",
    image: "/assets/projects/prithvi-raj.jpg",
  },
  {
    id: "12",
    slug: "model-town-residence-new-delhi",
    name: "Model Town Residence",
    location: "New Delhi",
    service: "Scratch Removal",
    category: "Scratch removal",
    spaceType: "Private Residence",
    systemUsed: "Dust-Free Parquet Sanding & Satin Finish",
    scope: "Complete residential parquet sanding and dust-free refinishing.",
    image: "/assets/projects/model-town.jpg",
  },
  {
    id: "13",
    slug: "niti-bagh-residence-new-delhi",
    name: "Niti Bagh Residence",
    location: "New Delhi",
    service: "Deck & Cladding Care",
    category: "Deck & cladding care",
    spaceType: "Private Residence",
    systemUsed: "Exterior Timber Cleaner & Nourishing Deck Oil",
    scope: "Terrace hardwood deck cleaning and deep nourishing oil coat.",
    image: "/assets/projects/niti-bagh.jpg",
  },
  {
    id: "14",
    slug: "kailash-colony-residence-new-delhi",
    name: "Kailash Colony Residence",
    location: "New Delhi",
    service: "Maintenance & Care",
    category: "Professional cleaning",
    spaceType: "Private Residence",
    systemUsed: "Bona Floor Conditioning & Polish Care",
    scope: "Scheduled wood floor conditioning and protective polish care.",
    image: "/assets/projects/kailash-colony.jpg",
  },
];

const restorationSteps = [
  {
    step: "01",
    title: "Site inspection & free demo",
    text: "Our team visits your home, hotel or commercial space to assess the wood condition and demonstrate restoration results on a sample patch.",
  },
  {
    step: "02",
    title: "Swedish precision restoration",
    text: "Using dust-controlled Swedish sanding and Bona power-scrubber systems, we remove scratches, deep dirt or faded finishes.",
  },
  {
    step: "03",
    title: "Seal, protect & maintain",
    text: "We apply durable matte, satin or UV-oil finishes and equip you with the right maintenance products for lasting beauty.",
  },
];

function LocationPin() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function ServicesContent() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const filterOptions = [
    "All",
    "Scratch removal",
    "Colour restoration",
    "Professional cleaning",
    "Deck & cladding care",
  ];

  const visibleProjects =
    activeFilter === "All"
      ? pastProjects
      : pastProjects.filter((item) => item.category === activeFilter);

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(index, visibleProjects.length - 1));
    const card = track.children[bounded] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      setActiveSlide(bounded);
    }
  };

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setActiveSlide(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const firstCard = track.children[0] as HTMLElement;
    const cardStep = firstCard.offsetWidth + 16;
    if (cardStep <= 0) return;
    const idx = Math.round(track.scrollLeft / cardStep);
    setActiveSlide(Math.max(0, Math.min(idx, visibleProjects.length - 1)));
  };

  return (
    <>
      <section className="section svc-carousel-section" aria-label="Completed Projects Carousel">
        <div className="svc-carousel-header">
          <div>
            <div className="eyebrow">
              <span /> Project carousel
            </div>
            <h2>
              Projects &amp; services <em>where it’s done.</em>
            </h2>
          </div>
          <div className="svc-carousel-controls">
            <span className="svc-carousel-counter">
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(visibleProjects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="svc-carousel-btn"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous project"
            >
              <span style={{ display: "inline-flex", transform: "rotate(180deg)" }}>
                <Arrow size={16} />
              </span>
            </button>
            <button
              type="button"
              className="svc-carousel-btn"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide >= visibleProjects.length - 1}
              aria-label="Next project"
            >
              <Arrow size={16} />
            </button>
          </div>
        </div>

        <div className="svc-filter-bar" role="tablist" aria-label="Filter projects by service">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={activeFilter === filter ? "svc-filter-pill active" : "svc-filter-pill"}
              onClick={() => handleFilterChange(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div
          className="svc-carousel-track"
          ref={trackRef}
          onScroll={handleTrackScroll}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollToSlide(activeSlide + 1);
            if (e.key === "ArrowLeft") scrollToSlide(activeSlide - 1);
          }}
        >
          {visibleProjects.map((project) => (
            <a
              className="svc-project-card"
              href={`/projects/${project.slug}`}
              key={project.id}
              aria-label={`View ${project.name} project details`}
            >
              <div className="svc-project-media">
                <img src={project.image} alt={`${project.name} — ${project.service}`} />
                <span className="svc-project-badge">{project.service}</span>
                <span className="svc-project-index">{project.id}</span>
              </div>
              <div className="svc-project-body">
                <div className="svc-project-location">
                  <LocationPin />
                  <span>{project.location}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.scope}</p>
                <span className="svc-project-link">
                  View project <Arrow size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="svc-carousel-dots" aria-label="Project slides">
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={idx === activeSlide ? "svc-dot active" : "svc-dot"}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Show ${project.name}`}
            />
          ))}
        </div>
      </section>

      <section className="section inner-services">
        <div className="section-intro">
          <div>
            <div className="eyebrow">
              <span /> Here when you need us
            </div>
            <h2>
              Expertise at <em>every step.</em>
            </h2>
          </div>
          <p>
            Good results begin with the right advice. From scratch removal and colour
            restoration to exterior deck care, we help your surfaces look timeless.
          </p>
        </div>

        <div className="svc-card-grid">
          {services.map((svc) => (
            <article className="svc-card" key={svc.number}>
              <div className="svc-card-top">
                <span className="svc-num">{svc.number}</span>
                <span className="svc-method">{svc.method}</span>
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.text}</p>
              <a className="svc-link" href="/contact-us" aria-label={`Ask us about ${svc.title}`}>
                <span>Request service</span>
                <Arrow size={16} />
              </a>
            </article>
          ))}
        </div>

      </section>

      <section className="section svc-process-section">
        <div className="section-intro">
          <div>
            <div className="eyebrow">
              <span /> How we work
            </div>
            <h2>
              A calm, three-step <em>restoration process.</em>
            </h2>
          </div>
          <p>
            Minimal disruption, Swedish-grade equipment and clear communication from
            inspection to final finish.
          </p>
        </div>
        <div className="svc-process-grid">
          {restorationSteps.map((item) => (
            <div className="svc-process-step" key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="inner-service-photo">
        <div className="eyebrow light">
          <span /> A considered approach
        </div>
        <h2>
          Made to suit your space, <em>not the other way around.</em>
        </h2>
        <p>Every project is different. Let’s talk through yours.</p>
        <a className="button light-button" href="/contact-us">
          Start a conversation <Arrow />
        </a>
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
  const productSize = product.specs.find(([label]) => label.startsWith("Size"))?.[1];
  const whatsappMessage = [
    `Hello Options Unlimited, I would like to enquire about "${product.name}" (${product.category}).`,
    productSize ? `Size: ${productSize}.` : null,
    "Please share pricing, availability and sample details.",
  ]
    .filter(Boolean)
    .join(" ");
  const whatsappEnquiryHref = `https://wa.me/919090488848?text=${encodeURIComponent(whatsappMessage)}`;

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
              <p className="product-detail-lead">{product.description}</p>
              <dl className="product-specs">
                <div><dt>Category</dt><dd>{product.category}</dd></div>
                {product.specs.map(([label, value]) => (
                  <div key={`${label}-${value}`}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <div className="product-detail-actions">
                <a className="button dark-button" href={whatsappEnquiryHref} target="_blank" rel="noreferrer">Enquire about this product <Arrow /></a>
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

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = pastProjects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="site interior-site">
        <PageHeader />
        <main className="product-detail-not-found">
          <div className="eyebrow"><span /> Project not found</div>
          <h1>This project page is unavailable.</h1>
          <a className="button dark-button" href="/services">Back to services <Arrow /></a>
        </main>
        <PageFooter />
      </div>
    );
  }

  const relatedProjects = pastProjects
    .filter((item) => item.slug !== project.slug && item.category === project.category)
    .slice(0, 3);
  const moreProjects =
    relatedProjects.length > 0
      ? relatedProjects
      : pastProjects.filter((item) => item.slug !== project.slug).slice(0, 3);

  const whatsappText = `Hello Options Unlimited, I saw your "${project.name}" (${project.location}) project for ${project.service}. I would like to discuss a similar restoration or flooring service for my space.`;
  const whatsappHref = `https://wa.me/919090488848?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="site interior-site">
      <PageHeader />
      <main>
        <section className="product-detail">
          <div className="product-detail-breadcrumb">
            <a href="/services">Services</a><span>/</span><span>Projects</span><span>/</span><b>{project.name}</b>
          </div>
          <div className="product-detail-grid">
            <div className="product-detail-gallery">
              <img src={project.image} alt={`${project.name} — ${project.service}`} />
            </div>
            <div className="product-detail-copy">
              <div className="eyebrow"><span /> {project.location}</div>
              <h1>{project.name}</h1>
              <p className="product-detail-lead">{project.scope}</p>
              <dl className="product-specs">
                <div><dt>Service Performed</dt><dd>{project.service}</dd></div>
                <div><dt>Location</dt><dd>{project.location}</dd></div>
                <div><dt>Space Type</dt><dd>{project.spaceType}</dd></div>
                <div><dt>System &amp; Method</dt><dd>{project.systemUsed}</dd></div>
                <div><dt>Project Ref</dt><dd>OU-{project.id}</dd></div>
              </dl>
              <div className="product-detail-actions">
                <a className="button dark-button" href={whatsappHref} target="_blank" rel="noreferrer">Book a similar service <Arrow /></a>
                <a className="product-call-link" href="tel:+919810072116">Call +91 981 007 2116</a>
              </div>
            </div>
          </div>
        </section>
        {moreProjects.length > 0 && (
          <section className="section product-related">
            <div className="section-intro">
              <div><div className="eyebrow"><span /> Completed work</div><h2>More <em>projects</em></h2></div>
              <a className="text-link" href="/services">All services &amp; projects <Arrow size={16} /></a>
            </div>
            <div className="svc-carousel-track">
              {moreProjects.map((item) => (
                <a
                  className="svc-project-card"
                  href={`/projects/${item.slug}`}
                  key={item.id}
                  aria-label={`View ${item.name} project details`}
                >
                  <div className="svc-project-media">
                    <img src={item.image} alt={`${item.name} — ${item.service}`} />
                    <span className="svc-project-badge">{item.service}</span>
                    <span className="svc-project-index">{item.id}</span>
                  </div>
                  <div className="svc-project-body">
                    <div className="svc-project-location">
                      <LocationPin />
                      <span>{item.location}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.scope}</p>
                    <span className="svc-project-link">
                      View project <Arrow size={15} />
                    </span>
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

function CollectionsContent() {
  return (
    <section className="section inner-products">
      <div className="section-intro">
        <div><div className="eyebrow"><span /> Shop by collection</div><h2>Our <em>collections</em></h2></div>
        <p>Explore each collection and find the surfaces suited to your interior or exterior project.</p>
      </div>
      <div className="inner-collection-grid">
        {collections.map((item, index) => (
          <div className="inner-collection" key={item.slug}>
            <a className="inner-collection-image" href={`/collections/${item.slug}`} aria-label={`Explore ${item.name}`}>
              <img src={item.image} alt={`${item.name} collection`} />
              <span>0{index + 1} <Arrow size={16} /></span>
            </a>
            <div className="eyebrow"><span /> Product category</div>
            <h3><a href={`/collections/${item.slug}`}>{item.name}</a></h3>
            <p>{item.detail}</p>
            {item.subcategories.length > 0 ? (
              <div className="collection-subcats">
                {item.subcategories.map((sub) => (
                  <a
                    key={sub.slug}
                    className="collection-subcat-tag"
                    href={`/collections/${item.slug}?sub=${encodeURIComponent(sub.slug)}`}
                  >
                    {sub.label ?? sub.name}
                  </a>
                ))}
              </div>
            ) : (
              <div className="collection-subcats">
                <span className="collection-subcat-note">List will be provided soon</span>
              </div>
            )}
            <a className="text-link" href={`/collections/${item.slug}`}>Explore category <Arrow size={16} /></a>
          </div>
        ))}
      </div>
      <a className="button dark-button collection-all-button" href="/products">View All Products <Arrow /></a>
    </section>
  );
}

export function CollectionDetailPage({ slug }: { slug: string }) {
  const matchedCollection = collections.find((item) => item.slug === slug);
  const parentFromSub = matchedCollection
    ? undefined
    : collections.find((c) => c.subcategories.some((s) => s.slug === slug));
  const collection = matchedCollection ?? parentFromSub;

  const initialSubFromQuery =
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("sub") : null;
  const initialSubSlug = initialSubFromQuery ?? (parentFromSub ? slug : null);
  const initialSubName =
    collection?.subcategories.find((s) => s.slug === initialSubSlug)?.name ?? "All";

  const [activeSub, setActiveSub] = useState<string>(initialSubName);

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

  const categoryProducts = products.filter((item) => item.category === collection.category);
  const collectionProducts =
    activeSub === "All"
      ? categoryProducts
      : categoryProducts.filter((item) => item.subcategory === activeSub);

  return (
    <div className="site interior-site">
      <PageHeader />
      <main>
        <section className="inner-hero" style={{ backgroundImage: `url("${collection.image}")` }}>
          <div className="inner-hero-shade" />
          <div className="inner-hero-copy">
            <div className="eyebrow light"><span /> Product category</div>
            <h1>{collection.name}</h1>
            <p>{collection.detail}</p>
          </div>
        </section>
        <section className="section inner-products">
          <div className="section-intro">
            <div><div className="eyebrow"><span /> In this category</div><h2>{collection.name}</h2></div>
            <span>{collectionProducts.length} products</span>
          </div>
          {collection.subcategories.length > 1 && (
            <div className="subcat-filter-row" role="tablist" aria-label={`Filter ${collection.name} by subcategory`}>
              <button
                type="button"
                role="tab"
                aria-selected={activeSub === "All"}
                className={activeSub === "All" ? "subcat-pill active" : "subcat-pill"}
                onClick={() => setActiveSub("All")}
              >
                All ({categoryProducts.length})
              </button>
              {collection.subcategories.map((sub) => (
                <button
                  key={sub.slug}
                  type="button"
                  role="tab"
                  aria-selected={activeSub === sub.name}
                  className={activeSub === sub.name ? "subcat-pill active" : "subcat-pill"}
                  onClick={() => setActiveSub(sub.name)}
                >
                  {sub.label ?? sub.name}
                </button>
              ))}
            </div>
          )}
          {collectionProducts.length > 0 ? (
            <div className="inner-product-grid">
              {collectionProducts.map((item) => (
                <a className="inner-product" href={`/products/${item.slug}`} key={item.slug} aria-label={`View ${item.name}`}>
                  <div className="inner-product-image"><img src={item.image} alt={item.name} /><span>View product <Arrow size={16} /></span></div>
                  <div className="inner-product-meta"><div className="eyebrow"><span /> {item.subcategory}</div><h3>{item.name}</h3><div className="inner-product-bottom"><span>{item.specs[2]?.[1] ?? "Available on enquiry"}</span><span className="inner-product-arrow" aria-hidden="true"><Arrow size={16} /></span></div></div>
                </a>
              ))}
            </div>
          ) : (
            <div className="product-empty">
              <span>Collection update</span>
              <h3>{collection.name}</h3>
              <p>{collection.emptyMessage ?? "No products are currently listed in this collection."}</p>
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
