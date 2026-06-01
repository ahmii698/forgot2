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
  Beaker,
  Microscope,
  FileText,
  Award,
  Clock,
  Star,
} from "lucide-react";
import heroLab from "../assets/hero-lab.jpg";
import aboutMuscle from "../assets/about-muscle.jpg";
import aboutDna from "../assets/about-dna.jpg";
import aboutLab from "../assets/about-lab.jpg";
import bottleMolecules from "../assets/bottle-molecules.jpg";
import scientist from "../assets/scientist.jpg";
import logo from "../assets/87.jpeg";

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z" />
  </svg>
);

const TIKTOK_URL = "https://www.tiktok.com/@tru4mlabs?_r=1&_t=ZN-96ZwYzI26nm";
const TELEGRAM_URL = "https://t.me/+NGRfhcu1tJw3ZjJk";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Research", id: "research" },
  { name: "Community", id: "community-banner" },
  { name: "Contact", id: "contact" },
];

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
    <div className="flex items-center gap-3">
      <img src={logo} alt="TRU4M LABS Logo" className="h-20 md:h-32 w-auto" />
    </div>
  );
}

function CTA() {
  return (
    <section id="community-banner" className="px-6 py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 p-10 md:p-16 text-center min-h-[400px] flex items-center justify-center">
          {/* Background Image - Changed to about-dna.jpg */}
          <div className="absolute inset-0 z-0">
            <img 
              src={aboutDna} 
              alt="Community background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/70" />
          </div>
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 z-0" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              READY TO JOIN
              <br />
              <span className="text-primary">THE COMMUNITY?</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto text-sm md:text-base text-white/80">
              Join TRU4M LABS today and become part of a growing research community focused on education, discussions, and innovation.
            </p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-sm font-bold text-white shadow-[0_0_40px_-5px] shadow-primary/70 hover:bg-primary/90 transition"
            >
              <Send className="h-4 w-4" /> JOIN THE TELEGRAM COMMUNITY
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className="absolute top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex items-center justify-between">
          <button onClick={() => scrollToSection("home")} className="cursor-pointer">
            <Logo />
          </button>
          <ul className="hidden lg:flex items-center gap-8 text-sm">
            {navItems.map((item, i) => (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`hover:text-primary transition-colors ${i === 0 ? "text-primary border-b-2 border-primary pb-1" : "text-foreground/90"} cursor-pointer`}
                >
                  {item.name}
                </button>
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

      {/* HERO - Home Section */}
      <section id="home" className="relative pt-40 md:pt-32 pb-12 px-4 md:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-primary text-xs md:text-sm font-semibold tracking-[0.3em] mb-4">
              WELCOME TO TRU4M LABS
            </p>
            <h1 className="font-display text-3xl md:text-5xl lg:text-7xl font-bold leading-[1.05] mb-6">
              THE UK'S LEADING
              <br />
              <span className="text-primary">RESEARCH COMPOUND</span>
              <br />
              MANUFACTURER
            </h1>
            <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed text-sm md:text-base">
              Precision Selective Androgen Receptor Modulators (SARMs) and research peptides for advanced investigational applications. Every compound is lab-tested for quality and consistency.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <button
                onClick={() => scrollToSection("community-banner")}
                className="inline-flex items-center gap-2 md:gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-display tracking-wider px-5 md:px-7 py-3 md:py-4 rounded-md text-xs md:text-sm red-glow transition cursor-pointer"
              >
                <Send className="w-3 h-3 md:w-4 md:h-4" /> JOIN COMMUNITY
              </button>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 md:gap-3 bg-transparent border border-border hover:border-primary text-foreground font-display tracking-wider px-5 md:px-7 py-3 md:py-4 rounded-md text-xs md:text-sm transition"
              >
                <Send className="w-3 h-3 md:w-4 md:h-4" /> JOIN RESEARCH COMMUNITY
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

        <div className="max-w-7xl mx-auto mt-8 md:mt-12 card-grad rounded-xl p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-2 md:gap-3">
                <f.icon className="w-5 h-5 md:w-7 md:h-7 text-primary shrink-0" />
                <span className="text-xs md:text-sm font-semibold whitespace-pre-line leading-tight">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERED FOR SCIENTIFIC PRECISION */}
      <section className="px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Engineered for <span className="text-primary">Scientific Precision</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-8 md:mb-12 text-sm md:text-base">
            Tru4m Labs offers high-integrity SARMs, peptides, and specialty materials tailored for structured research environments. Every compound is lab-tested to meet rigorous standards for quality and consistency.
          </p>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            <div className="card-grad rounded-xl p-4 md:p-6 text-center">
              <Award className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white text-sm md:text-base mb-2">Research Grade</h3>
              <p className="text-xs text-muted-foreground">High-purity compounds for advanced research applications</p>
            </div>
            <div className="card-grad rounded-xl p-4 md:p-6 text-center">
              <FlaskConical className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white text-sm md:text-base mb-2">Lab Tested</h3>
              <p className="text-xs text-muted-foreground">Third-party verified for identity and purity</p>
            </div>
            <div className="card-grad rounded-xl p-4 md:p-6 text-center">
              <Clock className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-3" />
              <h3 className="font-bold text-white text-sm md:text-base mb-2">UK Based</h3>
              <p className="text-xs text-muted-foreground">Leading UK manufacturer and supplier</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-4 md:px-6 py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-2">ABOUT</h2>
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
              <span className="text-primary">TRU4M</span> LABS
            </h3>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-muted-foreground mb-4 leading-relaxed text-sm md:text-base">
              Tru4m Labs is the UK's leading manufacturer and supplier of cutting-edge, precision Selective Androgen Receptor Modulators (SARMs) and research peptides.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              Our catalog supports academic, laboratory, and investigational use only. Every compound undergoes rigorous third-party testing to meet high standards for quality, purity, and consistency.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {[aboutMuscle, aboutDna, aboutLab].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-lg skew-card aspect-[3/4]">
                <img src={src} alt="Research laboratory" loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH APPLICATIONS */}
      <section id="research" className="px-4 md:px-6 py-12 md:py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-6 md:p-8 lg:p-12">
          <div className="flex items-center justify-center gap-4 mb-8 md:mb-10">
            <div className="h-px w-8 md:w-12 bg-primary" />
            <h2 className="font-display text-xl md:text-2xl lg:text-3xl font-bold tracking-wider">
              RESEARCH APPLICATIONS
            </h2>
            <div className="h-px w-8 md:w-12 bg-primary" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {researchAreas.map((a) => (
              <div
                key={a.title}
                className="card-grad rounded-lg p-3 md:p-5 text-center hover:border-primary/60 transition"
              >
                <a.icon className="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-2 md:mb-3" />
                <h4 className="font-display font-bold text-xs md:text-sm whitespace-pre-line mb-1 md:mb-2">
                  {a.title}
                </h4>
                <p className="text-[10px] md:text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Frequently Cited in <span className="text-primary">Research Settings</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
              Trusted by researchers and investigators for compound purity and research consistency
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="card-grad rounded-xl p-5 md:p-6">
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
            <div className="card-grad rounded-xl p-5 md:p-6">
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

      {/* CTA BANNER - Community Section */}
      <CTA />

      {/* DRIVEN BY DATA */}
      <section className="px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-6 md:p-8 lg:p-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Driven by Data. <span className="text-primary">Built for Research.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 text-sm md:text-base">
            Every product undergoes third-party testing to meet rigorous purity and accuracy standards. 
            Our catalog supports structured study across a wide range of models and investigative settings.
          </p>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
            <div>
              <div className="text-primary text-xl md:text-2xl font-bold">50+</div>
              <div className="text-xs text-muted-foreground">Research Compounds</div>
            </div>
            <div>
              <div className="text-primary text-xl md:text-2xl font-bold">99%+</div>
              <div className="text-xs text-muted-foreground">Average Purity</div>
            </div>
            <div>
              <div className="text-primary text-xl md:text-2xl font-bold">3rd Party</div>
              <div className="text-xs text-muted-foreground">Lab Verified</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / EDUCATIONAL SECTION */}
      <section className="px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8 md:mb-10">
            Research <span className="text-primary">Education</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <div className="card-grad rounded-xl p-5 md:p-6">
              <h3 className="font-bold text-white text-sm md:text-base mb-2">What are SARMs, and how are they studied?</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Selective Androgen Receptor Modulators (SARMs) are research compounds studied for their tissue-specific activity in investigational models.</p>
            </div>
            <div className="card-grad rounded-xl p-5 md:p-6">
              <h3 className="font-bold text-white text-sm md:text-base mb-2">What's the difference between peptides and SARMs?</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Peptides are chains of amino acids, while SARMs are non-steroidal compounds. Both are studied for different research applications.</p>
            </div>
            <div className="card-grad rounded-xl p-5 md:p-6">
              <h3 className="font-bold text-white text-sm md:text-base mb-2">Research protocols and best practices</h3>
              <p className="text-xs md:text-sm text-muted-foreground">Proper research protocols ensure accurate data collection and reproducible results in laboratory settings.</p>
            </div>
            <div className="card-grad rounded-xl p-5 md:p-6">
              <h3 className="font-bold text-white text-sm md:text-base mb-2">Quality assurance and testing standards</h3>
              <p className="text-xs md:text-sm text-muted-foreground">All compounds undergo rigorous third-party testing for identity, purity, and consistency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="px-4 md:px-6 py-12 md:py-16">
        <div className="max-w-4xl mx-auto card-grad rounded-xl p-6 md:p-8 lg:p-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
            Stay Informed. <span className="text-primary">Stay Ahead.</span>
          </h2>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">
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
      <section className="px-4 md:px-6 pb-10">
        <div className="max-w-7xl mx-auto card-grad rounded-xl p-5 md:p-6 grid lg:grid-cols-[1fr_auto] gap-6 items-center overflow-hidden relative">
          <div className="flex gap-4">
            <Shield className="w-8 h-8 md:w-10 md:h-10 text-primary shrink-0" />
            <div>
              <h4 className="font-display font-bold mb-1 text-sm md:text-base">RESEARCH DISCLAIMER</h4>
              <p className="text-[10px] md:text-xs text-muted-foreground leading-relaxed">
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
            className="hidden lg:block w-48 md:w-64 h-24 md:h-32 object-cover rounded-md"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="px-4 md:px-6 py-8 md:py-12 border-t border-border/40 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <img src={logo} alt="TRU4M LABS Logo" className="h-20 md:h-28 w-auto" />
            </div>
            <p className="text-[10px] md:text-xs tracking-[0.3em] text-muted-foreground mt-2">
              RESEARCH · EDUCATION · INNOVATION
            </p>
          </div>
          <div>
            <h5 className="font-display font-bold mb-4 text-sm tracking-wider">QUICK LINKS</h5>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => scrollToSection("home")} className="hover:text-primary cursor-pointer">Home</button></li>
              <li><button onClick={() => scrollToSection("about")} className="hover:text-primary cursor-pointer">About Us</button></li>
              <li><button onClick={() => scrollToSection("research")} className="hover:text-primary cursor-pointer">Research Applications</button></li>
              <li><button onClick={() => scrollToSection("community-banner")} className="hover:text-primary cursor-pointer">Community</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-primary cursor-pointer">Contact</button></li>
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
        <div className="max-w-7xl mx-auto mt-8 md:mt-10 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          © 2024 TRU4M LABS. All Rights Reserved. For Research Use Only.
        </div>
      </footer>
    </div>
  );
}

export default Index;