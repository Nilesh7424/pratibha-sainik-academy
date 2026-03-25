import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Dumbbell,
  Facebook,
  Flag,
  GraduationCap,
  Home,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Phone,
  Shield,
  Star,
  Target,
  Trophy,
  Twitter,
  Users,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Gallery", href: "#gallery" },
  { label: "Faculty", href: "#faculty" },
  { label: "Contact", href: "#contact" },
];

const COURSES = [
  {
    icon: <Shield className="w-8 h-8" />,
    name: "Sainik School",
    sub: "Class 6 & 9",
    duration: "1 Year",
    fee: "₹45,000/year",
    batches: "Morning & Evening",
    tag: "Most Popular",
    gradientStyle:
      "linear-gradient(135deg, oklch(0.14 0.06 255), oklch(0.22 0.065 255))",
  },
  {
    icon: <Flag className="w-8 h-8" />,
    name: "Rashtariya Military School",
    sub: "Class 6 & 9",
    duration: "1 Year",
    fee: "₹50,000/year",
    batches: "Morning & Afternoon",
    tag: null,
    gradientStyle:
      "linear-gradient(135deg, oklch(0.10 0.05 255), oklch(0.14 0.06 255))",
  },
  {
    icon: <Target className="w-8 h-8" />,
    name: "Navodaya School",
    sub: "Class 6 & 9",
    duration: "2 Years",
    fee: "₹60,000/year",
    batches: "Morning only",
    tag: "Premium",
    gradientStyle:
      "linear-gradient(135deg, oklch(0.14 0.06 255), oklch(0.22 0.065 255))",
  },
  {
    icon: <Award className="w-8 h-8" />,
    name: "RIMC",
    sub: "Rashtriya Indian Military College",
    duration: "6 Months",
    fee: "₹25,000",
    batches: "Weekend",
    tag: null,
    gradientStyle:
      "linear-gradient(135deg, oklch(0.10 0.05 255), oklch(0.14 0.06 255))",
  },
];

const FEATURES = [
  {
    icon: <GraduationCap className="w-7 h-7" />,
    title: "Experienced Faculty",
    desc: "50+ expert teachers with defence background and years of coaching experience.",
  },
  {
    icon: <Trophy className="w-7 h-7" />,
    title: "Proven Track Record",
    desc: "95% selection rate over 15 years — results that speak for themselves.",
  },
  {
    icon: <BookOpen className="w-7 h-7" />,
    title: "Comprehensive Study Material",
    desc: "Custom-designed CBSE-aligned content with practice papers and revision notes.",
  },
  {
    icon: <Home className="w-7 h-7" />,
    title: "Hostel Facility",
    desc: "Safe, supervised residential accommodation for outstation students.",
  },
  {
    icon: <Monitor className="w-7 h-7" />,
    title: "Regular Mock Tests",
    desc: "Weekly tests simulating actual exam pattern for confidence-building.",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Personal Mentoring",
    desc: "Individual attention and progress tracking with dedicated mentors.",
  },
];

const TOPPERS = [
  {
    name: "Arjun Sharma",
    rank: "AIR 1",
    school: "Sainik School Korukonda",
    year: "2024",
    initials: "AS",
  },
  {
    name: "Priya Singh",
    rank: "AIR 3",
    school: "RMS Ajmer",
    year: "2024",
    initials: "PS",
  },
  {
    name: "Rohit Kumar",
    rank: "AIR 2",
    school: "Sainik School Rewari",
    year: "2023",
    initials: "RK",
  },
  {
    name: "Ananya Patel",
    rank: "AIR 5",
    school: "RMS Bangalore",
    year: "2023",
    initials: "AP",
  },
  {
    name: "Vikram Rao",
    rank: "AIR 1",
    school: "NDA Batch 150",
    year: "2023",
    initials: "VR",
  },
];

const GALLERY_ITEMS = [
  {
    label: "Classrooms",
    img: "/assets/generated/gallery-classroom.dim_400x300.jpg",
    icon: <Monitor className="w-8 h-8" />,
  },
  {
    label: "Library",
    img: "/assets/generated/gallery-library.dim_400x300.jpg",
    icon: <BookOpen className="w-8 h-8" />,
  },
  { label: "Computer Lab", img: null, icon: <Monitor className="w-8 h-8" /> },
  { label: "Sports Ground", img: null, icon: <Dumbbell className="w-8 h-8" /> },
  { label: "Hostel", img: null, icon: <Home className="w-8 h-8" /> },
  {
    label: "Parade Ground",
    img: "/assets/generated/gallery-parade.dim_400x300.jpg",
    icon: <Shield className="w-8 h-8" />,
  },
];

const TESTIMONIALS = [
  {
    name: "Suresh Sharma",
    role: "Parent of Arjun (Sainik School)",
    text: "The faculty here is exceptional — they don't just teach, they mentor. My son's confidence grew tremendously. The structured curriculum and mock tests gave him the edge he needed to secure AIR 1.",
    rating: 5,
    initials: "SS",
  },
  {
    name: "Priya Singh",
    role: "Student — RMS Ajmer (AIR 3)",
    text: "The structured approach and regular mock tests made all the difference. The teachers knew exactly what the exam required and trained us accordingly. I owe my selection to Pratibha Sainik Academy.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Deepak Kumar",
    role: "Parent of Rohit (NDA)",
    text: "Best decision we made for our son's career. The disciplined environment, experienced retired army officers as faculty, and comprehensive study material set this institute apart from all others.",
    rating: 5,
    initials: "DK",
  },
];

const FACULTY = [
  {
    name: "Sub. Richhpal Singh (Retd.)",
    role: "Director",
    qual: "Director Ex-Indian Army | 30+ Years Service",
    initials: "RS",
    subject: "Leadership & Strategy",
  },
  {
    name: "Er. Nekee Ram",
    role: "Mathematics HOD",
    qual: "Mathematics | 10+ Years Experience",
    initials: "SV",
    subject: "Mathematics",
  },
  {
    name: "Ajay Kumar",
    role: "Reasoning HOD",
    qual: "Reasoning HOD, 9+ Years Experience",
    initials: "AK",
    subject: "Reasoning",
  },
  {
    name: "Nilesh Choudhary",
    role: "Management Director",
    qual: "Management Director",
    initials: "NC",
    subject: "Management",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].slice(0, count).map((n) => (
        <Star key={n} className="w-4 h-4 fill-saffron text-saffron" />
      ))}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    className: "",
    program: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMobileMenuOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.className ||
      !formData.program
    ) {
      toast.error("Please fill all required fields.");
      return;
    }
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(false);
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submitEnquiry(
        formData.name,
        formData.phone,
        formData.email,
        formData.program,
        formData.className,
        formData.message || null,
      );
      setSubmitSuccess(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        className: "",
        program: "",
        message: "",
      });
      toast.success("Enquiry submitted! We'll contact you shortly.");
    } catch {
      setSubmitError(true);
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen font-body bg-white">
      <Toaster position="top-right" />

      {/* ===== STICKY HEADER ===== */}
      <header
        data-ocid="header.section"
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "header-scrolled" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.14 0.06 255)" }}
              >
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <div
                  className="font-display font-bold text-lg leading-tight"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  Pratibha Sainik Academy
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: "oklch(0.65 0.18 50)" }}
                >
                  Sikar, Rajasthan
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className="nav-link text-sm font-medium hover:text-primary transition-colors"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <Button
                data-ocid="header.primary_button"
                className="hidden lg:inline-flex font-semibold"
                style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
                asChild
              >
                <a href="#enquiry">Enroll Now</a>
              </Button>
              <button
                type="button"
                data-ocid="mobile.toggle"
                className="lg:hidden p-2 rounded-md"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border shadow-lg">
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={handleNavClick}
                  className="py-2 font-medium text-sm border-b border-border last:border-0"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  {link.label}
                </a>
              ))}
              <Button
                data-ocid="header.primary_button"
                className="w-full font-semibold mt-2"
                style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
                asChild
              >
                <a href="#enquiry">Enroll Now</a>
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* ===== HERO SECTION ===== */}
      <section
        id="home"
        data-ocid="hero.section"
        className="relative min-h-screen flex flex-col justify-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.10 0.05 255) 0%, oklch(0.14 0.06 255) 50%, oklch(0.18 0.065 255) 100%)",
        }}
      >
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-banner.dim_1200x500.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.75) 60%, rgba(10,22,40,0.85) 100%)",
          }}
        />

        {/* Decorative elements */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 z-[2]"
          style={{ background: "oklch(0.65 0.18 50)", filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 z-[2]"
          style={{ background: "oklch(0.65 0.18 50)", filter: "blur(60px)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{
              background: "rgba(220,100,0,0.15)",
              border: "1px solid rgba(220,100,0,0.35)",
              color: "oklch(0.75 0.16 55)",
            }}
          >
            <Shield className="w-4 h-4" />
            Trusted Since 2021 • Sikar, Rajasthan
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4">
            PRATIBHA SAINIK
            <span className="block" style={{ color: "oklch(0.72 0.17 55)" }}>
              ACADEMY
            </span>
          </h1>
          <p className="text-xl sm:text-2xl font-medium text-white/90 mb-3">
            Shaping Tomorrow's Warriors, Today
          </p>
          <p className="text-base sm:text-lg text-white/70 mb-10 max-w-xl">
            Expert coaching for Sainik School | Military School | Navodaya
            School | RIMC entrance exams. Join India's most trusted defence
            coaching institute.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button
              data-ocid="hero.primary_button"
              size="lg"
              className="text-base font-bold px-8 py-6 shadow-saffron hover:opacity-90 transition-opacity"
              style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
              asChild
            >
              <a href="#enquiry">
                Enroll Now <ChevronRight className="w-5 h-5 ml-1" />
              </a>
            </Button>
            <Button
              data-ocid="hero.secondary_button"
              size="lg"
              className="text-base font-semibold px-8 py-6 text-white hover:bg-white/10 hover:text-white"
              style={{
                background: "transparent",
                border: "1.5px solid rgba(255,255,255,0.5)",
              }}
              asChild
            >
              <a href="tel:+918740838225">
                <Phone className="w-5 h-5 mr-2" />
                Call Us: +91 87408 38225
              </a>
            </Button>
            <Button
              data-ocid="hero.whatsapp_button"
              size="lg"
              className="text-base font-semibold px-8 py-6 text-white hover:opacity-90 transition-opacity"
              style={{ background: "#25D366", border: "none" }}
              asChild
            >
              <a
                href="https://wa.me/917424851251"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp: +91 74248 51251
              </a>
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl">
            {[
              { num: "15+", label: "Years Experience" },
              { num: "5000+", label: "Selections" },
              { num: "95%", label: "Pass Rate" },
              { num: "50+", label: "Expert Faculty" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl sm:text-4xl font-bold font-display"
                  style={{ color: "oklch(0.72 0.17 55)" }}
                >
                  {stat.num}
                </div>
                <div className="text-sm text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ===== ABOUT US ===== */}
      <section id="about" data-ocid="about.section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
                style={{
                  background: "oklch(0.95 0.03 50)",
                  color: "oklch(0.55 0.18 45)",
                }}
              >
                <Shield className="w-4 h-4" /> About Us
              </div>
              <h2
                className="section-heading mb-6"
                style={{ color: "oklch(0.14 0.06 255)" }}
              >
                India's Premier Defence
                <span
                  className="block"
                  style={{ color: "oklch(0.65 0.18 50)" }}
                >
                  Coaching Institute
                </span>
              </h2>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                Founded in 2021, <strong>Pratibha Sainik Academy</strong> has
                been the premier coaching institute for military school entrance
                exams across India. Based in the heart of Sikar, Rajasthan
                Pradesh, we carry a legacy of producing top rankers and AIR
                selections year after year.
              </p>
              <p className="text-base text-gray-600 leading-relaxed mb-8">
                Our mission is to identify, nurture, and prepare the brightest
                young minds for a life of service, discipline, and national
                pride. We combine rigorous academics with a defence-oriented
                ethos to build holistic warriors of tomorrow.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "CBSE Aligned Curriculum",
                  "Retired Army Officers",
                  "24/7 Study Support",
                  "RBSE Aligned Curriculum",
                  "Regular Parent Updates",
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full"
                    style={{
                      background: "oklch(0.93 0.015 255)",
                      color: "oklch(0.14 0.06 255)",
                    }}
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5"
                      style={{ color: "oklch(0.65 0.18 50)" }}
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  num: "15+",
                  label: "Years of Excellence",
                  icon: <Trophy className="w-6 h-6" />,
                },
                {
                  num: "5000+",
                  label: "Successful Selections",
                  icon: <Award className="w-6 h-6" />,
                },
                {
                  num: "95%",
                  label: "Pass Rate Annually",
                  icon: <Target className="w-6 h-6" />,
                },
                {
                  num: "50+",
                  label: "Expert Faculty Members",
                  icon: <Users className="w-6 h-6" />,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-6 rounded-2xl shadow-navy text-center"
                  style={{ background: "oklch(0.14 0.06 255)" }}
                >
                  <div
                    className="flex justify-center mb-3"
                    style={{ color: "oklch(0.72 0.17 55)" }}
                  >
                    {item.icon}
                  </div>
                  <div className="text-3xl font-bold font-display text-white mb-1">
                    {item.num}
                  </div>
                  <div className="text-sm text-white/60">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== COURSES ===== */}
      <section
        id="courses"
        data-ocid="courses.section"
        className="py-20"
        style={{ background: "oklch(0.97 0.005 250)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              <BookOpen className="w-4 h-4" /> Our Programs
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              Courses & Programs
            </h2>
            <p className="section-subheading mx-auto text-gray-500">
              Specialized coaching programs designed to maximize your child's
              potential and ensure selection.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {COURSES.map((course, i) => (
              <div
                key={course.name}
                data-ocid={`course.card.${i + 1}`}
                className="rounded-2xl overflow-hidden shadow-navy group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className="p-6 relative"
                  style={{ minHeight: 140, background: course.gradientStyle }}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="p-3 rounded-xl"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      <div className="text-white">{course.icon}</div>
                    </div>
                    {course.tag && (
                      <span
                        className="text-xs font-bold px-2 py-1 rounded-full"
                        style={{
                          background: "oklch(0.65 0.18 50)",
                          color: "white",
                        }}
                      >
                        {course.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-4 leading-snug">
                    {course.name}
                  </h3>
                  <p className="text-white/60 text-sm">{course.sub}</p>
                </div>
                <div className="bg-white p-5">
                  <table className="w-full text-sm">
                    <tbody>
                      {[
                        { label: "Duration", val: course.duration },
                        { label: "Fee", val: course.fee },
                        { label: "Batches", val: course.batches },
                      ].map((row) => (
                        <tr key={row.label} className="border-b last:border-0">
                          <td className="py-2 text-gray-500 font-medium">
                            {row.label}
                          </td>
                          <td
                            className="py-2 text-right font-semibold"
                            style={{ color: "oklch(0.14 0.06 255)" }}
                          >
                            {row.val}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <Button
                    className="w-full mt-4 font-semibold"
                    variant="outline"
                    style={{
                      borderColor: "oklch(0.14 0.06 255)",
                      color: "oklch(0.14 0.06 255)",
                    }}
                    asChild
                  >
                    <a href="#enquiry">
                      Know More <ChevronRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section
        id="features"
        data-ocid="features.section"
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              <Star className="w-4 h-4" /> Why Choose Us
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              Why Choose Pratibha Sainik Academy?
            </h2>
            <p className="section-subheading mx-auto text-gray-500">
              We go beyond coaching — we build character, discipline, and an
              unwavering spirit to succeed.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {FEATURES.map((f, i) => {
              const gradients = [
                "linear-gradient(135deg, oklch(0.14 0.06 255) 0%, oklch(0.22 0.09 255) 100%)",
                "linear-gradient(135deg, oklch(0.20 0.10 260) 0%, oklch(0.30 0.12 255) 100%)",
                "linear-gradient(135deg, oklch(0.16 0.08 255) 0%, oklch(0.25 0.10 250) 100%)",
                "linear-gradient(135deg, oklch(0.18 0.07 258) 0%, oklch(0.28 0.11 255) 100%)",
                "linear-gradient(135deg, oklch(0.15 0.06 255) 0%, oklch(0.23 0.09 260) 100%)",
                "linear-gradient(135deg, oklch(0.20 0.09 255) 0%, oklch(0.29 0.12 250) 100%)",
              ];
              return (
                <div
                  key={f.title}
                  className="rounded-2xl overflow-hidden shadow-navy group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div
                    className="p-7 relative"
                    style={{ background: gradients[i % gradients.length] }}
                  >
                    <div
                      className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -mr-6 -mt-6"
                      style={{ background: "oklch(0.65 0.18 50)" }}
                    />
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: "rgba(255,255,255,0.15)",
                        color: "oklch(0.72 0.17 55)",
                      }}
                    >
                      {f.icon}
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2 text-white">
                      {f.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== RESULTS / ACHIEVEMENTS ===== */}
      <section
        id="results"
        data-ocid="results.section"
        className="py-20 relative overflow-hidden"
        style={{ background: "oklch(0.14 0.06 255)" }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, oklch(0.65 0.18 50) 0, oklch(0.65 0.18 50) 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "rgba(220,100,0,0.2)",
                color: "oklch(0.72 0.17 55)",
              }}
            >
              <Trophy className="w-4 h-4" /> Our Achievers
            </div>
            <h2 className="section-heading mb-3 text-white">
              Record-Breaking Results
            </h2>
            <p className="section-subheading mx-auto text-white/60">
              Year after year, our students dominate the All India Rankings in
              every defence entrance exam.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { num: "5000+", label: "Total Selections" },
              { num: "15+", label: "Years of Success" },
              { num: "95%", label: "Pass Rate" },
              { num: "50+", label: "Expert Faculty" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  className="text-4xl font-bold font-display mb-1"
                  style={{ color: "oklch(0.72 0.17 55)" }}
                >
                  {stat.num}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Toppers */}
          <h3 className="font-display text-xl font-bold text-white text-center mb-8">
            Our Top Rankers
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TOPPERS.map((topper, i) => (
              <div
                key={topper.name}
                data-ocid={`topper.card.${i + 1}`}
                className="p-5 rounded-2xl text-center"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center font-bold text-lg"
                  style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
                >
                  {topper.initials}
                </div>
                <div
                  className="text-sm font-bold px-2 py-0.5 rounded-full mb-2 inline-block"
                  style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
                >
                  {topper.rank}
                </div>
                <div className="font-semibold text-white text-sm">
                  {topper.name}
                </div>
                <div className="text-white/50 text-xs mt-1">
                  {topper.school}
                </div>
                <div className="text-white/40 text-xs">{topper.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section
        id="gallery"
        data-ocid="gallery.section"
        className="py-20"
        style={{ background: "oklch(0.97 0.005 250)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              Campus Life
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              A Glimpse of Campus Life
            </h2>
            <p className="section-subheading mx-auto text-gray-500">
              Our state-of-the-art facilities provide the perfect environment
              for focused learning.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={item.label}
                data-ocid={`gallery.item.${i + 1}`}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group cursor-pointer"
              >
                {item.img ? (
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center"
                    style={{
                      background:
                        i % 2 === 0
                          ? "linear-gradient(135deg, oklch(0.14 0.06 255), oklch(0.22 0.065 255))"
                          : "linear-gradient(135deg, oklch(0.55 0.18 45), oklch(0.65 0.18 50))",
                    }}
                  >
                    <div className="text-white/60 mb-3">{item.icon}</div>
                    <span className="text-white font-semibold text-lg">
                      {item.label}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <span className="text-white font-semibold">
                      {item.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section
        id="testimonials"
        data-ocid="testimonials.section"
        className="py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              <Star className="w-4 h-4" /> Testimonials
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              What Our Students Say
            </h2>
            <p className="section-subheading mx-auto text-gray-500">
              Hear from the families who trusted us with their children's
              futures.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                data-ocid={`testimonial.card.${i + 1}`}
                className="p-7 rounded-2xl shadow-navy border relative"
                style={{ borderColor: "oklch(0.88 0.015 255)" }}
              >
                <div
                  className="absolute top-5 right-6 text-6xl font-serif leading-none opacity-10"
                  style={{ color: "oklch(0.65 0.18 50)" }}
                >
                  "
                </div>
                <StarRating count={t.rating} />
                <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: "oklch(0.14 0.06 255)",
                      color: "white",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: "oklch(0.14 0.06 255)" }}
                    >
                      {t.name}
                    </div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FACULTY ===== */}
      <section
        id="faculty"
        data-ocid="faculty.section"
        className="py-20"
        style={{ background: "oklch(0.97 0.005 250)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              <Users className="w-4 h-4" /> Our Team
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              Meet Our Faculty
            </h2>
            <p className="section-subheading mx-auto text-gray-500">
              Retired defence officers and academic experts — a team built for
              excellence.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((f, i) => (
              <div
                key={f.name}
                data-ocid={`faculty.card.${i + 1}`}
                className="bg-white p-6 rounded-2xl shadow-navy text-center group hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.14 0.06 255), oklch(0.22 0.065 255))",
                    color: "white",
                  }}
                >
                  {f.initials}
                </div>
                <h3
                  className="font-display font-bold text-sm mb-1"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  {f.name}
                </h3>
                <p
                  className="text-xs font-semibold mb-2"
                  style={{ color: "oklch(0.65 0.18 50)" }}
                >
                  {f.role}
                </p>
                <p className="text-xs text-gray-400 mb-3">{f.qual}</p>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: "oklch(0.93 0.015 255)",
                    color: "oklch(0.14 0.06 255)",
                  }}
                >
                  {f.subject}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ENQUIRY FORM ===== */}
      <section
        id="enquiry"
        data-ocid="enquiry.section"
        className="py-20 bg-white"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold mb-4 px-3 py-1 rounded-full"
              style={{
                background: "oklch(0.95 0.03 50)",
                color: "oklch(0.55 0.18 45)",
              }}
            >
              <GraduationCap className="w-4 h-4" /> Admissions Open
            </div>
            <h2
              className="section-heading mb-3"
              style={{ color: "oklch(0.14 0.06 255)" }}
            >
              Apply Now / Enquire
            </h2>
            <p className="text-gray-500 text-sm">
              Fill in your details and our counsellor will contact you within 24
              hours.
            </p>
          </div>

          <div
            className="p-8 rounded-3xl shadow-navy"
            style={{ background: "oklch(0.97 0.005 250)" }}
          >
            {submitSuccess && (
              <div
                data-ocid="enquiry.success_state"
                className="mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium"
                style={{
                  background: "oklch(0.93 0.08 145)",
                  color: "oklch(0.28 0.1 145)",
                }}
              >
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                Your enquiry has been submitted! Our team will contact you
                shortly.
              </div>
            )}
            {submitError && (
              <div
                data-ocid="enquiry.error_state"
                className="mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-medium"
                style={{
                  background: "oklch(0.93 0.05 25)",
                  color: "oklch(0.45 0.15 25)",
                }}
              >
                <X className="w-5 h-5 flex-shrink-0" />
                Submission failed. Please try again or call us directly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-sm font-semibold mb-1.5 block"
                    style={{ color: "oklch(0.14 0.06 255)" }}
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    data-ocid="enquiry.input"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    required
                    className="bg-white"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-sm font-semibold mb-1.5 block"
                    style={{ color: "oklch(0.14 0.06 255)" }}
                  >
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    data-ocid="enquiry.input"
                    placeholder="+91 87408 38225"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                    required
                    className="bg-white"
                  />
                </div>
              </div>

              <div>
                <Label
                  htmlFor="email"
                  className="text-sm font-semibold mb-1.5 block"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  data-ocid="enquiry.input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  className="bg-white"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label
                    className="text-sm font-semibold mb-1.5 block"
                    style={{ color: "oklch(0.14 0.06 255)" }}
                  >
                    Class / Grade *
                  </Label>
                  <Select
                    value={formData.className}
                    onValueChange={(v) =>
                      setFormData((p) => ({ ...p, className: v }))
                    }
                  >
                    <SelectTrigger
                      data-ocid="enquiry.select"
                      className="bg-white"
                    >
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Class 5",
                        "Class 6",
                        "Class 8",
                        "Class 9",
                        "Class 10",
                        "Class 11",
                        "Class 12",
                      ].map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label
                    className="text-sm font-semibold mb-1.5 block"
                    style={{ color: "oklch(0.14 0.06 255)" }}
                  >
                    Program *
                  </Label>
                  <Select
                    value={formData.program}
                    onValueChange={(v) =>
                      setFormData((p) => ({ ...p, program: v }))
                    }
                  >
                    <SelectTrigger
                      data-ocid="enquiry.select"
                      className="bg-white"
                    >
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Sainik School (Class 6 & 9)",
                        "Military School (Class 6 & 9)",
                        "Navodaya School (Class 6 & 9)",
                        "RIMC",
                      ].map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label
                  htmlFor="message"
                  className="text-sm font-semibold mb-1.5 block"
                  style={{ color: "oklch(0.14 0.06 255)" }}
                >
                  Message (Optional)
                </Label>
                <Textarea
                  id="message"
                  data-ocid="enquiry.textarea"
                  placeholder="Any specific questions or requirements..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-white resize-none"
                />
              </div>

              <Button
                type="submit"
                data-ocid="enquiry.submit_button"
                disabled={submitting}
                className="w-full py-6 text-base font-bold"
                style={{ background: "oklch(0.65 0.18 50)", color: "white" }}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry <ChevronRight className="w-5 h-5 ml-1" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section
        id="contact"
        data-ocid="contact.section"
        className="py-20"
        style={{ background: "oklch(0.14 0.06 255)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading text-white mb-3">Contact Us</h2>
            <p className="text-white/60 text-sm">
              We're here to answer your questions. Reach us anytime.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Info */}
            <div className="space-y-6">
              {[
                {
                  icon: <MapPin className="w-5 h-5" />,
                  label: "Address",
                  val: "Vivek Colony Nawalgarh Road, Sikar (Raj.) - 332001",
                },
                {
                  icon: <Phone className="w-5 h-5" />,
                  label: "Phone",
                  val: "+91 87408 38225 | +91 84321 40212",
                },
                {
                  icon: <Mail className="w-5 h-5" />,
                  label: "Email",
                  val: "info@pratibhasainikacademy.com",
                },
                {
                  icon: <Clock className="w-5 h-5" />,
                  label: "Office Hours",
                  val: "Mon–Sat, 8:00 AM – 7:00 PM",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      color: "oklch(0.72 0.17 55)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-white/40 mb-0.5 font-semibold uppercase tracking-wide">
                      {item.label}
                    </div>
                    <div className="text-white text-sm">{item.val}</div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="pt-4">
                <div className="text-xs text-white/40 mb-3 font-semibold uppercase tracking-wide">
                  Follow Us
                </div>
                <div className="flex gap-3">
                  {[
                    { icon: <Facebook className="w-5 h-5" />, href: "#" },
                    { icon: <Twitter className="w-5 h-5" />, href: "#" },
                    { icon: <Youtube className="w-5 h-5" />, href: "#" },
                    { icon: <Instagram className="w-5 h-5" />, href: "#" },
                  ].map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      className="w-10 h-10 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity"
                      style={{
                        background: "oklch(0.65 0.18 50)",
                        color: "white",
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                minHeight: 320,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div
                data-ocid="contact.map_marker"
                className="w-full h-full min-h-80 flex flex-col items-center justify-center gap-4"
              >
                <MapPin
                  className="w-10 h-10"
                  style={{ color: "oklch(0.72 0.17 55)" }}
                />
                <div className="text-white/60 text-sm font-medium">
                  Map Loading...
                </div>
                <div className="text-white/40 text-xs text-center px-8">
                  Vivek Colony Nawalgarh Road, Sikar (Raj.) - 332001
                  <br />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white/70 hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        data-ocid="footer.section"
        className="py-12"
        style={{ background: "oklch(0.10 0.05 255)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.65 0.18 50)" }}
                >
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div className="font-display font-bold text-white">
                  Pratibha Sainik Academy
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Shaping Tomorrow's Warriors, Today. Sikar's premier defence
                coaching institute since 2009.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/50 text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">
                Our Courses
              </h4>
              <ul className="space-y-2">
                {[
                  "Sainik School (Class 6 & 9)",
                  "Rashtariya Military School (Class 6 & 9)",
                  "Navodaya School",
                  "RIMC",
                ].map((c) => (
                  <li key={c}>
                    <a
                      href="#courses"
                      className="text-white/50 text-sm hover:text-white transition-colors"
                    >
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wide">
                Get In Touch
              </h4>
              <ul className="space-y-2 text-white/50 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  +91 87408 38225
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  info@pratibhasainikacademy.com
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  Vivek Colony Nawalgarh Road, Sikar (Raj.) - 332001
                </li>
              </ul>
            </div>
          </div>

          <div
            className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <p className="text-white/40 text-xs">
              © {new Date().getFullYear()} Pratibha Sainik Academy. All Rights
              Reserved.
            </p>
            <p className="text-white/30 text-xs">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/60 transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
