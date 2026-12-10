"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Newspaper, Bell, Calendar, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { NEWS_UPDATES } from "@/data";

export default function NewsPage() {
  const [filter, setFilter] = useState<"all" | "news" | "update">("all");
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredItems = NEWS_UPDATES.filter(
    (item) => filter === "all" || item.type === filter
  );

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubmitting(true);
    setSubStatus(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Unable to subscribe.");
      setSubStatus({ success: true, message: "Subscribed to DPF News & Updates!" });
      setEmail("");
    } catch (err) {
      setSubStatus({
        success: false,
        message: err instanceof Error ? err.message : "Subscription failed.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="news-tab-content"
      className="py-12 md:py-20 bg-[#faf8f5] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#b45309] font-bold bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full">
            Announcements &amp; Field Dispatches
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#1b4332] tracking-tight">
            News &amp; Updates
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Stay informed with official foundation news, project milestones, and latest updates from our field camps in Bihar.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: "all" as const, label: "All News & Updates", icon: Newspaper },
            { id: "news" as const, label: "News", icon: Newspaper },
            { id: "update" as const, label: "Latest Updates", icon: Bell },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1b4332] text-white shadow-soft"
                    : "bg-white text-stone-700 border border-[#e7e5e4] hover:border-[#1b4332]/40 hover:text-[#1b4332]"
                }`}
              >
                <Icon size={14} className={isActive ? "text-amber-300" : "text-[#b45309]"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* News & Updates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between"
            >
              <div>
                {item.image && (
                  <div className="relative h-56 bg-stone-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-[#1b4332]/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {item.type === "news" ? "News" : "Latest Update"}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 text-[#b45309] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      {item.tag}
                    </span>
                  </div>
                )}

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center space-x-1.5 text-xs font-mono text-stone-500">
                    <Calendar size={13} className="text-[#b45309]" />
                    <span>{item.date}</span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#1b4332] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between border-t border-stone-100">
                <Link
                  href="/projects"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#b45309] hover:text-[#1b4332] transition-colors"
                >
                  <span>Explore Related Work</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e7e5e4] shadow-soft max-w-3xl mx-auto text-center space-y-5">
          <h2 className="font-display font-bold text-2xl text-[#1b4332]">
            Subscribe for Foundation Updates
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Receive periodic updates on our medical camps, DevPrabha Memorial Hospital progress, and community programs.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl border border-[#e7e5e4] text-sm focus:outline-none focus:ring-2 focus:ring-[#1b4332]/20"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#1b4332] hover:bg-[#143527] text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {subStatus && (
            <div
              className={`inline-flex items-center space-x-1.5 text-xs font-semibold ${
                subStatus.success ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              {subStatus.success ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
              <span>{subStatus.message}</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
