import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import InteriorPage, { CollectionDetailPage, ProductDetailPage, ProjectDetailPage, type PageKey } from "./Pages";
import { products } from "./productsData";

const iconPaths: Record<string, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m5 5 14 14M19 5 5 19" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h15M14 7l5 5-5 5" />
    </>
  ),
  phone: (
    <>
      <path d="M7.5 4H5a1 1 0 0 0-1 1c0 8.3 6.7 15 15 15a1 1 0 0 0 1-1v-2.5l-4-1-1 2a13 13 0 0 1-8.5-8.5l2-1-1-4Z" />
    </>
  ),
  craft: (
    <>
      <path d="M4 18 15 7l3 3L7 21H4v-3ZM13 6l2-2 5 5-2 2" />
    </>
  ),
  quality: (
    <>
      <path d="m12 3 2.4 3.4 4.1.5-1.2 4 1.8 3.7-4.1.1-3 2.8-3-2.8-4.1-.1 1.8-3.7-1.2-4 4.1-.5L12 3Z" />
    </>
  ),
  service: (
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <circle cx="12" cy="12" r="5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: (
    <path d="M14 21v-8h3l.5-3H14V8.5c0-1 .3-1.5 1.7-1.5H18V4.2c-.8-.1-1.7-.2-2.5-.2-2.6 0-4.5 1.6-4.5 4.5V10H8v3h3v8h3Z" />
  ),
};

function Icon({ name, size = 22 }: { name: string; size?: number }) {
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
      {iconPaths[name]}
    </svg>
  );
}

const slides = [
  {
    title: "Designer Finest Quality Wood Floors at Options Unlimited",
    cta: "Know More",
    image: "/assets/interior-light.jpg",
  },
  {
    title: "Perfect Solution to Beautify Your Room",
    cta: "Buy Now",
    image: "/assets/interior-dark.jpg",
  },
  {
    title: "Add Warmth and Elegance to Your Exterior Space",
    cta: "Download Catalogue",
    image: "/assets/exterior-deck.jpg",
  },
  {
    title: "Designed to Look Like Natural Timber but Zero Maintenance – Wood Plastic Composite",
    cta: "Know More",
    image: "/assets/exterior-cladding.jpg",
  },
  {
    title: "Designs That Speak with Classiness",
    cta: "Contact Us",
    image: "/assets/interior-light.jpg",
  },
];

const categories = [
  ["Engineered Floors", "engineered-floors", "/assets/interior-light.jpg"],
  ["Laminate Floors", "laminate-floors", "/assets/product-1.jpg"],
  ["Hardwood Floors", "hardwood-floors", "/assets/interior-dark.jpg"],
  ["Exterior", "exterior", "/assets/exterior-deck.jpg"],
];

const benefits = [
  ["quality", "Finest Quality Floors", "Hand-picked designer floors from around the world."],
  [
    "craft",
    "Mastery in Our Field",
    "Over 20 years of technical expertise in installation, refurbishing and understanding floor maintenance.",
  ],
  [
    "service",
    "Extraordinary Rating in Services & Quality",
    "A vision to provide the best workmanship to do justice to the products.",
  ],
  [
    "layers",
    "Unlimited Options",
    "Providing the right wooden flooring and cladding solutions according to customer requirements.",
  ],
];

function HomePage() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [blogSlide, setBlogSlide] = useState(0);
  const blogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stampLocalAssets = () => {
      document.querySelectorAll<HTMLImageElement>('img[src^="/assets/"]').forEach((image) => {
        if (!image.src.includes('?v=')) image.src = `${image.getAttribute('src')}?v=f3ba7b3`;
      });
      document.querySelectorAll<HTMLElement>('[style]').forEach((element) => {
        const background = element.style.backgroundImage;
        if (background.includes('/assets/') && !background.includes('?v=')) {
          element.style.backgroundImage = background.replace(/(\/assets\/[^)"']+)/g, '$1?v=f3ba7b3');
        }
      });
    };
    stampLocalAssets();
  }, []);

  const onBlogScroll = () => {
    const el = blogRef.current;
    if (!el || !el.firstElementChild) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 14;
    setBlogSlide(Math.round(el.scrollLeft / step));
  };
  const goToBlog = (i: number) => {
    const el = blogRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const navigateToPage = (item: string) => {
    const path = item === "Home" ? "/" : `/${item.toLowerCase().replace(/ /g, "-")}`;
    setMenuOpen(false);
    setSearchOpen(false);
    window.location.assign(path);
  };

  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (item) =>
            item.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
            item.subcategory.toLowerCase().includes(searchQuery.trim().toLowerCase()),
        )
        .slice(0, 12)
    : [];

  return (
    <div className="site">
      <header className="header">
        <a href="/" className="logo" aria-label="Options Unlimited home">
          <img className="logo-img" src="/assets/logo.png" alt="Options Unlimited" />
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
          {["Home", "About Us", "Collections", "Services", "Blog", "Contact Us"].map((item) => (
            <button
              key={item}
              onClick={() => navigateToPage(item)}
            >
              {item}
            </button>
          ))}
          <a className="mobile-phone" href="tel:+919090488848">
            <Icon name="phone" /> +91 909 048 8848
          </a>
        </nav>
        {menuOpen && <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />}
        {searchOpen && (
          <div className="home-search" role="dialog" aria-modal="true" aria-label="Search Options Unlimited">
            <button className="home-search-backdrop" onClick={() => setSearchOpen(false)} aria-label="Close search" />
            <div className="home-search-panel">
              <div className="home-search-head">
                <span>Search</span>
                <button onClick={() => setSearchOpen(false)} aria-label="Close search">
                  <Icon name="close" size={20} />
                </button>
              </div>
              <label>
                <Icon name="search" size={20} />
                <input
                  autoFocus
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products, finishes or collections"
                />
              </label>
              <div className="home-search-results">
                {searchQuery.trim() && searchResults.length === 0 && <p>No matching products found.</p>}
                {searchResults.map((item) => (
                  <a key={item.slug} href={`/products/${item.slug}`}>
                    <span>{item.name}</span>
                    <Icon name="arrow" size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="header-actions">
          <button aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}>
            <Icon name="search" />
          </button>
          <a href="tel:+919090488848">
            <span>Talk to an expert</span>+91 909 048 8848
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero" aria-label="Featured collections">
          {slides.map((item, index) => (
            <div
              key={item.title}
              className={`hero-slide ${slide === index ? "active" : ""}`}
              style={{ backgroundImage: `url("${item.image}")` }}
            />
          ))}
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light">
              <span /> Crafted spaces, timeless stories
            </div>
            <h1 key={slide}>{slides[slide].title}</h1>
            <button
              className="button light-button"
              onClick={() => navigateToPage(slide === 1 || slide === 2 || slide === 3 ? "Products" : "Contact Us")}
            >
              {slides[slide].cta}
              <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="hero-controls">
            <button
              onClick={() => setSlide((slide + slides.length - 1) % slides.length)}
              aria-label="Previous slide"
            >
              ←
            </button>
            <div>
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={slide === i ? "active" : ""}
                  onClick={() => setSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <span>
              0{slide + 1} <i /> 0{slides.length}
            </span>
            <button onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide">
              →
            </button>
          </div>
          <div className="hero-note">
            <span>Since</span>
            <strong>2003</strong>
            <span>Gurgaon</span>
          </div>
        </section>

        <section className="section categories" id="products">
          <SectionIntro
            eyebrow="Curated collections"
            title={
              <>
                Surfaces for Every <em>Space</em>
              </>
            }
            text="Thoughtfully sourced flooring and exterior solutions for spaces that demand distinction."
          />
          <div className="category-grid">
            {categories.map(([name, collection, image], i) => (
              <a
                className={`category-card category-${i + 1}`}
                href={`/collections/${collection}`}
                aria-label={`Explore ${name}`}
                key={name}
              >
                <img src={image} alt={`${name} application`} />
                <div className="category-overlay" />
                <div className="category-copy">
                  <span>0{i + 1}</span>
                  <h3>{name}</h3>
                  <span className="category-explore">
                    Explore <Icon name="arrow" size={17} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <a className="collection-view-all" href="/products">View All Products <Icon name="arrow" size={17} /></a>
        </section>

        <section className="clients">
          <div className="clients-head">
            <div className="clients-copy">
              <div className="eyebrow">
                <span /> Trusted relationships
              </div>
              <h2>
                Our <em>Clients</em>
              </h2>
            </div>
            <div className="clients-note">
              <p>
                From our countless clients in more than a decade of working experience, here are a
                few.
              </p>
              <span>Selected client portfolio</span>
            </div>
          </div>
          <div className="client-types" aria-label="Client portfolio">
            {[
              ["01", "Residential"],
              ["02", "Hospitality"],
              ["03", "Retail"],
              ["04", "Workplaces"],
              ["05", "Architecture"],
            ].map(([number, label]) => (
              <a className="client-type" href="/services" key={label} aria-label={`View services for ${label} projects`}>
                <div className="client-type-top">
                  <small>{number}</small>
                  <i>
                    <Icon name="arrow" size={15} />
                  </i>
                </div>
                <span>{label}</span>
                <b />
              </a>
            ))}
          </div>
        </section>

        <section className="benefits" id="services">
          <div className="benefit-heading">
            <div className="eyebrow">
              <span /> The Options difference
            </div>
            <h2>
              Why <em>Options Unlimited</em>
            </h2>
          </div>
          <div className="benefit-grid">
            {benefits.map(([icon, title, text], i) => (
              <article key={title}>
                <div className="benefit-number">0{i + 1}</div>
                <div className="benefit-icon">
                  <Icon name={icon} size={30} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section journal" id="blog">
          <SectionIntro
            eyebrow="Ideas & insights"
            title={
              <>
                From the <em>Journal</em>
              </>
            }
            text="We are happy to share information about our new products, current campaigns and informative blogs."
          />
          <div className="blog-grid" ref={blogRef} onScroll={onBlogScroll}>
            {[
              ["/assets/interior-dark.jpg", "Products"],
              ["/assets/exterior-deck.jpg", "Inspiration"],
              ["/assets/exterior-cladding.jpg", "Know-how"],
            ].map(([image, category], i) => (
              <article className="blog-card" key={category}>
                <div className="blog-image">
                  <img src={image} alt="" />
                  <span>0{i + 1}</span>
                </div>
                <div className="blog-meta">
                  <span>{category}</span>
                  <i /> <span>Coming soon</span>
                </div>
                <h3>Stories, ideas and expert insight from Options Unlimited</h3>
                <a
                  className="text-link"
                  href="/blog"
                >
                  Read More <Icon name="arrow" size={17} />
                </a>
              </article>
            ))}
          </div>
          <div className="blog-dots" aria-label="Journal slides">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                className={blogSlide === i ? "active" : ""}
                onClick={() => goToBlog(i)}
                aria-label={`Show article ${i + 1}`}
              />
            ))}
          </div>
        </section>

        <section className="quote" id="contact-us">
          <div className="quote-image" />
          <div className="quote-content">
            <div className="eyebrow light">
              <span /> Tailored to your space
            </div>
            <h2>
              Get a Quote with
              <br />
              <em>Expert Advice</em>
            </h2>
            <p>
              Speak with our specialists to find the right flooring and cladding solution for your
              project.
            </p>
            <a className="button light-button" href="/contact-us">
              Start a Conversation <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="quote-stamp">
            <span>20+</span>Years of
            <br />
            expertise
          </div>
        </section>

        <section className="about section" id="about-us">
          <div className="about-image">
            <img
              src="/assets/interior-light.jpg"
              alt="Premium wood floor in a contemporary residence"
            />
            <div className="about-caption">
              <span>Designing with wood</span>
              <b>Gurgaon, Haryana</b>
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">
              <span /> Our story
            </div>
            <h2>
              Spaces shaped by <br />
              <em>passion & precision.</em>
            </h2>
            <p className="lead">
              The name of Options Unlimited is a synonym for fulfilling your dreams.
            </p>
            <p>
              The company stands for passion, fascination and dedication to quality, offering wooden
              flooring solutions for both interior and exterior requirements.
            </p>
            <a
              className="button dark-button"
              href="/about-us"
            >
              Know More <Icon name="arrow" size={18} />
            </a>
            <div className="signature">
              Options Unlimited <span>Floors for life</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="/" className="logo footer-logo" aria-label="Options Unlimited home">
              <img className="logo-img" src="/assets/logo-white.png" alt="Options Unlimited" />
            </a>
            <p>
              Premium wooden flooring and exterior solutions, defined by craftsmanship, quality and
              unlimited choice.
            </p>
            <div className="socials">
              <a href="https://www.instagram.com/optionsunlimited_woodflooring/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
              <a href="https://www.facebook.com/optionsunlimiteddelhi/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <Icon name="facebook" />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            {["Home", "About Us", "Collections", "Services", "Blog", "Contact Us"].map((x) => (
              <button
                key={x}
                onClick={() => navigateToPage(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <div className="footer-contact">
            <h3>Contact</h3>
            <a href="tel:+919090488848">+91 909 048 8848</a>
            <a href="mailto:info@theoptionsunlimited.com">info@theoptionsunlimited.com</a>
            <address>
              109, 1st Floor, Grand Mall,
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
            <a href="/contact-us" aria-label="Contact Options Unlimited">
              <Icon name="arrow" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Options Unlimited. All rights reserved.</span>
          <span>Premium floors. Remarkable spaces.</span>
        </div>
      </footer>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  action,
  onAction,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-intro">
      <div>
        <div className="eyebrow">
          <span /> {eyebrow}
        </div>
        <h2>{title}</h2>
      </div>
      <p>{text}</p>
      {action && (
        <button className="text-link" onClick={onAction}>
          {action} <Icon name="arrow" size={17} />
        </button>
      )}
    </div>
  );
}

function WhatsAppButton() {
  const message =
    "Hello,\n\nI am interested in purchasing plywood for my requirements. Could you please share the available plywood options, brands, thicknesses, specifications, and pricing details?\n\nAlso, please let me know about the available sizes and delivery options.\n\nThank you.";
  const href = `https://wa.me/919090488848?text=${encodeURIComponent(message)}`;
  return createPortal(
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </a>,
    document.body
  );
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const pageByPath: Record<string, PageKey> = {
    "/about-us": "about-us",
    "/collections": "collections",
    "/products": "products",
    "/services": "services",
    "/blog": "blog",
    "/contact-us": "contact-us",
  };
  const page = pageByPath[pathname];
  const productMatch = pathname.match(/^\/products\/([^/]+)$/);
  const collectionMatch = pathname.match(/^\/collections\/([^/]+)$/);
  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/);

  if (pathname === "/") return <><HomePage /><WhatsAppButton /></>;
  if (collectionMatch) return <><CollectionDetailPage slug={collectionMatch[1]} /><WhatsAppButton /></>;
  if (productMatch) return <><ProductDetailPage slug={productMatch[1]} /><WhatsAppButton /></>;
  if (projectMatch) return <><ProjectDetailPage slug={projectMatch[1]} /><WhatsAppButton /></>;
  if (!page) return <><HomePage /><WhatsAppButton /></>;
  return <><InteriorPage page={page} /><WhatsAppButton /></>;
}
