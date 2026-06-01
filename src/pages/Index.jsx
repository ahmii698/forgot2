import {
  FlaskConical,
  BookOpen,
  Users,
  TrendingUp,
  Newspaper,
  Lock,
  Dumbbell,
  Pill,
  HeartPulse,
  Apple,
  Send,
  Check,
  Shield,
  ShoppingCart,
  Star,
  Clock,
  Award,
  Beaker,
  Microscope,
  FileText,
} from "lucide-react";
import heroLab from "../assets/hero-lab.jpg";
import aboutMuscle from "../assets/about-muscle.jpg";
import aboutDna from "../assets/about-dna.jpg";
import aboutLab from "../assets/about-lab.jpg";
import bottleMolecules from "../assets/bottle-molecules.jpg";
import scientist from "../assets/scientist.jpg";

// 14 Product Images Import
import p1 from "../assets/1.png";
import p2 from "../assets/2.png";
import p3 from "../assets/3.png";
import p4 from "../assets/4.png";
import p5 from "../assets/5.png";
import p6 from "../assets/6.png";
import p7 from "../assets/7.png";
import p8 from "../assets/8.png";
import p9 from "../assets/9.png";
import p10 from "../assets/10.png";
import p11 from "../assets/11.png";
import p12 from "../assets/12.png";
import p13 from "../assets/13.png";
import p14 from "../assets/14.png";

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
  </svg>
);

const TIKTOK_URL = "https://www.tiktok.com/@tru4mlabs?_r=1&_t=ZN-96ZwYzI26nm";
const TELEGRAM_URL = "https://t.me/+9O4nbSwrYrUyNmFk";

// Product Data with Images (4 Best Sellers)
const bestSellers = [
  { id: 1, name: "DSIP 5mg", category: "Peptides", price: "£12.00", salePrice: "£10.00", discount: "17%", image: p1 },
  { id: 2, name: "ANDARINE S4", category: "SARMS", price: "£64.99", salePrice: "£49.99", discount: "23%", image: p2 },
  { id: 3, name: "GHK-CU 50mg", category: "Peptides", price: "£29.99", salePrice: "£25.99", discount: "13%", image: p3, soldOut: true },
  { id: 4, name: "MT2 10mg", category: "Peptides", price: "£29.99", salePrice: "£27.90", discount: "7%", image: p4 },
];

// 6 Featured Compounds
const featured = [
  { id: 5, name: "Enclomiphene", category: "SARMS", price: "£79.99", salePrice: "£59.99", discount: "25%", image: p5 },
  { id: 6, name: "MK-677 Ibutamoren", category: "SARMS", price: "£69.99", salePrice: "£54.99", discount: "21%", image: p6 },
  { id: 7, name: "MK-2866 Ostarine", category: "SARMS", price: "£49.99", salePrice: "£44.99", discount: "10%", image: p7 },
  { id: 8, name: "BPC-157", category: "Peptides", price: "£64.99", salePrice: "£49.99", discount: "23%", image: p8 },
  { id: 11, name: "Arimistane", category: "PCT", price: "£64.99", salePrice: "£49.99", discount: "23%", image: p11 },
  { id: 14, name: "Cardarine (GW501516)", category: "SARMS", price: "£64.99", salePrice: "£49.99", discount: "23%", image: p14, hot: true },
];

// 4 Research Offers (SALES)
const sales = [
  { id: 9, name: "PT141 10mg", category: "Peptides", price: "£29.99", salePrice: "£21.00", discount: "30%", image: p9 },
  { id: 10, name: "Semax 5mg", category: "Peptides", price: "£18.00", salePrice: "£16.90", discount: "6%", image: p10 },
  { id: 12, name: "BPC 5mg", category: "Peptides", price: "£19.99", salePrice: "£16.95", discount: "15%", image: p12 },
  { id: 13, name: "CJC with DAC 2mg", category: "Peptides", price: "£29.99", salePrice: "£22.00", discount: "27%", image: p13 },
];

const navItems = ["Home", "About", "Research", "Catalog", "Community", "Contact"];

const features = [
  { icon: FlaskConical, label: "Research\nFocused" },
  { icon: BookOpen, label: "Educational\nContent" },
  { icon: Users, label: "Community\nDriven" },
  { icon: TrendingUp, label: "Advanced\nResearch" },
  { icon: Newspaper, label: "Industry News\n& Updates" },
  { icon: Lock, label: "Private\nAccess" },
];

const researchAreas = [
  { icon: Beaker, title: "SARMs\nResearch", desc: "Selective Androgen Receptor Modulators for advanced research applications." },
  { icon: Pill, title: "Peptide\nStudies", desc: "Peptide compounds for investigative laboratory research protocols." },
  { icon: Microscope, title: "Androgen\nResponse", desc: "Research focused on androgen receptor response mechanisms." },
  { icon: FileText, title: "Lab\nTesting", desc: "Third-party verified compounds for research accuracy and purity." },
  { icon: FlaskConical, title: "Research\nProtocols", desc: "Supporting structured research across various investigative models." },
  { icon: TrendingUp, title: "Industry\nDevelopments", desc: "Latest developments in research compounds and methodologies." },
];

const benefits = [
  "Research-grade compounds verified through third-party testing",
  "Educational content focused on compound mechanisms",
  "Community of research professionals and investigators",
  "Private research community access",
  "Industry insights and research updates",
  "Structured investigational protocols",
];

function Logo() {
  return (
    <div className="leading-none">
      <div className="font-display text-3xl font-bold tracking-tight">
        <span className="text-primary">TRU4M</span>
      </div>
      <div className="font-display text-xs tracking-[0.4em] text-foreground/80 mt-0.5">LABS</div>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="card-grad rounded-xl p-4 hover:border-primary/50 transition-all duration-300 group">
      <div className="relative">
        {product.discount && (
          <span className="absolute top-0 left-0 bg-primary text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            -{product.discount}
          </span>
        )}
        {product.hot && (
          <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            HOT
          </span>
        )}
        <div className="aspect-square bg-gradient-to-br from-primary/5 to-background rounded-lg flex items-center justify-center mb-3 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
      <h3 className="font-bold text-white text-sm mb-0.5">{product.name}</h3>
      <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
      <div className="flex items-center gap-2">
        <span className="text-primary font-bold text-sm">£{product.salePrice}</span>
        <span className="text-muted-foreground text-xs line-through">£{product.price}</span>
      </div>
      {product.soldOut ? (
        <button className="w-full mt-3 bg-white/10 text-white/50 rounded-md py-2 text-xs font-semibold cursor-not-allowed">
          SOLD OUT
        </button>
      ) : (
        <button className="w-full mt-3 bg-primary/20 hover:bg-primary text-white rounded-md py-2 text-xs font-semibold transition flex items-center justify-center gap-2">
          <ShoppingCart className="w-3 h-3" /> ADD TO CART
        </button>
      )}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="absolute top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <Logo />
          <ul className="hidden lg:flex items-center gap-8 text-sm">
            {navItems.map((n, i) => (
              <li key={n}>
                <a
                  href={`#${n.toLowerCase()}`}
                  className={`hover:text-primary transition-colors ${i === 0 ? "text-primary border-b-2 border-primary pb-1" : "text-foreground/90"}`}
                >
                  {n}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-display tracking-wider px-6 py-3 rounded-md text-sm red-glow transition"
          >
            <Send className="w-4 h-4" /> JOIN RESEARCH COMMUNITY
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-primary text-sm font-semibold tracking-[0.3em] mb-4">
              WELCOME TO TRU4M LABS
            </p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
              THE UK'S LEADING
              <br />
              <span className="text-primary">RESEARCH COMPOUND</span>
              <br />
              MANUFACTURER
            </h1>
            <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Precision Selective Androgen Receptor Modulators (SARMs) and research peptides for advanced investigational applications. Every compound is lab-tested for quality and consistency.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-display tracking-wider px-7 py-4 rounded-md red-glow transition"
              >
                <Beaker className="w-4 h-4" /> EXPLORE CATALOG
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-transparent border border-border hover:border-primary text-foreground font-display tracking-wider px-7 py-4 rounded-md transition"
              >
                <Send className="w-4 h-4" /> JOIN RESEARCH COMMUNITY
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
            <img
              src={heroLab}
              alt="TRU4M Labs research"
              width={1280}
              height={896}
              className="relative w-full h-auto rounded-xl"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 card-grad rounded-xl p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <f.icon className="w-7 h-7 text-primary shrink-0" />
                <span className="text-sm font-semibold whitespace-pre-line leading-tight">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERED FOR SCIENTIFIC PRECISION */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Engineered for <span className="text-primary">Scientific Precision</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
            Tru4m Labs offers high-integrity SARMs, peptides, and specialty materials tailored for structured research environments. Every compound is lab-tested to meet rigorous standards for quality and consistency.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card-grad rounded-xl p-6 text-center">
              <Award className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">Research Grade</h3>
              <p className="text-xs text-muted-foreground">High-purity compounds for advanced research applications</p>
            </div>
            <div className="card-grad rounded-xl p-6 text-center">
              <FlaskConical className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">Lab Tested</h3>
              <p className="text-xs text-muted-foreground">Third-party verified for identity and purity</p>
            </div>
            <div className="card-grad rounded-xl p-6 text-center">
              <Clock className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white mb-2">UK Based</h3>
              <p className="text-xs text-muted-foreground">Leading UK manufacturer and supplier</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-2">ABOUT</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold mb-2">
              <span className="text-primary">TRU4M</span> LABS
            </h3>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Tru4m Labs is the UK's leading manufacturer and supplier of cutting-edge, precision Selective Androgen Receptor Modulators (SARMs) and research peptides.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our catalog supports academic, laboratory, and investigational use only. Every compound undergoes rigorous third-party testing to meet high standards for quality, purity, and consistency.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[aboutMuscle, aboutDna, aboutLab].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-lg skew-card aspect-[3/4]">
                <img src={src} alt="Research laboratory" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH APPLICATIONS */}
      <section id="research" className="px-6 py-16">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-8 md:p-12">
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="h-px w-12 bg-primary" />
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-wider">
              RESEARCH APPLICATIONS
            </h2>
            <div className="h-px w-12 bg-primary" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {researchAreas.map((a) => (
              <div
                key={a.title}
                className="card-grad rounded-lg p-5 text-center hover:border-primary/60 transition"
              >
                <a.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <h4 className="font-display font-bold text-sm whitespace-pre-line mb-2">
                  {a.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Frequently Cited in <span className="text-primary">Research Settings</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by researchers and investigators for compound purity and research consistency
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="card-grad rounded-xl p-6">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-white/90 text-sm mb-3">"Very good product, service, great communication. I highly recommend them"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">David Cooper</p>
                  <p className="text-xs text-muted-foreground">Research Investigator</p>
                </div>
              </div>
            </div>
            <div className="card-grad rounded-xl p-6">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-white/90 text-sm mb-3">"Amazing customer service delivery, very professional. 5* definitely"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Rob Harriss</p>
                  <p className="text-xs text-muted-foreground">Research Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATALOG */}
      <section id="catalog" className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Research-Grade <span className="text-primary">Compounds</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              High-purity compounds trusted by professionals for investigative and laboratory use. Each product is verified through third-party testing.
            </p>
          </div>

          {/* BEST SELLERS - 4 Products */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h3 className="font-display text-xl font-bold">BEST SELLERS</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {bestSellers.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>

          {/* FEATURED COMPOUNDS - 6 Products */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-primary" />
              <h3 className="font-display text-xl font-bold">FEATURED COMPOUNDS</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {featured.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>

          {/* RESEARCH OFFERS (SALES) - 4 Products */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <ShoppingCart className="w-6 h-6 text-primary" />
              <h3 className="font-display text-xl font-bold">RESEARCH OFFERS</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {sales.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </div>
      </section>

      {/* DRIVEN BY DATA */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-8 md:p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Driven by Data. <span className="text-primary">Built for Research.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Every product undergoes third-party testing to meet rigorous purity and accuracy standards. 
            Our catalog supports structured study across a wide range of models and investigative settings.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div>
              <div className="text-primary text-2xl font-bold">50+</div>
              <div className="text-xs text-muted-foreground">Research Compounds</div>
            </div>
            <div>
              <div className="text-primary text-2xl font-bold">99%+</div>
              <div className="text-xs text-muted-foreground">Average Purity</div>
            </div>
            <div>
              <div className="text-primary text-2xl font-bold">3rd Party</div>
              <div className="text-xs text-muted-foreground">Lab Verified</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / EDUCATIONAL SECTION */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            Research <span className="text-primary">Education</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-grad rounded-xl p-6">
              <h3 className="font-bold text-white mb-2">What are SARMs, and how are they studied?</h3>
              <p className="text-sm text-muted-foreground">Selective Androgen Receptor Modulators (SARMs) are research compounds studied for their tissue-specific activity in investigational models.</p>
            </div>
            <div className="card-grad rounded-xl p-6">
              <h3 className="font-bold text-white mb-2">What's the difference between peptides and SARMs?</h3>
              <p className="text-sm text-muted-foreground">Peptides are chains of amino acids, while SARMs are non-steroidal compounds. Both are studied for different research applications.</p>
            </div>
            <div className="card-grad rounded-xl p-6">
              <h3 className="font-bold text-white mb-2">Research protocols and best practices</h3>
              <p className="text-sm text-muted-foreground">Proper research protocols ensure accurate data collection and reproducible results in laboratory settings.</p>
            </div>
            <div className="card-grad rounded-xl p-6">
              <h3 className="font-bold text-white mb-2">Quality assurance and testing standards</h3>
              <p className="text-sm text-muted-foreground">All compounds undergo rigorous third-party testing for identity, purity, and consistency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto card-grad rounded-xl p-8 md:p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
            Stay Informed. <span className="text-primary">Stay Ahead.</span>
          </h2>
          <p className="text-muted-foreground mb-6">
            Sign up for Research Updates and New Compound Releases
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-background border border-border rounded-md px-4 py-3 text-sm focus:border-primary outline-none"
            />
            <button className="bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-md text-sm transition">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            We respect your inbox. Only relevant updates — no spam, ever.
          </p>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-6 pb-10">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-6 grid lg:grid-cols-[1fr_auto] gap-6 items-center overflow-hidden relative">
          <div className="flex gap-4">
            <Shield className="w-10 h-10 text-primary shrink-0" />
            <div>
              <h4 className="font-display font-bold mb-1">RESEARCH DISCLAIMER</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                TRU4M LABS compounds are intended for educational, informational, and research purposes only. 
                All products are for laboratory research use only. Not for human consumption or clinical application. 
                Always follow proper research protocols and safety guidelines.
              </p>
            </div>
          </div>
          <img
            src={scientist}
            alt="Research scientist"
            loading="lazy"
            className="hidden lg:block w-64 h-32 object-cover rounded-md"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="px-6 py-12 border-t border-border/40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <Logo />
            <p className="text-xs tracking-[0.3em] text-muted-foreground mt-4">
              RESEARCH · EDUCATION · INNOVATION
            </p>
          </div>
          <div>
            <h5 className="font-display font-bold mb-4 text-sm tracking-wider">QUICK LINKS</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Home</a></li>
              <li><a href="#about" className="hover:text-primary">About Us</a></li>
              <li><a href="#research" className="hover:text-primary">Research Applications</a></li>
              <li><a href="#catalog" className="hover:text-primary">Research Catalog</a></li>
              <li><a href="#community" className="hover:text-primary">Community</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-display font-bold mb-4 text-sm tracking-wider">CONNECT</h5>
            <div className="space-y-3">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-border hover:border-primary rounded-md px-4 py-3 text-sm transition"
              >
                <Send className="w-4 h-4 text-primary" /> JOIN RESEARCH COMMUNITY
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-border hover:border-primary rounded-md px-4 py-3 text-sm transition"
              >
                <TikTokIcon className="w-4 h-4 text-primary" /> FOLLOW RESEARCH UPDATES
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          © 2024 TRU4M LABS. All Rights Reserved. For Research Use Only.
        </div>
      </footer>
    </div>
  );
}

export default Index;