"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle, AlertCircle, MessageCircle, Handshake, Users, Microscope, Briefcase, FileSpreadsheet, GraduationCap, HeartHandshake } from "lucide-react";
import confetti from "canvas-confetti";

const JOIN_TRACKS = [
  {
    id: "Partnership",
    title: "Partnership",
    subtitle: "Corporate, Public & Private Partners",
    icon: Handshake,
    quote: "DPF’s Corporate, Public and Private Partners are key components of its success.",
    desc: "Collaborate with us through CSR funding, institutional alliances, and program sponsorships to scale Healthcare, Education, and Livelihood initiatives across rural Bihar.",
  },
  {
    id: "Volunteers",
    title: "Volunteers",
    subtitle: "Regular & Need-Based Community Associates",
    icon: Users,
    desc: "Dev Prabha Foundation honours and values the dedicated service of our Associates (Volunteers) who support health camps, tutoring, and relief drives.",
  },
  {
    id: "Internship",
    title: "Internship",
    subtitle: "Students, Social Work & Medical Interns",
    icon: GraduationCap,
    desc: "Hands-on field internships for university students, public health trainees, and young professionals in community outreach, research, and rural development.",
  },
  {
    id: "Fundraising Campaign",
    title: "Fundraising Campaign",
    subtitle: "Champion a Cause for Rural Communities",
    icon: HeartHandshake,
    desc: "Start or join a community fundraising campaign for the 200-Bed DevPrabha Memorial Hospital, school retention kits, or Sanjeevani Free Medical Camps.",
  },
  {
    id: "DP Research Fellow",
    title: "DP Research Fellow",
    subtitle: "Healthcare, Education, Agri & Social Research",
    icon: Microscope,
    desc: "We encourage and partner in research programs by Governments, Corporate & Social Organizations, and Institutions across Healthcare, Education, and Agriculture.",
  },
  {
    id: "Careers",
    title: "Careers at DPF",
    subtitle: "Shape Your Purpose-Driven Career",
    icon: Briefcase,
    desc: "Dev Prabha Foundation provides opportunities and supports young, bright, and inspirational people in career advancement—combining grassroots impact with growth.",
  },
  {
    id: "Project Proposal",
    title: "Project Proposals",
    subtitle: "Corporate, Govt, PSU & Global Collaborations",
    icon: FileSpreadsheet,
    desc: "We invite Corporates, Governments, PSUs, and International Institutions to collaborate with us on project proposals, research studies, and field execution.",
  },
];

export default function JoinPage() {
  const [volunteerForm, setVolunteerForm] = useState({
    track: "Volunteers",
    name: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    message: "",
  });
  const [volunteerStatus, setVolunteerStatus] = useState<{
    success?: boolean;
    message?: string;
  } | null>(null);
  const [isVolunteering, setIsVolunteering] = useState(false);

  const triggerSuccesConfetti = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
  };

  const executeVolunteer = async (sendViaWhatsApp = false) => {
    if (
      !volunteerForm.name ||
      !volunteerForm.email ||
      !volunteerForm.phone ||
      !volunteerForm.address ||
      !volunteerForm.occupation
    ) {
      setVolunteerStatus({
        success: false,
        message: "Please fill out all required fields (Name, Email, Phone, Address, Occupation).",
      });
      return;
    }
    setIsVolunteering(true);
    setVolunteerStatus(null);

    const formDataToSave = { ...volunteerForm };

    try {
      // 1. Permanently record volunteer registration to MongoDB Atlas
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formDataToSave,
          channel: sendViaWhatsApp ? "WhatsApp & Web Form" : "Web Form",
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to save volunteer application to database.");
      }

      // 2. Open WhatsApp if requested
      if (sendViaWhatsApp) {
        const waText =
          `*New Join Us Application (${formDataToSave.track}) - Dev Prabha Foundation*\n\n` +
          `🎯 *Track:* ${formDataToSave.track}\n` +
          `👤 *Name:* ${formDataToSave.name}\n` +
          `📞 *Phone:* ${formDataToSave.phone}\n` +
          `📧 *Email:* ${formDataToSave.email}\n` +
          `🏠 *City Address:* ${formDataToSave.address}\n` +
          `💼 *Occupation:* ${formDataToSave.occupation}\n\n` +
          `💬 *Assistance Details:*\n${formDataToSave.message || "Ready to assist in health camps and rural missions."}`;

        const waUrl = `https://wa.me/919480259311?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, "_blank");

        setVolunteerStatus({
          success: true,
          message: "Application submitted! WhatsApp opened with our coordinator (+91 9480259311).",
        });
      } else {
        setVolunteerStatus({
          success: true,
          message: "Your volunteer registration has been saved successfully! Our coordinators will contact you soon.",
        });
      }

      setVolunteerForm({
        track: "Associates (Volunteer)",
        name: "",
        email: "",
        phone: "",
        address: "",
        occupation: "",
        message: "",
      });
      triggerSuccesConfetti();
    } catch (err: any) {
      setVolunteerStatus({
        success: false,
        message: err?.message || "Unable to save your application. Please try again or contact us on WhatsApp.",
      });
    } finally {
      setIsVolunteering(false);
    }
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeVolunteer(false);
  };

  return (
    <div
      id="join-tab-content"
      className="py-16 md:py-24 bg-[#faf8f5] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-[#b45309] font-bold bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Healthcare • Education • Livelihood • inPartnership
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#1b4332] tracking-tight">
            Join Us &amp; Partner with DPF
          </h1>
          <p className="text-stone-700 text-sm md:text-base font-semibold italic">
            &ldquo;Join DPF in our drive to &lsquo;Empower people to transform their lives through HELP&rsquo;&rdquo;
          </p>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
            Collaborate with us as a Partner, Associate (Volunteer), DP Research Fellow, Career Applicant, or Project Proposal Collaborator.
          </p>
        </div>

        {/* 5 Engagement Tracks from DPF Charter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {JOIN_TRACKS.map((track) => {
            const Icon = track.icon;
            const isSelected = volunteerForm.track === track.id;
            return (
              <div
                key={track.id}
                onClick={() => setVolunteerForm({ ...volunteerForm, track: track.id })}
                className={`cursor-pointer rounded-3xl p-6 border transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? "bg-white border-[#1b4332] ring-2 ring-[#1b4332]/15 shadow-soft"
                    : "bg-white border-[#e7e5e4] hover:border-stone-300 shadow-soft"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-[#1b4332]/10 text-[#1b4332] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? "bg-[#1b4332] text-white"
                          : "bg-[#f5f2eb] text-stone-600"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select Track"}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#1b4332]">
                      {track.title}
                    </h2>
                    <span className="text-[11px] font-mono text-[#b45309] font-semibold">
                      {track.subtitle}
                    </span>
                  </div>
                  {track.quote && (
                    <p className="text-xs italic font-semibold text-stone-700 bg-[#faf8f5] border-l-2 border-[#b45309] pl-3 py-1.5 rounded-r-lg">
                      &ldquo;{track.quote}&rdquo;
                    </p>
                  )}
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {track.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Volunteer Information */}
          <div className="space-y-6">
            <h2 className="font-display font-bold text-2xl text-[#1b4332] tracking-tight">
              Why Volunteer with DPF?
            </h2>

            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              We believe in structured tasks rather than vague affiliations.
              When you register with Dev Prabha Foundation, you are aligned
              based on your geographical proximity, professional expertise and
              schedule availability.
            </p>

            <div className="space-y-4">
              {[
                {
                  title: "Clinical Support Camp Coordinator",
                  desc: "For nurses, doctors, and camp coordinators to supervise health screenings and medicine distribution in rural wards.",
                },
                {
                  title: "Smart Study Tutoring Core",
                  desc: "For teachers, young scholars, and engineering graduates to teach digital basics or language classes in evening camps.",
                },
                {
                  title: "Afforestation & Awareness Watch",
                  desc: "For university students and environmental volunteers to map native tree clusters and coordinate community cleanup drives.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-5 rounded-2xl border border-[#e7e5e4] flex items-start space-x-3 shadow-soft"
                >
                  <div className="p-2 bg-[#b45309]/10 rounded-xl text-[#b45309] shrink-0">
                    <Sparkles size={16} />
                  </div>

                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-[#1b4332] leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-stone-600 text-xs mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteer Registration Form */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-[#e7e5e4] shadow-soft space-y-6">
            <div className="border-b border-[#e7e5e4] pb-4">
              <h3 className="font-display font-bold text-lg text-[#1b4332]">
                Volunteer Recruitment Application
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Please provide valid contact details. Applications are reviewed by our coordinators.
              </p>
            </div>

            <form
              onSubmit={handleVolunteerSubmit}
              className="space-y-4 text-xs font-semibold"
            >
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                  Engagement Track *
                </label>
                <select
                  value={volunteerForm.track}
                  onChange={(e) =>
                    setVolunteerForm({ ...volunteerForm, track: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                >
                  {JOIN_TRACKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Meenakshi Iyer"
                  value={volunteerForm.name}
                  onChange={(e) =>
                    setVolunteerForm({ ...volunteerForm, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. meenakshi@gmail.com"
                    value={volunteerForm.email}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                    Phone Contact *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile"
                    value={volunteerForm.phone}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        phone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                    City Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Varanasi, UP"
                    value={volunteerForm.address}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        address: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                    Current Occupation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Clinical Pharmacist / Student"
                    value={volunteerForm.occupation}
                    onChange={(e) =>
                      setVolunteerForm({
                        ...volunteerForm,
                        occupation: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-500 font-extrabold mb-1">
                  Describe how you would like to support DPF initiatives
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide any comments about your available hours or medical qualifications..."
                  value={volunteerForm.message}
                  onChange={(e) =>
                    setVolunteerForm({
                      ...volunteerForm,
                      message: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 bg-[#faf8f5] border border-[#e7e5e4] rounded-2xl focus:outline-none focus:ring-1 focus:ring-[#b45309] text-stone-800 text-xs font-semibold"
                />
              </div>

              {volunteerStatus && (
                <div
                  className={`p-3.5 rounded-2xl text-xs font-bold space-y-2 ${
                    volunteerStatus.success
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                      : "bg-rose-50 text-rose-500 border border-rose-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {volunteerStatus.success ? (
                      <CheckCircle size={16} className="text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle size={16} className="text-rose-600 shrink-0" />
                    )}
                    <span>{volunteerStatus.message}</span>
                  </div>
                  {volunteerStatus.success && (
                    <div className="pt-1">
                      <a
                        href="https://wa.me/919480259311?text=Hello%20Dev%20Prabha%20Foundation,%20I%20have%20submitted%20my%20volunteer%20application%20on%20your%20website."
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 bg-[#25D366] hover:bg-[#1ebc59] text-white px-3 py-1.5 rounded-xl font-bold text-[11px] shadow-sm transition-all"
                      >
                        <MessageCircle size={13} className="fill-white" />
                        <span>Chat Directly on WhatsApp (+91 9480259311)</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={isVolunteering}
                  className="w-full sm:w-3/4 md:w-2/3 bg-[#1b4332] hover:bg-[#143527] text-white py-3.5 px-8 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-soft active:scale-95 text-xs sm:text-sm cursor-pointer"
                >
                  {isVolunteering ? (
                    <span className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin block" />
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
