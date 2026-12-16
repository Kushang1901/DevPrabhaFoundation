import React from "react";
import Link from "next/link";
import { Award, Quote, TrendingUp, HeartHandshake, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import { IMPACT_COUNTERS, BENEFICIARY_STORIES, ACHIEVEMENTS } from "@/data";

export const metadata = {
  title: "Our Impact & Stories",
  description:
    "Explore Dev Prabha Foundation's beneficiary stories, key achievements, impact statistics, and lasting social impact across rural Bihar.",
  alternates: { canonical: "/impact" },
  openGraph: {
    title: "Our Impact & Stories | Dev Prabha Foundation",
    description:
      "Beneficiary stories, achievements, statistics, and social impact of Dev Prabha Foundation since 2010.",
    url: "/impact",
  },
};

export default function ImpactPage() {
  return (
    <div
      id="impact-tab-content"
      className="py-12 md:py-20 bg-[#f8fafc] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#EA580C] font-bold bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full">
            Measurable Grassroots Change
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#071A57] tracking-tight">
            Our Impact &amp; Stories
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Real stories from rural families, verified milestones since 2010, and measurable outcomes across Healthcare, Education, Livelihood, and Community Initiatives.
          </p>
        </div>

        {/* 1. Statistics */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              Impact Statistics
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPACT_COUNTERS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft text-center space-y-2"
              >
                <div className="font-display font-black text-3xl sm:text-4xl text-[#071A57]">
                  <AnimatedCounter target={item.count} suffix={item.suffix} />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Beneficiary Stories */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A57] tracking-tight">
              Beneficiary Stories
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Voices of resilience from the communities we serve in East Champaran and rural Bihar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFICIARY_STORIES.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-stone-900 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-[#071A57] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      {story.pillar}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-1.5 text-[11px] font-mono text-slate-500">
                      <MapPin size={12} className="text-[#EA580C]" />
                      <span>{story.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071A57]">{story.name}</h3>
                    <blockquote className="text-xs italic text-slate-700 bg-blue-50/70 border-l-2 border-[#EA580C] pl-3 py-2 rounded-r-lg flex items-start space-x-2">
                      <Quote size={14} className="text-[#EA580C] shrink-0 mt-0.5" />
                      <span>&ldquo;{story.quote}&rdquo;</span>
                    </blockquote>
                    <p className="text-xs text-stone-600 leading-relaxed">{story.story}</p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex items-center space-x-2 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl">
                    <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                    <span>{story.outcome}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Achievements */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#1b4332] tracking-tight">
              Key Achievements &amp; Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e7e5e4] shadow-soft flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-[#b45309] bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    <Award size={13} />
                    <span>{ach.year}</span>
                  </span>
                  <span className="text-xs font-bold text-[#1b4332] bg-[#f5f2eb] px-3 py-1 rounded-full">
                    {ach.metric}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-[#1b4332]">{ach.title}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Social Impact */}
        <section className="bg-[#1b4332] text-white rounded-3xl p-8 sm:p-12 shadow-soft-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 text-amber-300 text-xs font-mono uppercase tracking-wider font-bold">
              <TrendingUp size={15} />
              <span>Social Impact</span>
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">
              Building Self-Reliant Rural Ecosystems Through H.E.L.P.
            </h2>
            <p className="text-stone-200 text-sm leading-relaxed">
              Our integrated approach ensures that preventive healthcare reduces medical debt, village study circles keep first-generation learners and girls in school, and women-led Self-Help Groups and agro-cooperatives build generational household stability.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center space-x-2 bg-[#071A57] hover:bg-[#0a2472] text-white font-bold px-6 py-3.5 rounded-full shadow-lg text-xs uppercase tracking-wider transition-all"
            >
              <HeartHandshake size={15} />
              <span>Support Our Impact</span>
            </Link>
            <Link
              href="/join"
              className="inline-flex items-center justify-center space-x-2 border border-white/40 hover:bg-white/10 text-white font-bold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all"
            >
              <span>Partner With Us</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
