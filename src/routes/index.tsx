import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Calendar,
  Star,
  Award,
  ShieldCheck,
  Sparkles,
  Smile,
  Baby,
  Scissors,
  Zap,
  Brackets,
  Wand2,
  Stethoscope,
  Microscope,
  HeartHandshake,
  ScanLine,
  CalendarCheck,
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import heroClinic from "@/assets/hero-clinic.jpg";
import doctorImg from "@/assets/doctor.jpg";
import smileImg from "@/assets/smile.jpg";
import ba1 from "@/assets/before-after-1.jpg";
import ba3 from "@/assets/before-after-3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const CLINIC = {
  name: "[Clinic Name]",
  doctor: "[Doctor Name]",
  location: "[City, State]",
  phone: "[Phone Number]",
  whatsapp: "[WhatsApp Number]",
  email: "hello@clinic.com",
  address: "[Full Clinic Address], [City, State]",
  maps: "[Google Maps Link]",
};

const waHref = `https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "") || ""}`;
const telHref = `tel:${CLINIC.phone.replace(/\s+/g, "")}`;

const nav = [
  { label: "About", href: "#about" },
  { label: "Doctor", href: "#doctor" },
  { label: "Treatments", href: "#treatments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const treatments = [
  { icon: ScanLine, title: "Dental Implants", desc: "Permanent, natural-looking tooth replacement with titanium precision." },
  { icon: Zap, title: "Root Canal Treatment", desc: "Pain-free endodontics using advanced rotary techniques." },
  { icon: Brackets, title: "Braces & Aligners", desc: "Discreet clear aligners and modern orthodontics for every age." },
  { icon: Wand2, title: "Smile Makeover", desc: "A fully customised transformation designed around your face." },
  { icon: Sparkles, title: "Teeth Whitening", desc: "Professional-grade whitening for a radiant, luminous smile." },
  { icon: Smile, title: "Veneers", desc: "Ultra-thin porcelain veneers hand-crafted for a flawless finish." },
  { icon: Baby, title: "Pediatric Dentistry", desc: "Gentle, playful care that makes kids love the dentist." },
  { icon: Scissors, title: "Tooth Extraction", desc: "Safe, minimally invasive removals with quick recovery." },
];

const why = [
  { icon: Award, title: "Experienced Doctors", desc: "Decades of combined clinical excellence." },
  { icon: Microscope, title: "Advanced Technology", desc: "Digital scanners, lasers & CAD/CAM precision." },
  { icon: HeartHandshake, title: "Pain-Free Treatment", desc: "Modern anesthesia for total comfort." },
  { icon: ShieldCheck, title: "Sterilization Protocol", desc: "Hospital-grade hygiene, every visit." },
  { icon: ScanLine, title: "Digital X-rays", desc: "Low-radiation imaging in seconds." },
  { icon: CalendarCheck, title: "Easy Appointments", desc: "Book online, WhatsApp or by phone." },
];

const testimonials = [
  { name: "Priya S.", text: "Absolutely the best dental experience I've ever had. The clinic feels like a luxury spa and my smile has never looked better.", rating: 5 },
  { name: "Ahmed R.", text: "Painless root canal — I couldn't believe it. Warm staff, world-class technology. Highly recommend to anyone in [City].", rating: 5 },
  { name: "Sophia L.", text: "My veneers are stunning and completely natural. [Doctor Name] is an artist. Worth every penny.", rating: 5 },
  { name: "Marcus T.", text: "Brought my two kids and they actually want to come back. Gentle, patient, incredibly professional team.", rating: 5 },
];

const gallery = [
  { src: ba1, label: "Teeth Whitening" },
  { src: smileImg, label: "Smile Makeover" },
  { src: ba3, label: "Aligners" },
];

const faqs = [
  { q: "How do I book my first appointment?", a: "Use the booking form below, tap the WhatsApp button, or call us directly. We usually confirm within an hour during clinic hours." },
  { q: "Are your treatments pain-free?", a: "Yes. We use modern anesthesia, gentle techniques, and calming protocols to make every visit comfortable — even for anxious patients." },
  { q: "Do you accept insurance?", a: "We work with most major insurance providers and offer transparent pricing plus flexible payment plans for larger treatments." },
  { q: "How long does a smile makeover take?", a: "It depends on the plan, but most smile makeovers are completed in 2–4 visits over a few weeks, including design previews." },
  { q: "Is the clinic child-friendly?", a: "Absolutely. Our pediatric team specialises in making children feel safe, and the clinic has a dedicated space to keep them relaxed." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Doctor />
      <Treatments />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <Booking />
      <MapSection />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ============ NAV ============ */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-card py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 min-w-0">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-navy shadow-gold">
            <Sparkles className="h-5 w-5 text-gold" />
          </div>
          <span className="font-display text-lg font-bold truncate">{CLINIC.name}</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={telHref} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-2">
            <Phone className="h-4 w-4 text-gold" /> {CLINIC.phone}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-gradient-navy px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-luxury hover:shadow-gold transition-all hover:-translate-y-0.5"
          >
            Book Now
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden grid h-10 w-10 place-items-center rounded-xl glass"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-6 mt-3 rounded-2xl glass p-6 animate-fade-up shadow-card">
          <div className="flex flex-col gap-4">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-foreground/80 hover:text-primary"
              >
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-gradient-navy px-5 py-3 text-center text-sm font-semibold text-primary-foreground">
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen bg-gradient-hero pt-32 pb-20 overflow-hidden">
      {/* soft gold orbs */}
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="absolute top-1/3 -left-32 h-[400px] w-[400px] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 gold-border shadow-card">
            <Star className="h-4 w-4 text-gold fill-gold" />
            <span className="text-xs font-semibold tracking-wider uppercase text-primary">Premium Dental Care · {CLINIC.location}</span>
          </div>

          <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Creating <span className="italic text-gold">Healthy</span> &<br />
            Beautiful <span className="bg-gradient-navy bg-clip-text text-transparent">Smiles</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            World-class dentistry, spa-like comfort, and effortless booking.
            Experience dental care redesigned by <span className="font-semibold text-foreground">{CLINIC.doctor}</span>.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-navy px-7 py-4 text-sm font-semibold text-primary-foreground shadow-luxury hover:shadow-gold transition-all hover:-translate-y-0.5"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full glass gold-border px-7 py-4 text-sm font-semibold text-primary hover:shadow-gold transition-all"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              WhatsApp Now
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              ["15+", "Years"],
              ["10k+", "Smiles"],
              ["4.9★", "Rating"],
            ].map(([n, l]) => (
              <div key={l as string}>
                <dt className="font-display text-3xl font-bold text-primary">{n}</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-6 bg-gradient-gold opacity-20 blur-3xl rounded-[3rem]" />
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-luxury gold-border">
            <img
              src={heroClinic}
              alt="Luxury dental clinic interior"
              width={1920}
              height={1280}
              className="w-full h-[520px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-luxury gold-border max-w-[240px] animate-float">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-gold">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Certified</p>
                <p className="text-sm font-semibold">ISO 9001 Clinic</p>
              </div>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-luxury gold-border animate-float" style={{ animationDelay: "1s" }}>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-gold fill-gold" />
              ))}
            </div>
            <p className="mt-1 text-xs font-semibold">2,000+ Google reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="absolute inset-0 bg-gradient-gold opacity-20 blur-3xl" />
          <img
            src={smileImg}
            alt="Beautiful smile"
            width={1600}
            height={1000}
            loading="lazy"
            className="relative rounded-[2rem] w-full h-[480px] object-cover shadow-luxury gold-border"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionKicker>About the Clinic</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            A modern sanctuary for <span className="italic text-gold">confident</span> smiles.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            {CLINIC.name} was founded on one simple belief: exceptional dentistry deserves an
            exceptional environment. Since day one, we've combined internationally trained
            clinicians with hospital-grade technology and the calm of a five-star hotel.
          </p>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Our mission is to redefine how you experience the dentist — from the moment you walk in
            to the smile you take home.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {[
              ["Personalised", "Every plan is designed around you."],
              ["Transparent", "Clear pricing, no surprises, ever."],
              ["Effortless", "Book online in under a minute."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl p-5 bg-secondary/40 gold-border">
                <p className="font-display font-bold text-primary">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ DOCTOR ============ */
function Doctor() {
  return (
    <section id="doctor" className="py-24 md:py-32 bg-gradient-hero relative overflow-hidden">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-gradient-gold opacity-15 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[420px_1fr] gap-16 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-gold opacity-25 blur-2xl rounded-[3rem]" />
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-luxury gold-border aspect-[4/5]">
            <img src={doctorImg} alt={CLINIC.doctor} width={1024} height={1280} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 glass rounded-2xl p-5 shadow-luxury gold-border">
            <p className="font-display font-bold text-primary text-lg">{CLINIC.doctor}</p>
            <p className="text-sm text-muted-foreground">BDS, MDS · Founder & Chief Dentist</p>
          </div>
        </div>

        <div>
          <SectionKicker>Meet the Doctor</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Warmth, precision, and a <span className="italic text-gold">true artist's</span> eye.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            With over 15 years of clinical excellence and training across leading institutions,
            {" "}{CLINIC.doctor} blends surgical precision with an artist's sensitivity to design smiles that
            feel authentically yours.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {[
              { icon: Award, label: "15+ Years Experience" },
              { icon: Stethoscope, label: "10,000+ Successful Treatments" },
              { icon: Sparkles, label: "Cosmetic Dentistry Fellow" },
              { icon: HeartHandshake, label: "Patient-First Philosophy" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card gold-border">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-gold">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <p className="font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ TREATMENTS ============ */
function Treatments() {
  return (
    <section id="treatments" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <SectionKicker>Treatments</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Signature <span className="italic text-gold">treatments</span>, designed around you.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From routine care to full smile transformations — every treatment uses the world's most advanced technology.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group relative rounded-3xl bg-card p-7 shadow-card gold-border transition-all duration-300 hover:-translate-y-2 hover:shadow-luxury overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover:opacity-10 transition-opacity" />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-navy shadow-gold">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-gold transition-colors">
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ WHY US ============ */
function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-gradient-navy text-primary-foreground relative overflow-hidden">
      <div className="absolute top-1/4 -left-40 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute bottom-0 -right-40 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-gold">
            <span className="h-px w-8 bg-gold" /> Why Choose Us
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Six reasons patients travel across <span className="italic text-gold">{CLINIC.location}</span> to see us.
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {why.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-dark rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-gold">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-primary-foreground">{title}</h3>
              <p className="mt-3 text-sm text-primary-foreground/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  return (
    <section id="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <SectionKicker className="justify-center">Patient Testimonials</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Loved by our <span className="italic text-gold">patients</span>.
          </h2>
          <div className="mt-6 flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-gold fill-gold" />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">4.9 · Verified Google Reviews</span>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-3xl bg-card p-7 shadow-card gold-border flex flex-col">
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-gold fill-gold" />
                ))}
              </div>
              <blockquote className="mt-5 text-foreground/80 leading-relaxed flex-1">"{t.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-navy text-gold font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">Verified patient</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ GALLERY ============ */
function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <SectionKicker>Before & After</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Real smiles. <span className="italic text-gold">Real transformations.</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {gallery.map((g, i) => (
            <figure
              key={i}
              className="group relative rounded-3xl overflow-hidden shadow-luxury gold-border aspect-[4/5]"
            >
              <img
                src={g.src}
                alt={g.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent opacity-80" />
              <figcaption className="absolute bottom-0 inset-x-0 p-6">
                <span className="inline-block text-xs uppercase tracking-widest text-gold font-semibold">Case Study</span>
                <p className="mt-1 font-display text-2xl font-bold text-primary-foreground">{g.label}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ BOOKING ============ */
function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[900px] bg-gradient-gold opacity-15 blur-3xl rounded-full" />
      <div className="relative mx-auto max-w-6xl px-6 grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div>
          <SectionKicker>Book Appointment</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Reserve your <span className="italic text-gold">private consultation</span>.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Tell us a little about you and pick a time that suits. We'll confirm within an hour during clinic hours.
          </p>

          <div className="mt-10 space-y-4">
            <ContactRow icon={Phone} label="Call us" value={CLINIC.phone} href={telHref} />
            <ContactRow icon={MessageCircle} label="WhatsApp" value={CLINIC.whatsapp} href={waHref} />
            <ContactRow icon={MapPin} label="Visit" value={CLINIC.address} href={CLINIC.maps} />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl bg-card p-8 md:p-10 shadow-luxury gold-border"
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-gold">
                <CalendarCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">Request received</h3>
              <p className="mt-3 text-muted-foreground">Thank you — we'll confirm your appointment shortly.</p>
            </div>
          ) : (
            <div className="grid gap-5">
              <Field label="Full Name" name="name" placeholder="Your name" required />
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" required />
                <Field label="Preferred Date" name="date" type="date" required />
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Treatment</label>
                <select
                  name="treatment"
                  className="rounded-xl border border-border bg-background px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition"
                  required
                >
                  <option value="">Select a treatment</option>
                  {treatments.map((t) => (
                    <option key={t.title}>{t.title}</option>
                  ))}
                  <option>General Consultation</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us anything we should know..."
                  className="rounded-xl border border-border bg-background px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition resize-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-navy px-8 py-4 text-sm font-semibold text-primary-foreground shadow-luxury hover:shadow-gold transition-all hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div className="grid gap-2">
      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="rounded-xl border border-border bg-background px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition"
      />
    </div>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href: string }) {
  return (
    <a href={href} className="group flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card gold-border hover:shadow-luxury transition-all">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-gold">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="font-semibold truncate group-hover:text-primary transition-colors">{value}</p>
      </div>
    </a>
  );
}

/* ============ MAP ============ */
function MapSection() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl overflow-hidden shadow-luxury gold-border aspect-[16/6] bg-secondary">
          <iframe
            title="Clinic Location"
            src="https://www.google.com/maps?q=dental+clinic&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <SectionKicker className="justify-center">FAQ</SectionKicker>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Everything you need to <span className="italic text-gold">know</span>.
          </h2>
        </div>
        <div className="mt-12 grid gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl bg-card shadow-card gold-border overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-display font-semibold text-lg">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-gold shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed animate-fade-up">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="bg-gradient-navy text-primary-foreground pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-gold">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <span className="font-display text-lg font-bold">{CLINIC.name}</span>
          </div>
          <p className="mt-4 text-primary-foreground/70 text-sm leading-relaxed">
            Premium dental care in {CLINIC.location}. Redefining how you experience the dentist.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full glass-dark hover:bg-gold/20 transition">
                <Icon className="h-4 w-4 text-gold" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display font-bold text-gold uppercase tracking-widest text-xs">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={telHref}>{CLINIC.phone}</a></li>
            <li className="flex items-start gap-3"><MessageCircle className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={waHref}>{CLINIC.whatsapp}</a></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-gold shrink-0" /><a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /><span>{CLINIC.address}</span></li>
          </ul>
        </div>

        <div>
          <p className="font-display font-bold text-gold uppercase tracking-widest text-xs">Quick Links</p>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-gold transition">{n.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display font-bold text-gold uppercase tracking-widest text-xs">Hours</p>
          <ul className="mt-5 space-y-2 text-sm text-primary-foreground/80">
            <li className="flex justify-between"><span>Mon – Fri</span><span>9:00 – 20:00</span></li>
            <li className="flex justify-between"><span>Saturday</span><span>10:00 – 18:00</span></li>
            <li className="flex justify-between"><span>Sunday</span><span>By appt.</span></li>
          </ul>
          <a href={CLINIC.maps} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">
            <MapPin className="h-4 w-4" /> Get directions
          </a>
        </div>
      </div>

      <div className="relative mt-14 pt-8 border-t border-white/10 mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
        <p>© {new Date().getFullYear()} {CLINIC.name}. All rights reserved.</p>
        <p>Crafted with care · Premium dental design</p>
      </div>
    </footer>
  );
}

/* ============ FLOATING WHATSAPP ============ */
function FloatingWhatsApp() {
  return (
    <a
      href={waHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-40" />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500 shadow-luxury hover:scale-110 transition-transform">
        <MessageCircle className="h-7 w-7 text-white" />
      </span>
    </a>
  );
}

/* ============ HELPERS ============ */
function SectionKicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-gold ${className}`}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </span>
  );
}
