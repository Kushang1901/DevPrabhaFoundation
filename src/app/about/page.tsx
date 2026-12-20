import React from "react";
import Link from "next/link";
import { HeartPulse, BookOpen, Sprout, ShieldCheck, CheckCircle2, Eye, Compass, History, ArrowRight } from "lucide-react";
import { FOUNDERS, VISION_MISSION, CORE_VALUES } from "@/data";
import { getIconWidget } from "@/utils/getIconWidget";

export const metadata = {
  title: "About Us & Biographies",
  description:
    "Learn about Dev Prabha Foundation (Reg: 2034/2017, 12A & 80G Certified), our founding history, trustees, and our mission of Healthcare, Education, and Livelihood in Sugauli, Bihar.",
  alternates: { canonical: "/about" },
  keywords: [
    "Dev Prabha Foundation about",
    "charitable foundation Bihar",
    "healthcare foundation",
    "education foundation",
    "trustees Dev Prabha Foundation",
    "80G 12A registered trust",
  ],
  openGraph: {
    title: "About Us & Biographies | Dev Prabha Foundation",
    description:
      "Learn about Dev Prabha Foundation (Reg: 2034/2017, 12A & 80G Certified), our founding history, trustees, and our mission in Sugauli, Bihar.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div
      id="about-tab-content"
      className="py-12 md:py-20 bg-[#f8fafc] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">

          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#071A57] tracking-tight">
            Biography & Social Welfare Mission
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Registered Non-Government Public Charitable Trust operating since
            2010 to foster health, education, and livelihood security in rural India.
          </p>
        </div>

        {/* Foundation Story & Image Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-slate-700 text-sm leading-relaxed">
            <p className="text-base font-semibold text-[#071A57]">
              Dev Prabha Foundation started its journey in 2010 with the
              objective of &ldquo;Bringing change in the lives of people&rdquo;
              through individual and social development across Healthcare,
              Education, Livelihood, and Community Welfare.
            </p>

            <p>
              The founders of Dev Prabha Foundation strongly believe that
              individuals are the vital building blocks of society and the
              nation at large. Lasting progress is only possible when people are
              healthy, educated, and self-reliant.
            </p>

            <p>
              Dev Prabha Foundation aims to transform lives by improving
              community health, imparting academic and vocational education to
              encourage both entrepreneurship and employment, creating
              sustainable livelihood avenues, and fostering long-term prosperity.
            </p>

            {/* Official Legal Credentials Card */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft space-y-3 mt-4">
              <div className="flex items-center space-x-2 text-[#071A57] font-bold text-xs uppercase tracking-wider">
                <ShieldCheck size={16} className="text-[#15803D]" />
                <span>Statutory Registrations & Legal Identity</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
                <div className="flex items-start space-x-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Trust Reg No:</strong> 2034/2017 (Sub-Registrar Act 60)
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>NITI Aayog Darpan:</strong> BR/2018/0207803
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Section 12A:</strong> CIT(E)/Pat/12AA/04(341)/2018-19/1616-20
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Section 80G:</strong> CIT(E)/Pat/80G/11(31)/18-19/2861-65
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-soft-xl border-4 border-white bg-stone-900">
              <img
                src="/images/Aboutus.webp"
                alt="Dev Prabha Foundation Team and Beneficiaries"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent flex items-end p-5">
                <span className="text-xs text-white font-medium">
                  DPF Community Health & Education Drive in Bihar
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Operational Objectives */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              History, Vision, Mission &amp; Objectives
            </h2>
          </div>

          {/* History Timeline */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft space-y-4">
            <div className="flex items-center space-x-2.5 text-[#071A57]">
              <History size={20} className="text-[#EA580C]" />
              <h3 className="font-display font-bold text-xl">Our History</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Started in <strong>2010</strong> in East Champaran, Bihar, Dev Prabha Foundation began as a grassroots community effort addressing preventive healthcare and foundational education. Formalized as a Public Charitable Trust in <strong>2017</strong> (Reg. No. 2034/2017) with Section 12A, 80G, and NITI Aayog Darpan recognition, the foundation has grown into a multi-pillar movement spanning medical camps, village study centers, women&apos;s self-help groups, environmental drives, and the proposed 200-bed DevPrabha Memorial Hospital in Sugauli.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vision — Navy → Smooth White Curtain on Hover */}
            <div className="group relative overflow-hidden bg-[#123B60] text-white rounded-3xl p-7 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-[#0c2944] hover:border-[#123B60]/40">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-white/10 group-hover:bg-[#123B60] flex items-center justify-center text-[#D5A64A] group-hover:text-white group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <Eye size={22} />
                </div>
                <h3 className="font-display font-bold text-xl text-white group-hover:text-[#123B60] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  {VISION_MISSION.vision.title}
                </h3>
                <p className="text-blue-100 group-hover:text-slate-600 text-sm leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  &ldquo;{VISION_MISSION.vision.description}&rdquo;
                </p>
              </div>
            </div>

            {/* Mission — Green → Smooth White Curtain on Hover */}
            <div className="group relative overflow-hidden bg-[#26966A] text-white rounded-3xl p-7 shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-[#1d7a55] hover:border-[#26966A]/50">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-white/15 group-hover:bg-[#26966A] flex items-center justify-center text-white group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <Compass size={22} />
                </div>
                <h3 className="font-display font-bold text-xl text-white group-hover:text-[#26966A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  {VISION_MISSION.mission.title}
                </h3>
                <p className="text-emerald-50 group-hover:text-slate-600 text-sm leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  &ldquo;{VISION_MISSION.mission.description}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* All 7 Strategic Objectives — White → Smooth Rich Gold Curtain on Hover */}
          <div className="group relative overflow-hidden bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#D5A64A]/50 hover:border-[#9a6f1e] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#9a6f1e] via-[#b88628] to-[#cfa03d] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="relative z-10 space-y-4">
              <h3 className="font-display font-bold text-xl text-[#123B60] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                Our Key Objectives
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600 group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                {VISION_MISSION.objectivesList.map((obj, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-2.5 bg-[#f8fafc] group-hover:bg-white/15 p-3.5 rounded-2xl border border-slate-200 group-hover:border-white/30 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#26966A] group-hover:text-white shrink-0 mt-0.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <span className="leading-relaxed">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto pt-4 space-y-2">
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#071A57] tracking-tight">
              Operational Objectives
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Health Objectives — White → Smooth Orange Curtain on Hover */}
            <div className="group relative overflow-hidden bg-white rounded-3xl p-7 border border-slate-200 hover:border-[#ea580c] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#c2410c] via-[#ea580c] to-[#f59e0b] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 group-hover:bg-white flex items-center justify-center text-[#EA580C] group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <HeartPulse size={24} />
                </div>
                <h3 className="font-display font-bold text-lg text-[#071A57] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Health Objectives
                </h3>
                <p className="text-slate-600 group-hover:text-white/95 text-xs leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Strengthening local health systems, organizing diagnostic mega
                  camps, providing pediatric vitamins, and building the upcoming
                  200-bed multispecialty hospital in Sugauli.
                </p>
              </div>
            </div>

            {/* Educational Objectives — White → Smooth Navy Curtain on Hover */}
            <div className="group relative overflow-hidden bg-white rounded-3xl p-7 border border-slate-200 hover:border-[#071A57] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05123d] via-[#071A57] to-[#123B60] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-white flex items-center justify-center text-[#071A57] group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <BookOpen size={24} />
                </div>
                <h3 className="font-display font-bold text-lg text-[#071A57] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Educational Objectives
                </h3>
                <p className="text-slate-600 group-hover:text-white/95 text-xs leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Empowering children through digitized reading materials,
                  girl-child school retention bicycles, evening study circles,
                  and technical career guidance for rural youth.
                </p>
              </div>
            </div>

            {/* Livelihood Objectives — White → Smooth Emerald Curtain on Hover */}
            <div className="group relative overflow-hidden bg-white rounded-3xl p-7 border border-slate-200 hover:border-[#15803D] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14532d] via-[#15803D] to-[#26966A] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 group-hover:bg-white flex items-center justify-center text-[#15803D] group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <Sprout size={24} />
                </div>
                <h3 className="font-display font-bold text-lg text-[#071A57] group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Livelihood Objectives
                </h3>
                <p className="text-slate-600 group-hover:text-white/95 text-xs leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Creating sustainable livelihood opportunities through women
                  tailoring centers, organic composting agro-cooperatives, and
                  micro-lending self-help groups.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-orange-50 flex items-center justify-center">
                  {getIconWidget(val.icon, "text-[#EA580C]", 20)}
                </div>
                <h3 className="font-display font-bold text-base text-[#071A57]">{val.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pillars / Leadership */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              Founders &amp; Leadership (Governing Council)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((member) => (
              <Link
                key={member.slug}
                href={`/leadership/${member.slug}`}
                className="group bg-white rounded-3xl border border-slate-200 hover:border-[#071A57]/40 p-6 flex flex-col items-center text-center justify-between shadow-soft hover:shadow-soft-lg transition-all space-y-3"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#EA580C]/35 shadow-inner">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-base text-[#071A57] group-hover:text-[#EA580C] transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-[#15803D] block mt-0.5">
                      {member.role}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <span className="inline-flex items-center space-x-1 text-xs font-bold uppercase tracking-wider text-[#071A57] group-hover:text-[#EA580C] pt-2">
                  <span>View Full Profile</span>
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
