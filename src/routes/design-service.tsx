import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingChat } from "@/components/floating-chat";
import { ServiceSeoSections } from "@/components/service-seo-sections";
import { ServiceBreadcrumbBar } from "@/components/service-breadcrumb-bar";
import { useTranslation } from "@/context/translation-context";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  ArrowRight,
  ClipboardList,
  Eye,
  PenTool,
  Grid,
  ExternalLink,
  Video,
  Map,
  Settings,
  FileText,
  Images,
  ChevronRight
} from "lucide-react";

import imgBlueprint from "@/assets/svc-design-blueprint.png";
import imgSportsCourt from "@/assets/svc-design-sports-court.png";
import welBg from "@/assets/wel-bg.png";
import logo from "@/assets/jrm-logo.png";
import heroBg from "@/assets/hero-patio.jpg";

export const Route = createFileRoute("/design-service")({
  head: () => ({
    meta: [
      { title: "Landscape Design & 3D Renderings San Antonio TX | JRM" },
      { name: "description", content: "Custom 3D landscape design, architectural renderings & site planning in San Antonio, TX. Visualize your remodel or outdoor living build first. Call (210) 952-0613." },
      { property: "og:title", content: "Landscape Design & 3D Renderings San Antonio TX | JRM" },
      { property: "og:description", content: "Custom 3D landscape design, architectural renderings & site planning in San Antonio, TX. Visualize your remodel or outdoor living build first. Call (210) 952-0613." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.jrmconstructionservicellc.com/design-service" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "3D Design & Space Planning San Antonio TX | JRM" },
      { name: "twitter:description", content: "Photorealistic 3D architectural renderings and master site planning in San Antonio & Hill Country." },
      { name: "geo.region", content: "US-TX" },
      { name: "geo.placename", content: "San Antonio, TX" },
      { name: "geo.position", content: "29.424122;-98.493628" },
      { name: "ICBM", content: "29.424122, -98.493628" },
    ],
    links: [
      { rel: "canonical", href: "https://www.jrmconstructionservicellc.com/design-service" }
    ]
  }),
  component: DesignServicePage,
});

function DesignServicePage() {
  const { t } = useTranslation();

  const designCapabilities = [
    {
      title: "Architectural Design & Space Planning",
      desc: "Custom layouts and spatial flows tailored to your property lot, setbacks, and family lifestyle.",
      icon: Compass
    },
    {
      title: "Construction & Permit-Ready Plans",
      desc: "Accurate blueprint drawings designed to meet local municipal building codes and city guidelines.",
      icon: ClipboardList
    },
    {
      title: "Photorealistic 3D Renderings",
      desc: "High-fidelity material, texture, and color visualizations showing your project from multiple lighting angles.",
      icon: Eye
    },
    {
      title: "Virtual Reality Walkthroughs",
      desc: "Immersive virtual models that allow you to step inside and walk through the spaces before breaking ground.",
      icon: Sparkles
    },
    {
      title: "Construction Animations",
      desc: "Dynamic video fly-throughs detailing structural transitions, layout views, and spatial connections.",
      icon: Video
    },
    {
      title: "Site Planning & Feasibility",
      desc: "Zoning calculations, setback reviews, and drainage assessments for optimal structure placement.",
      icon: Map
    },
    {
      title: "Engineering Coordination",
      desc: "Collaboration with structural and civil engineering experts to ensure absolute safety and stability.",
      icon: Settings
    },
    {
      title: "Construction Documentation",
      desc: "Comprehensive specification lists, dimensions, and detailed schedules to guide the build phase.",
      icon: FileText
    }
  ];

  const designServices = [
    {
      title: "Custom Design & Space Planning",
      icon: Compass,
      items: [
        "Accurate measurements and site assessments",
        "Custom floor plans and layout conceptualization",
        "Optimized space planning for tight lot conditions",
        "Material selections and finishes coordination"
      ]
    },
    {
      title: "Comprehensive Blueprint Drafting",
      icon: ClipboardList,
      items: [
        "City permit coordination and local code compliance blueprints",
        "Elevation drawings for homeowner association (HOA) approvals",
        "Foundation, framing, and roofing layout guides",
        "Detailed material schedules and dimensions"
      ]
    },
    {
      title: "Advanced 3D Modeling & Renders",
      icon: Eye,
      items: [
        "Exterior modeling of ADUs, custom fireplace surrounds, and patio covers",
        "Full kitchen and bathroom cabinetry and countertop layout previews",
        "Accurate representation of stamped concrete, flagstone, and pavers",
        "Immersive scene rendering for premium presentation"
      ]
    },
    {
      title: "Site & Recreational Planning",
      icon: Grid,
      items: [
        "Integrated landscape and outdoor living layouts",
        "Recreational zoning (pickleball courts, putting greens, playgrounds)",
        "Drainage routes, slope levels, and retaining wall placements",
        "Property boundary line and utility setback calculations"
      ]
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Scoping consultation",
      subtitle: "Initial Site Assessment",
      desc: "We begin with a free site visit to take precise measurements, review boundary lines, check setbacks, and map out your property footprint."
    },
    {
      number: "02",
      title: "Concept mapping",
      subtitle: "2D Layout & Floor Plans",
      desc: "We create a scale 2D layout mapping the spatial arrangements, rooms, doorways, or landscape features to set the overall configuration."
    },
    {
      number: "03",
      title: "3D Modeling",
      subtitle: "High-End Renderings",
      desc: "We build an accurate 3D model, applying realistic textures, colors, and elevations so you can visually experience the finished space."
    },
    {
      number: "04",
      title: "Review & Refine",
      subtitle: "Revision Workshops",
      desc: "We meet with you to adjust materials, shift layouts, alter colors, and refine details until the design represents your exact vision."
    },
    {
      number: "05",
      title: "Permit drafting",
      subtitle: "Final Construction Blueprints",
      desc: "We compile detailed elevation sheets, floor plans, and structural details required for HOA, city approvals, and building permit files."
    },
    {
      number: "06",
      title: "Seamless execution",
      subtitle: "Ready to Build",
      desc: "With finalized blueprints and designs, we transition smoothly to building. JRM's expert crew constructs the design to exact specifications under Robert's oversight."
    }
  ];

  const whyChooseUs = [
    {
      title: "Constructibility-First Design",
      desc: "We don't just design pretty pictures; we are contractors. We design structures that are code-compliant and built to last."
    },
    {
      title: "All-in-One Design-Build",
      desc: "Save time and eliminate gaps. The same company that handles your blueprints, models, and permits builds the project."
    },
    {
      title: "Licensed, Insured & Bonded",
      desc: "35+ years of certified work in San Antonio, protecting your property value and investment."
    },
    {
      title: "Local San Antonio Expertise",
      desc: "Deep knowledge of local zoning codes, utility connections, HOA rules, and San Antonio soil profiles."
    },
    {
      title: "Precision 3D Renderings",
      desc: "Clear visual communication that takes the guesswork out of remodeling and landscaping."
    },
    {
      title: "Principal & Design Consultant Consultation",
      desc: "Principal & Design Consultant Robert Thompson directly oversees the project design to ensure absolute quality."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f3ef] font-sans">
      <SiteHeader />
      <main id="main-content">

        {/* ── BREADCRUMB & GALLERY SHORTCUT BAR ── */}
        <ServiceBreadcrumbBar serviceTitle="Design Service" category="Design Service" />

        {/* ── CINEMATIC HERO SECTION ── */}
        <div className="w-full bg-[#f4f3ef] pt-[5px] pb-[5px] px-[15px]">
          <section className="relative mx-auto max-w-[1400px] w-full rounded-[10px] overflow-hidden border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.06)] min-h-[420px] md:min-h-[500px] flex items-center justify-center text-center px-6 py-16">
            <motion.div
              initial={{ scale: 1.08, opacity: 0.95 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroBg})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#111a0a]/92 via-[#111a0a]/78 to-[#111a0a]/92 z-10" />

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="relative z-20 max-w-4xl mx-auto flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
                Partnership with Designs
              </span>

              <h1
                className="text-[32px] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight capitalize tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                3D Landscape &amp; Architectural Design in San Antonio, TX
              </h1>

              <p className="mt-6 text-neutral-300 text-sm md:text-base leading-relaxed max-w-2xl font-light">
                Great projects begin with thoughtful planning. Through our partnership with ARViz Designs, we provide professional residential design and visualization services that help bring ideas to life before construction begins. Whether you're planning an addition, accessory dwelling unit (ADU), outdoor living space, remodel, or custom residential project, our collaborative design process allows you to confidently visualize your investment and make informed decisions throughout the planning phase.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/work"
                  search={{ category: "Design Service" }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#577a4c] hover:bg-[#46653c] text-white font-bold text-sm shadow-md hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 group"
                >
                  <Images className="w-4 h-4 text-white/80 group-hover:scale-110 transition-transform" />
                  <span>View Projects</span>
                  <ChevronRight className="w-4 h-4 text-white/70 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/lets-talk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                >
                  <span>Schedule A Design Meeting</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:2109520613"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                >
                  Call (210) 952-0613
                </a>
              </div>
            </motion.div>
          </section>
        </div>

        {/* ── DESIGN SHOWCASE / GALLERY SECTION ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-center">
            <div className="max-w-3xl mx-auto space-y-4 mb-12">
              <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Our Designs in Action
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                Blueprints & Wireframe Renderings
              </h2>
              <p className="text-neutral-500 text-xs md:text-sm font-light">
                Explore actual design documentation and 3D wireframes created for our custom residential and recreational space planning projects in San Antonio.
              </p>
            </div>

            {/* TWO DEDICATED IMAGES DISPLAY */}
            <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto text-left">
              {/* Image 1: Blueprint */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-[#fcfbf8] border border-[#eae8e1] rounded-2xl overflow-hidden shadow-sm flex flex-col group"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 border-b border-[#eae8e1]">
                  <img
                    src={imgBlueprint}
                    alt="Custom ADU Floor Plan and elevations"
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-black uppercase bg-[#577a4c] text-white px-2.5 py-1 rounded-md mb-3 inline-block">
                      Architectural Layouts
                    </span>
                    <h3 className="text-base font-bold text-neutral-900 font-serif">
                      ADU Elevations & Floor Plan Guides
                    </h3>
                    <p className="text-neutral-500 text-xs font-light mt-2 leading-relaxed">
                      Detailed blueprint drawings including front and side elevations, floor plans, outdoor kitchen specs, and dimensions. Crucial for city permitting, HOA approvals, and ensuring builder precision.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Image 2: Sports Court */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="bg-[#fcfbf8] border border-[#eae8e1] rounded-2xl overflow-hidden shadow-sm flex flex-col group"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 border-b border-[#eae8e1]">
                  <img
                    src={imgSportsCourt}
                    alt="Pickleball and Sports Court wireframe 3D design"
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-black uppercase bg-[#577a4c] text-white px-2.5 py-1 rounded-md mb-3 inline-block">
                      Recreational 3D Modeling
                    </span>
                    <h3 className="text-base font-bold text-neutral-900 font-serif">
                      Sports Court & Putting Green Wireframes
                    </h3>
                    <p className="text-neutral-500 text-xs font-light mt-2 leading-relaxed">
                      Multi-angle 3D wireframe models designed for backyard pickleball courts, multi-sport setups, and custom golf putting greens. Perfect for visualizing dimensions, angles, and site integration.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>

        {/* ── DESIGN CAPABILITIES GRID ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-[#f8f8f8] px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-left">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Core Capabilities
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                What We Plan &amp; Design
              </h2>
              <p className="text-neutral-500 text-xs md:text-sm font-light">
                We provide full-service space planning for all residential remodels, structural additions, and outdoor recreation areas.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {designCapabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <div key={idx} className="bg-white border border-[#eae8e1] rounded-2xl p-6 shadow-xs space-y-3 hover:shadow-md transition-shadow flex flex-col">
                    <div className="h-10 w-10 rounded-xl bg-[#577a4c]/10 flex items-center justify-center text-[#577a4c] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wide">
                      {cap.title}
                    </h3>
                    <p className="text-neutral-500 text-[11px] font-light leading-relaxed flex-1">
                      {cap.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* ── ARVIZ DESIGNS PARTNERSHIP & RENDERINGS ──
      <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
        <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Strategic Design Partnership
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                ARViz Designs &amp; JRM Construction
              </h2>
              <p className="text-neutral-600 text-sm font-light leading-relaxed">
                By integrating professional design into the early stages of every project, we reduce uncertainty, improve communication, and create a more efficient path from concept to construction.
              </p>
              <p className="text-neutral-600 text-sm font-light leading-relaxed">
                Through our partnership with <strong>ARViz Designs</strong>, our clients receive the benefit of advanced visualization technology and construction-focused design expertise, ensuring every project is carefully planned before work begins.
              </p>
              <div className="pt-2">
                <a
                  href="https://www.dropbox.com/scl/fo/wawflxz9f2o7mtreqc98k/AHCIBn4kfgZ4aOAPZU_Nn0?rlkey=ggwzi6v5rdkmqzb4cji3pghty&dl=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#577a4c] hover:bg-[#4d6c43] text-white font-bold text-xs shadow-md transition-colors"
                >
                  View Sample Renderings on Dropbox
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#fcfbf8] border border-[#eae8e1] rounded-2xl p-6 shadow-sm space-y-6">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">
                  Meet the Lead Designer
                </h3>
                <p className="text-neutral-400 text-xs font-light">
                  Direct contact for professional visualization services
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#577a4c]/10 flex items-center justify-center text-[#577a4c] text-sm font-bold">
                    AR
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-neutral-800">Angel Ruiz</h4>
                    <p className="text-neutral-500 text-[10px] uppercase font-semibold">ARViz Designs Partner</p>
                  </div>
                </div>

                <div className="border-t border-[#eae8e1] pt-4 space-y-3 text-xs">
                  <a
                    href="tel:2109018849"
                    className="flex items-center gap-3 text-neutral-600 hover:text-[#577a4c] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-neutral-400" />
                    <span>210.901.8849</span>
                  </a>
                  <a
                    href="mailto:Angel@ARViz-Designs.com"
                    className="flex items-center gap-3 text-neutral-600 hover:text-[#577a4c] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-neutral-400" />
                    <span className="truncate">Angel@ARViz-Designs.com</span>
                  </a>
                  <a
                    href="http://ARViz-Designs.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-neutral-600 hover:text-[#577a4c] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-neutral-400" />
                    <span>ARViz-Designs.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div> */}

        {/* ── DESIGN-BUILD SERVICE SPECTRUM ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-left">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Full Spectrum Services
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                Comprehensive Planning Tools
              </h2>
              <p className="text-neutral-500 text-xs font-light">
                From site measures to full HOA submittals, our designs are optimized for quick approvals and flawless builds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {designServices.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div key={idx} className="bg-[#fcfbf8] border border-[#eae8e1] rounded-2xl p-5 shadow-xs space-y-4 hover:-translate-y-1 transition-transform duration-350 flex flex-col">
                    <div className="h-10 w-10 rounded-xl bg-[#577a4c]/10 flex items-center justify-center text-[#577a4c] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider leading-tight">
                      {service.title}
                    </h3>
                    <ul className="space-y-2.5 text-[10px] text-neutral-500 font-light flex-1">
                      {service.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#577a4c]/50 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* ── THE DESIGN & PLANNING PROCESS ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-[#f8f8f8] px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-left">
            <div className="max-w-3xl space-y-3 mb-12">
              <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
                Step-By-Step Journey
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                Our Structured Design Process
              </h2>
              <p className="text-neutral-500 text-xs font-light">
                We follow a rigorous planning method that removes surprises, aligns budgets, and delivers layouts tailored perfectly to your lifestyle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((step, idx) => (
                <div key={idx} className="bg-white border border-[#eae8e1] p-6 rounded-2xl shadow-xs relative flex flex-col justify-between group hover:border-[#577a4c]/50 transition-colors">
                  <span className="absolute top-4 right-6 text-2xl font-black text-neutral-200 group-hover:text-[#577a4c]/20 transition-colors">
                    {step.number}
                  </span>
                  <div className="space-y-2 mt-4">
                    <span className="text-[8px] font-extrabold text-[#577a4c] uppercase tracking-wider block">
                      {step.title}
                    </span>
                    <h4 className="text-sm font-bold text-neutral-900 leading-tight">
                      {step.subtitle}
                    </h4>
                    <p className="text-neutral-500 text-[10px] font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── WHY CHOOSE JRM ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[15px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white px-6 md:px-12 py-16 border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.03)] text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block bg-[#577a4c]/10 text-[#3d5636] text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
                  Why Choose JRM
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-neutral-900 font-serif">
                  Why Choose JRM for Your Design?
                </h2>
                <p className="text-neutral-500 text-xs font-light mt-3">
                  We are builders first. That means our designs are grounded in 35 years of real-world structural construction, budget management, and city codes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item, idx) => (
                  <div key={idx} className="bg-[#fcfbf8] border border-[#eae8e1] p-4 rounded-xl shadow-xs space-y-1.5">
                    <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#577a4c] shrink-0" />
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-neutral-500 text-[10px] font-light leading-relaxed pl-5">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#eae8e1] shadow-xs relative min-h-[300px] group">
              <img
                src={imgBlueprint}
                alt="JRM Blueprint drafting overlay"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111a0a]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[9px] font-black uppercase bg-[#577a4c] px-2 py-0.5 rounded-md">
                  3D Site Modeling
                </span>
                <h4 className="text-sm font-bold font-serif leading-tight">
                  Architectural dimension plans and elevations built for local approvals.
                </h4>
              </div>
            </div>
          </section>
        </div>

        {/* ── PREMIUM CONTACT & CTA SECTION ── */}
        <div className="w-full bg-[#f4f3ef] pt-[15px] pb-[30px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] overflow-hidden border border-[#1a2516] bg-[#23321e] text-white shadow-[0_16px_48px_rgb(0,0,0,0.12)] relative">
            <div className="absolute inset-0 bg-cover bg-center opacity-5 mix-blend-overlay select-none pointer-events-none" style={{ backgroundImage: `url(${welBg})` }} />

            <div className="relative z-10 px-8 py-16 text-center max-w-4xl mx-auto flex flex-col items-center space-y-6">
              <img src={logo} alt="JRM Logo" className="h-10 md:h-12 w-auto mb-2 opacity-90 select-none pointer-events-none" />

              <span className="bg-[#577a4c] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                Schedule Your Site Consultation
              </span>

              <h2 className="text-2xl md:text-4xl font-black font-serif tracking-tight leading-tight max-w-2xl">
                Ready to Design Your Remodeling or Outdoor Project?
              </h2>

              <p className="text-neutral-300 text-xs md:text-sm font-light leading-relaxed max-w-xl">
                Start your construction or landscaping journey with a custom layout design. Contact us today to discuss floor plans, 3D renderings, and spatial zoning with Principal Consultant Robert Thompson.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mt-4 text-left">
                <a
                  href="tel:2109520613"
                  className="bg-white/5 border border-white/15 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 flex items-center gap-3.5 group cursor-pointer"
                >
                  <div className="h-9 w-9 rounded-xl bg-[#577a4c] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-neutral-400 uppercase tracking-wider block">Call Direct (Robert)</span>
                    <span className="text-xs font-black text-white">(210) 952-0613</span>
                  </div>
                </a>

                <a
                  href="mailto:robertsa210@icloud.com"
                  className="bg-white/5 border border-white/15 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 flex items-center gap-3.5 group cursor-pointer"
                >
                  <div className="h-9 w-9 rounded-xl bg-[#577a4c] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-neutral-400 uppercase tracking-wider block">Email Robert</span>
                    <span className="text-xs font-black text-white truncate">robertsa210@icloud.com</span>
                  </div>
                </a>
              </div>

              <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest pt-2">
                Proudly designing & building custom spaces in San Antonio, New Braunfels, Boerne, Canyon Lake, and surrounding 80-mile areas.
              </p>

              <div className="border-t border-white/10 w-full pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-neutral-400">
                <span className="font-extrabold uppercase tracking-wider text-neutral-300">
                  Licensed · Insured · Bonded
                </span>
                <span>
                  Building Trust, One Project at a Time, Since 1989
                </span>
              </div>
            </div>
          </section>
        </div>

        <ServiceSeoSections slug="design-service" />
      </main>
      <SiteFooter />
      <FloatingChat />
    </div>
  );
}
