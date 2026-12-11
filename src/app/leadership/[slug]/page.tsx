import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Quote,
  Award,
  Linkedin,
  Twitter,
  Facebook,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { FOUNDERS } from "@/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FOUNDERS.map((leader) => ({
    slug: leader.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const leader = FOUNDERS.find((f) => f.slug === slug);

  if (!leader) {
    return {
      title: "Leadership Profile Not Found",
    };
  }

  return {
    title: `${leader.name} — Governing Council`,
    description: leader.executiveSummary.slice(0, 160),
    alternates: { canonical: `/leadership/${leader.slug}` },
    openGraph: {
      title: `${leader.name} | Dev Prabha Foundation`,
      description: leader.subtitle,
      url: `/leadership/${leader.slug}`,
      images: [leader.image],
    },
  };
}

export default async function LeadershipProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const leader = FOUNDERS.find((f) => f.slug === slug);

  if (!leader) {
    notFound();
  }

  const otherLeaders = FOUNDERS.filter((f) => f.slug !== leader.slug);

  return (
    <div className="py-10 md:py-16 bg-[#faf8f5] animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-medium text-stone-500">
          <Link href="/" className="hover:text-[#1b4332] transition-colors">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link href="/about" className="hover:text-[#1b4332] transition-colors">
            About Us &amp; Governing Council
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#1b4332] font-semibold truncate">{leader.name}</span>
        </nav>

        {/* Main 2-Column Editorial Grid: Sticky Left Profile + Right Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR: Sticky Profile Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-[#e7e5e4] shadow-soft space-y-5">
              {/* Portrait */}
              <div className="relative aspect-[4/4] w-full rounded-2xl overflow-hidden bg-stone-100 border border-[#e7e5e4]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-3 left-3 bg-[#1b4332]/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Governing Council
                </span>
              </div>

              {/* Identity */}
              <div className="space-y-2">
                <h1 className="font-display font-black text-2xl text-[#1b4332] tracking-tight leading-tight">
                  {leader.name}
                </h1>
                <p className="text-xs font-bold text-[#b45309] leading-snug">
                  {leader.role}
                </p>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-1">
                  {leader.subtitle}
                </p>
              </div>

              {/* Quick Section Navigation */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 font-bold block">
                  In This Profile
                </span>
                <div className="flex flex-col space-y-1">
                  <a
                    href="#executive-summary"
                    className="text-xs font-semibold text-stone-600 hover:text-[#1b4332] hover:translate-x-0.5 transition-all py-1 flex items-center space-x-1.5"
                  >
                    <ChevronRight size={12} className="text-[#b45309]" />
                    <span>Executive Summary</span>
                  </a>
                  {leader.sections.map((sec, idx) => (
                    <a
                      key={idx}
                      href={`#section-${idx}`}
                      className="text-xs font-semibold text-stone-600 hover:text-[#1b4332] hover:translate-x-0.5 transition-all py-1 flex items-center space-x-1.5"
                    >
                      <ChevronRight size={12} className="text-[#b45309]" />
                      <span className="truncate">{sec.heading}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Links + Back CTA */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  {leader.socials.linkedin && (
                    <a
                      href={leader.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-[#f5f2eb] hover:bg-[#1b4332] text-[#1b4332] hover:text-white transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={14} />
                    </a>
                  )}
                  {leader.socials.twitter && (
                    <a
                      href={leader.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-[#f5f2eb] hover:bg-[#1b4332] text-[#1b4332] hover:text-white transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter size={14} />
                    </a>
                  )}
                  {leader.socials.facebook && (
                    <a
                      href={leader.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-[#f5f2eb] hover:bg-[#1b4332] text-[#1b4332] hover:text-white transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook size={14} />
                    </a>
                  )}
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center space-x-1 text-[11px] font-bold uppercase tracking-wider text-[#1b4332] hover:text-[#b45309] transition-colors"
                >
                  <ArrowLeft size={13} />
                  <span>All Council</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Executive Summary & Varied Biography Sections */}
          <main className="lg:col-span-8 space-y-6">
            {/* Executive Summary */}
            <section
              id="executive-summary"
              className="bg-[#1b4332] text-white rounded-3xl p-7 sm:p-8 shadow-soft space-y-3"
            >
              <div className="flex items-center space-x-2 text-amber-300 text-xs font-mono uppercase tracking-wider font-bold">
                <Award size={15} />
                <span>Executive Summary</span>
              </div>
              <p className="text-stone-100 text-sm sm:text-[15px] leading-relaxed">
                {leader.executiveSummary}
              </p>
            </section>

            {/* Biography Sections with Varied Presentation */}
            {leader.sections.map((section, idx) => {
              const useTwoColGrid = section.items.length >= 4;
              const isWarmAccent = idx % 2 === 1;

              return (
                <section
                  key={idx}
                  id={`section-${idx}`}
                  className={`rounded-3xl p-6 sm:p-8 border shadow-soft space-y-5 ${
                    isWarmAccent
                      ? "bg-[#f5f2eb]/70 border-[#e7e5e4]"
                      : "bg-white border-[#e7e5e4]"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1b4332]">
                      {section.heading}
                    </h2>
                    <span className="text-[11px] font-mono font-bold text-[#b45309] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      0{idx + 1}
                    </span>
                  </div>

                  {section.intro && (
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {section.intro}
                    </p>
                  )}

                  {useTwoColGrid ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {section.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="bg-white rounded-2xl p-4 border border-[#e7e5e4] flex items-start space-x-3 shadow-2xs"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-emerald-700 shrink-0 mt-0.5"
                          />
                          <div className="text-xs sm:text-[13px] text-stone-700 leading-relaxed">
                            {item.label && (
                              <strong className="text-[#1b4332] block mb-0.5">
                                {item.label}
                              </strong>
                            )}
                            <span>{item.text}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {section.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="bg-[#faf8f5] rounded-2xl p-4 sm:p-5 border-l-4 border-[#b45309] flex items-start space-x-3"
                        >
                          <Sparkles
                            size={15}
                            className="text-[#b45309] shrink-0 mt-1"
                          />
                          <div className="text-sm text-stone-700 leading-relaxed">
                            {item.label && (
                              <strong className="text-[#1b4332]">{item.label}: </strong>
                            )}
                            <span>{item.text}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </main>
        </div>

        {/* FULL-WIDTH BELOW: Quote / Closing Legacy + Gallery + Other Council Members */}
        {leader.quote && (
          <blockquote className="bg-white border-l-4 border-[#b45309] rounded-r-3xl p-7 sm:p-9 shadow-soft flex items-start space-x-4 border border-[#e7e5e4]">
            <Quote size={30} className="text-[#b45309] shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-display italic font-bold text-lg sm:text-xl text-[#1b4332] leading-snug">
                &ldquo;{leader.quote}&rdquo;
              </p>
              <span className="block text-xs font-bold text-[#b45309]">
                — {leader.name}
              </span>
            </div>
          </blockquote>
        )}

        {leader.closingNote && (
          <section className="bg-[#f5f2eb] rounded-3xl p-7 sm:p-9 border border-[#e7e5e4] space-y-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1b4332]">
              {leader.closingNote.heading}
            </h2>
            <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
              {leader.closingNote.text}
            </p>
          </section>
        )}

        {/* Additional Leader Photos (when provided) */}
        {leader.galleryImages && leader.galleryImages.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display font-bold text-xl text-[#1b4332]">
              Gallery &amp; Moments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {leader.galleryImages.map((imgSrc, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden border border-[#e7e5e4] bg-white shadow-soft aspect-[4/3]"
                >
                  <img
                    src={imgSrc}
                    alt={`${leader.name} moment ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Other Governing Council Members */}
        <section className="pt-6 border-t border-[#e7e5e4] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display font-bold text-xl text-[#1b4332]">
              Other Governing Council Members
            </h2>
            <Link
              href="/about"
              className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#b45309] hover:text-[#1b4332] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to About Us</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherLeaders.map((other) => (
              <Link
                key={other.slug}
                href={`/leadership/${other.slug}`}
                className="group bg-white rounded-3xl p-5 border border-[#e7e5e4] hover:border-[#1b4332]/40 shadow-soft hover:shadow-soft-lg transition-all flex items-center space-x-4"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#b45309]/30 shrink-0">
                  <img
                    src={other.image}
                    alt={other.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-base text-[#1b4332] group-hover:text-[#b45309] transition-colors truncate">
                    {other.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#b45309] truncate">
                    {other.role}
                  </p>
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-stone-500 group-hover:text-[#1b4332] mt-1">
                    <span>Read Full Profile</span>
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
