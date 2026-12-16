import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, GraduationCap, Sprout, Droplets, Warehouse, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data";

export const metadata = {
  title: "Social Projects & 200-Bed Hospital",
  description:
    "Explore our flagship initiatives: DevPrabha Memorial 200-Bed Multispecialty Hospital in Sugauli, DevPrabha Education & Skilling Center (Anil Educational Center), DevPrabha Agri-Entrepreneur Center, and Sanjeevani Free Medical Camps.",
  alternates: { canonical: "/projects" },
  keywords: [
    "200 bed hospital Sugauli",
    "DevPrabha Memorial Hospital",
    "Anil Educational Center",
    "rural education center Bihar",
    "healthcare projects India",
    "agri entrepreneur center",
  ],
  openGraph: {
    title: "Social Projects & 200-Bed Hospital | Dev Prabha Foundation",
    description:
      "Explore our flagship initiatives: DevPrabha Memorial 200-Bed Multispecialty Hospital in Sugauli, Anil Educational Center, Agri-Entrepreneur Center, and Sanjeevani Free Medical Camps.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div
      id="projects-tab-content"
      className="py-16 md:py-24 bg-[#f8fafc] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#071A57] tracking-tight">
            Our Projects
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Flagship 200-Bed DevPrabha Memorial Hospital in Sugauli alongside our Ongoing and Proposed community projects across Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className={`bg-white rounded-3xl p-6 md:p-8 border shadow-soft grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index === 0 ? "border-[#168BDE]/40 ring-1 ring-[#168BDE]/15" : "border-[#e7e5e4]"
              }`}
            >
              {/* Project Details */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${project.status === "ongoing"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-[#b45309]"
                      }`}
                  >
                    {project.status === "ongoing" ? "Ongoing Project" : "Proposed Project"}
                  </span>
                  {index === 0 && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#071A57] text-white">
                      Flagship Hospital
                    </span>
                  )}
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-500">
                    <MapPin size={13} className="text-[#168BDE] shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-2xl text-[#071A57] tracking-tight leading-snug">
                  {project.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/donate"
                    className="bg-[#071A57] hover:bg-[#0a2472] text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-soft hover:scale-[1.01] transition-all flex items-center space-x-1.5"
                  >
                    <span>Fund This Project</span>
                    <ArrowRight size={14} />
                  </Link>

                  <Link
                    href="/join"
                    className="bg-[#f5f2eb] hover:bg-[#e7e5e4] text-stone-800 text-xs font-bold py-2.5 px-5 rounded-xl border border-[#e7e5e4] transition-colors"
                  >
                    Volunteer with Us
                  </Link>
                </div>
              </div>

              {/* Project Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 border border-[#e7e5e4]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        {/* Detailed Flagship Program Charters from DPF */}
        <div className="space-y-10 pt-4">
          {/* 1. DevPrabha Education & Skilling Center */}
          <section className="bg-white rounded-3xl p-6 md:p-10 border border-[#e7e5e4] shadow-soft space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e7e5e4] pb-5">
              <div className="flex items-start space-x-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#1b4332]/10 text-[#1b4332] flex items-center justify-center shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#b45309] font-bold">
                    Flagship Education Initiative • Anil Educational Center
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1b4332] tracking-tight">
                    DevPrabha Education &amp; Skilling Center
                  </h2>
                </div>
              </div>
              <Link
                href="/donate"
                className="bg-[#071A57] hover:bg-[#0a2472] text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-soft transition-all inline-flex items-center space-x-1.5 self-start md:self-center shrink-0"
              >
                <span>Support Education</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <blockquote className="bg-[#faf8f5] border-l-4 border-[#b45309] rounded-r-2xl p-4 sm:p-5 italic text-stone-700 text-sm sm:text-base">
              &ldquo;Education is the most powerful weapon which you can use to change the world.&rdquo;
              <span className="block not-italic text-xs font-bold text-[#1b4332] mt-1.5">
                — Nelson Mandela
              </span>
            </blockquote>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-stone-600 text-sm leading-relaxed">
              <div className="space-y-4">
                <p>
                  Even decades after independence, millions of children in India still lack access to formal schooling. Illiteracy remains a primary driver of poverty, limited opportunity, and child labour.
                </p>
                <p>
                  Globally, education is recognized as the key to human growth, development, and prosperity. It is not only a powerful agent of personal change—it improves health and livelihoods, contributes significantly to social stability, drives long-term economic growth, and helps achieve sustainable development goals. Early childhood education prepares children for future learning and all-round growth.
                </p>
              </div>
              <div className="bg-[#f5f2eb]/70 rounded-2xl p-5 border border-[#e7e5e4] space-y-3">
                <h3 className="font-display font-bold text-base text-[#1b4332]">
                  Anil Educational Center — Village Learning Hubs
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Keeping this in mind, we have established an Educational &amp; Creative Learning Center—named <strong>Anil Educational Center</strong>—for children from underprivileged rural communities.
                </p>
                <ul className="space-y-2 text-xs text-stone-700 pt-1">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-0.5" />
                    <span>Promotes a creative and supportive learning spirit among young children, encouraging them to aspire toward higher and professional education.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 size={15} className="text-emerald-700 shrink-0 mt-0.5" />
                    <span>A flagship DPF initiative focused on bringing more students—with special emphasis on the <strong>girl child</strong>—into the formal education system for all-round development.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. DevPrabha Agri-Entrepreneur Center */}
          <section className="bg-white rounded-3xl p-6 md:p-10 border border-[#e7e5e4] shadow-soft space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e7e5e4] pb-5">
              <div className="flex items-start space-x-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <Sprout size={24} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#b45309] font-bold">
                    Farm, Food &amp; Business
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1b4332] tracking-tight">
                    DevPrabha Agri-Entrepreneur Center
                  </h2>
                </div>
              </div>
              <Link
                href="/join"
                className="bg-[#1b4332] hover:bg-[#143527] text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-soft transition-all inline-flex items-center space-x-1.5 self-start md:self-center shrink-0"
              >
                <span>Partner with Us</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#faf8f5] rounded-2xl p-4 border border-[#e7e5e4]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#b45309] font-bold block mb-1">
                  Vision
                </span>
                <p className="text-sm font-semibold text-[#1b4332]">
                  &ldquo;Empower farmers through training &amp; technology to transform them into agricultural entrepreneurs.&rdquo;
                </p>
              </div>
              <div className="bg-[#faf8f5] rounded-2xl p-4 border border-[#e7e5e4]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#b45309] font-bold block mb-1">
                  Objective
                </span>
                <p className="text-sm font-semibold text-[#1b4332]">
                  Make farmers active partners in poverty alleviation and sustainable development of rural and semi-urban areas.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-[#1b4332] mb-4">
                Core Work Areas
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Farming & Micro-Enterprise */}
                <div className="bg-[#faf8f5] rounded-2xl p-5 border border-[#e7e5e4] space-y-3">
                  <div className="flex items-center space-x-2 text-[#1b4332] font-bold text-sm">
                    <Sprout size={18} className="text-emerald-700 shrink-0" />
                    <span>Agri-Enterprise &amp; Allied Sectors</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-700">
                    <li>• Tech-Based &amp; Modern Farming</li>
                    <li>• Dairy &amp; Livestock Management</li>
                    <li>• Rural Entrepreneurship &amp; Food Processing</li>
                    <li>• Agri-Micro-Retail &amp; Direct Farmer Networks</li>
                  </ul>
                </div>

                {/* Harvesting & Supply Chain */}
                <div className="bg-[#faf8f5] rounded-2xl p-5 border border-[#e7e5e4] space-y-3">
                  <div className="flex items-center space-x-2 text-[#1b4332] font-bold text-sm">
                    <Warehouse size={18} className="text-[#b45309] shrink-0" />
                    <span>Harvesting &amp; Market Connectivity</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-700">
                    <li>• Minimize post-harvest crop losses using modern tech applications</li>
                    <li>• Maximize crop by-product utilization to supplement farm income</li>
                    <li>• Warehouse &amp; cold-storage chain for agri &amp; horticulture produce</li>
                    <li>• Tech-based national &amp; international market connectivity for better prices</li>
                    <li>• Integration with national and global supply chains</li>
                  </ul>
                </div>

                {/* Afforestation & Water Conservation */}
                <div className="bg-[#faf8f5] rounded-2xl p-5 border border-[#e7e5e4] space-y-3">
                  <div className="flex items-center space-x-2 text-[#1b4332] font-bold text-sm">
                    <Droplets size={18} className="text-sky-700 shrink-0" />
                    <span>Afforestation &amp; Water Conservation</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-700">
                    <li>• Partner on afforestation drives with corporates, government bodies, PSUs, and global organizations</li>
                    <li>• Awareness drives to protect water bodies from contamination and promote groundwater recharge</li>
                    <li>• Community drinking water initiatives in partnership with institutions and governments</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Prominent CSR CTA: Partner With Us in Building DevPrabha Hospital */}
        <section className="bg-[#123B60] text-white rounded-3xl p-8 sm:p-10 md:p-12 border border-[#0c2944] shadow-soft-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#D5A64A] font-bold bg-white/10 border border-[#D5A64A]/30 px-3.5 py-1 rounded-full">
              CSR &amp; Institutional Partnership Opportunity
            </span>
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
              Partner With Us in Building DevPrabha Hospital
            </h2>
            <p className="text-blue-100 text-sm leading-relaxed">
              Help us create accessible and affordable 200-bed multispecialty healthcare infrastructure in Sugauli, East Champaran—serving underserved families across North Bihar and adjoining Nepal. Eligible for Section 80G tax exemption &amp; CSR funding.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#D5A64A] hover:bg-[#b88b32] text-[#123B60] font-bold px-6 py-3.5 rounded-full shadow-soft transition-all text-xs uppercase tracking-wider"
            >
              <span>Fund Hospital Construction</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 bg-[#26966A] hover:bg-[#1d7a55] text-white font-bold px-6 py-3.5 rounded-full shadow-soft transition-all text-xs uppercase tracking-wider"
            >
              <span>CSR &amp; Institutional Inquiry</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
