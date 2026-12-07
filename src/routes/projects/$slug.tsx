import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingChat } from "@/components/floating-chat";
import {
  PROJECT_CASE_STUDIES,
  getProjectCaseStudyBySlug,
} from "@/data/project-case-studies";
import { trackPhoneClick } from "@/lib/analytics";
import {
  MapPin,
  Phone,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Hammer,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export const Route = createFileRoute("/projects/$slug")({
  beforeLoad: ({ params }) => {
    const project = getProjectCaseStudyBySlug(params.slug);
    if (!project) {
      throw notFound();
    }
  },
  head: ({ params }) => {
    const project = getProjectCaseStudyBySlug(params.slug);
    if (!project) {
      return {
        meta: [
          { title: "Project Not Found | JRM Construction Portfolio" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }

    const canonical = `https://www.jrmconstructionservicellc.com/projects/${project.id}`;
    const metaTitle = `${project.projectName} | JRM Construction`;
    const metaDescription = `${project.designConcept.slice(0, 152).trim()}... Completed in ${project.location} by JRM Construction.`;

    return {
      meta: [
        { title: metaTitle.length > 68 ? `${project.projectName.slice(0, 58)} | JRM` : metaTitle },
        { name: "description", content: metaDescription },
        { property: "og:title", content: project.projectName },
        { property: "og:description", content: metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: project.projectName },
        { name: "twitter:description", content: metaDescription },
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                url: canonical,
                name: project.projectName,
                description: metaDescription,
                isPartOf: { "@id": "https://www.jrmconstructionservicellc.com/#website" },
                about: { "@id": "https://www.jrmconstructionservicellc.com/#business" },
              },
              {
                "@type": "CreativeWork",
                "@id": `${canonical}#project`,
                name: project.projectName,
                description: project.finalOutcome,
                url: canonical,
                creator: { "@id": "https://www.jrmconstructionservicellc.com/#business" },
                author: { "@id": "https://www.jrmconstructionservicellc.com/#robert-thompson" },
                contentLocation: {
                  "@type": "Place",
                  name: project.location,
                },
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${canonical}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.jrmconstructionservicellc.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Project Portfolio",
                    item: "https://www.jrmconstructionservicellc.com/work",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: project.projectName,
                    item: canonical,
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: ProjectCaseStudyPage,
});

function ProjectCaseStudyPage() {
  const { slug } = Route.useParams();
  const project = getProjectCaseStudyBySlug(slug);

  if (!project) return null;

  const relatedProjects = PROJECT_CASE_STUDIES.filter(
    (cs) => cs.id !== project.id
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f4f3ef] font-sans">
      <SiteHeader />
      <main id="main-content">
        {/* Breadcrumb Bar */}
        <div className="w-full bg-[#f4f3ef] pt-3 pb-1 px-[15px]">
          <nav
            aria-label="Breadcrumb"
            className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white border border-[#eae8e1] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-neutral-500">
              <li>
                <Link to="/" className="hover:text-[#3d5636] font-medium">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link to="/work" className="hover:text-[#3d5636] font-medium">
                  Project Portfolio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li className="text-neutral-900 font-bold truncate max-w-[260px] sm:max-w-md">
                {project.projectName}
              </li>
            </ol>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d5636] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Case Studies</span>
            </Link>
          </nav>
        </div>

        {/* Hero Case Study Header */}
        <div className="w-full bg-[#f4f3ef] py-[10px] px-[15px]">
          <article className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white border border-[#eae8e1] shadow-[0_12px_40px_rgb(0,0,0,0.04)] overflow-hidden">
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[460px] bg-neutral-900">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={900}
                  height={675}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="bg-[#23321e]/90 text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                    {project.category}
                  </span>
                  <Link
                    to="/locations/$location"
                    params={{ location: project.locationSlug }}
                    className="inline-flex items-center gap-1 bg-white/95 text-[#23321e] hover:bg-[#577a4c] hover:text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm transition-colors"
                  >
                    <MapPin className="w-3 h-3" />
                    <span>{project.location}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 md:p-10 lg:p-12 flex flex-col justify-between space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-[#577a4c]/10 border border-[#577a4c]/20 text-[#3d5636] rounded-full px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Completed Build · Led by Robert Thompson
                  </span>

                  <h1
                    className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 leading-tight tracking-tight"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {project.projectName}
                  </h1>

                  <p className="mt-4 text-sm md:text-base text-neutral-700 leading-relaxed">
                    {project.finalOutcome}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-neutral-200/80">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mr-1">
                      Services Used:
                    </span>
                    {project.relevantServices.map((svc) => (
                      <Link
                        key={svc.to}
                        to={svc.to}
                        className="inline-flex items-center gap-1 rounded-full bg-[#fcfbf8] border border-[#eae8e1] hover:border-[#577a4c] hover:text-[#3d5636] px-3 py-1 text-xs font-bold text-neutral-800 transition-colors"
                      >
                        <span>{svc.name}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/lets-talk"
                      className="inline-flex items-center gap-2 rounded-full bg-[#577a4c] hover:bg-[#46653c] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                    >
                      <span>Request a Similar Build Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href="tel:2104295526"
                      onClick={() => trackPhoneClick(`Project Case Study: ${project.projectName}`)}
                      className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-900 px-5 py-3 text-xs font-bold transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#577a4c]" />
                      <span>Call (210) 429-5526</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Engineering Breakdown */}
            <div className="p-6 md:p-10 lg:p-12 bg-[#fcfbf8] border-t border-[#eae8e1] space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <section className="bg-white rounded-2xl p-6 border border-[#eae8e1]">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#3d5636] mb-2">
                    Client Requirements
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {project.customerRequirements}
                  </p>
                </section>

                <section className="bg-white rounded-2xl p-6 border border-[#eae8e1]">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#3d5636] mb-2">
                    Design &amp; Planning Concept
                  </h2>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {project.designConcept}
                  </p>
                </section>

                <section className="bg-amber-50/70 rounded-2xl p-6 border border-amber-200/70">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-amber-900 mb-2">
                    Texas Site Challenges &amp; Solutions
                  </h2>
                  <p className="text-sm text-neutral-800 leading-relaxed">
                    {project.constructionChallenges}
                  </p>
                </section>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <section className="bg-white rounded-2xl p-6 md:p-8 border border-[#eae8e1]">
                  <h2 className="text-base font-extrabold text-neutral-900 mb-4 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#577a4c]" />
                    <span>Materials &amp; Specifications Used</span>
                  </h2>
                  <ul className="space-y-2.5">
                    {project.materialsUsed.map((mat) => (
                      <li key={mat} className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#577a4c] shrink-0 mt-1" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white rounded-2xl p-6 md:p-8 border border-[#eae8e1]">
                  <h2 className="text-base font-extrabold text-neutral-900 mb-4 flex items-center gap-2">
                    <Hammer className="w-5 h-5 text-[#577a4c]" />
                    <span>Construction Stages &amp; Work Performed</span>
                  </h2>
                  <ol className="space-y-2.5">
                    {project.workPerformed.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-neutral-700 leading-relaxed">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#577a4c]/15 text-[#3d5636] text-[11px] font-extrabold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>

              {project.secondaryImage && (
                <div className="rounded-2xl overflow-hidden border border-[#eae8e1] bg-white p-4">
                  <img
                    src={project.secondaryImage}
                    alt={`Additional view of ${project.projectName} in ${project.location}`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className="w-full max-h-[460px] object-cover rounded-xl"
                  />
                </div>
              )}
            </div>
          </article>
        </div>

        {/* Related Completed Projects */}
        <div className="w-full bg-[#f4f3ef] py-[10px] pb-[20px] px-[15px]">
          <section className="mx-auto max-w-[1400px] w-full rounded-[10px] bg-white border border-[#eae8e1] px-6 py-12 md:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h2
                  className="text-2xl md:text-3xl font-extrabold text-neutral-900"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  More Completed Projects Across San Antonio &amp; Hill Country
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3d5636] hover:underline"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  to="/projects/$slug"
                  params={{ slug: rel.id }}
                  className="group rounded-2xl border border-[#eae8e1] bg-[#fcfbf8] overflow-hidden hover:border-[#577a4c]/50 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-neutral-200">
                    <img
                      src={rel.image}
                      alt={rel.imageAlt}
                      width={480}
                      height={300}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#577a4c]">
                        {rel.category} · {rel.location}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-neutral-900 group-hover:text-[#3d5636] transition-colors">
                        {rel.projectName}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#3d5636]">
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
      <FloatingChat />
    </div>
  );
}
