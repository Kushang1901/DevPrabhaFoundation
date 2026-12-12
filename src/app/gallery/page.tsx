"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, Images, Video, Calendar, Activity as ActivityIcon, BookOpen, Play, MapPin } from "lucide-react";
import { GALLERY_IMAGES, GALLERY_VIDEOS, GALLERY_EVENTS, ACTIVITIES, BLOGS } from "@/data";
import { Blog } from "@/types";

type GalleryTab = "photos" | "videos" | "events" | "field" | "blogs";

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<GalleryTab>("photos");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [displayIndex, setDisplayIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const openLightbox = (index: number) => {
    setDisplayIndex(index);
    setIsMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  };

  const closeLightbox = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsMounted(false);
      setDisplayIndex(null);
    }, 300);
  }, []);

  const handlePrev = useCallback(() => {
    setDisplayIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1;
    });
  }, []);

  const handleNext = useCallback(() => {
    setDisplayIndex((prev) => {
      if (prev === null) return null;
      return prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1;
    });
  }, []);

  // Keyboard navigation (Esc, Left, Right) & body scroll lock
  useEffect(() => {
    if (!isMounted) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMounted, closeLightbox, handlePrev, handleNext]);

  const currentImage =
    displayIndex !== null ? GALLERY_IMAGES[displayIndex] : null;

  return (
    <div
      id="gallery-tab-content"
      className="py-16 md:py-24 bg-[#faf8f5] animate-in fade-in duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#1b4332] tracking-tight">
            Gallery &amp; Media Hub
          </h1>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            Explore our Photographs, Videos, Events, Field Activities, and Blogs from East Champaran and rural Bihar.
          </p>
        </div>

        {/* 5 Gallery Section Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: "photos" as GalleryTab, label: "Photographs", icon: Images },
            { id: "videos" as GalleryTab, label: "Videos", icon: Video },
            { id: "events" as GalleryTab, label: "Events", icon: Calendar },
            { id: "field" as GalleryTab, label: "Field Activities", icon: ActivityIcon },
            { id: "blogs" as GalleryTab, label: "Blogs", icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#168BDE] text-white shadow-soft"
                    : "bg-white text-stone-700 border border-[#e7e5e4] hover:border-[#168BDE]/50 hover:text-[#168BDE]"
                }`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-[#168BDE]"} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Photographs */}
        {activeTab === "photos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((image, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className="group relative overflow-hidden rounded-3xl bg-stone-900 border border-[#e7e5e4] hover:border-[#168BDE] shadow-soft hover:shadow-soft-lg hover:-translate-y-1 cursor-pointer transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.caption || `Gallery ${index + 1}`}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#143527]/85 via-[#143527]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <p className="text-xs text-white font-medium leading-relaxed drop-shadow">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Videos */}
        {activeTab === "videos" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft hover:shadow-soft-lg transition-all flex flex-col"
              >
                <div className="relative aspect-video bg-stone-900 overflow-hidden group">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#b45309]/95 text-white flex items-center justify-center shadow-lg">
                      <Play size={20} className="fill-white ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 bg-[#1b4332]/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {vid.category}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h2 className="font-display font-bold text-lg text-[#1b4332]">{vid.title}</h2>
                  <p className="text-xs text-stone-600 leading-relaxed">{vid.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Events */}
        {activeTab === "events" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_EVENTS.map((evt) => (
              <div
                key={evt.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft flex flex-col"
              >
                <div className="relative h-48 bg-stone-900 overflow-hidden">
                  <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-white/95 text-[#1b4332] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    {evt.category}
                  </span>
                </div>
                <div className="p-6 space-y-3 flex-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#b45309] font-semibold">
                    <span>{evt.date}</span>
                    <span className="flex items-center space-x-1 text-stone-500">
                      <MapPin size={11} />
                      <span>{evt.location}</span>
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-lg text-[#1b4332]">{evt.title}</h2>
                  <p className="text-xs text-stone-600 leading-relaxed">{evt.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Field Activities */}
        {activeTab === "field" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACTIVITIES.slice(0, 6).map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft flex flex-col justify-between"
              >
                <div className="relative h-48 bg-stone-900 overflow-hidden">
                  <img src={act.image} alt={act.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-white/95 text-[#1b4332] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    {act.category}
                  </span>
                </div>
                <div className="p-6 space-y-2.5 flex-1">
                  <h2 className="font-display font-bold text-lg text-[#1b4332]">{act.title}</h2>
                  <p className="text-xs text-stone-600 leading-relaxed">{act.description}</p>
                  {act.impact && (
                    <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                      {act.impact}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Blogs */}
        {activeTab === "blogs" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOGS.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e7e5e4] shadow-soft flex flex-col justify-between"
              >
                <div className="relative h-48 bg-stone-900 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-[#b45309] font-semibold">
                      {blog.date} • {blog.author}
                    </div>
                    <h2 className="font-display font-bold text-lg text-[#1b4332]">{blog.title}</h2>
                    <p className="text-xs text-stone-600 leading-relaxed">{blog.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedBlog(blog)}
                    className="mt-4 inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#1b4332] hover:text-[#b45309] cursor-pointer"
                  >
                    Read Full Article →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Blog Reader Modal */}
      {selectedBlog && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-[#b45309] font-semibold">
                  {selectedBlog.date} • {selectedBlog.author}
                </span>
                <h2 className="font-display font-bold text-2xl text-[#1b4332] mt-1">
                  {selectedBlog.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedBlog(null)}
                className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                aria-label="Close article"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="w-full h-56 object-cover rounded-2xl"
            />
            <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
              {selectedBlog.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Smooth Animated Lightbox Modal */}
      {isMounted && currentImage && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 transition-all duration-300 ease-out ${
            isVisible
              ? "bg-[#091811]/85 backdrop-blur-md opacity-100"
              : "bg-[#091811]/0 backdrop-blur-none opacity-0"
          }`}
          onClick={closeLightbox}
        >
          <div
            className={`relative max-w-4xl w-full rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-[#0e241a] transition-all duration-300 ease-out ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-90 translate-y-6"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#143527] border-b border-white/10">
              <div className="flex items-center space-x-2.5">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#b45309] text-white text-[11px] font-bold tracking-wider">
                  <Images size={12} />
                  <span>
                    {(displayIndex ?? 0) + 1} / {GALLERY_IMAGES.length}
                  </span>
                </span>
                <span className="text-xs sm:text-sm font-semibold text-stone-200 hidden min-[380px]:inline">
                  Dev Prabha Foundation • Ground Impact
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#b45309] text-white flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer"
                title="Close (Esc)"
                aria-label="Close Lightbox"
              >
                <X size={18} />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-[#08150f] flex items-center justify-center min-h-[280px] sm:min-h-[400px] p-2 sm:p-4">
              {/* Previous */}
              <button
                onClick={handlePrev}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#143527]/85 hover:bg-[#b45309] border border-white/20 text-white flex items-center justify-center z-10 transition-all hover:scale-105 active:scale-95 shadow-lg backdrop-blur-xs cursor-pointer"
                title="Previous Photo"
                aria-label="Previous Photo"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                key={displayIndex}
                src={currentImage.src}
                alt={currentImage.caption}
                className="w-full max-h-[68vh] object-contain mx-auto rounded-xl animate-in fade-in zoom-in-95 duration-300"
              />

              {/* Next */}
              <button
                onClick={handleNext}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#143527]/85 hover:bg-[#b45309] border border-white/20 text-white flex items-center justify-center z-10 transition-all hover:scale-105 active:scale-95 shadow-lg backdrop-blur-xs cursor-pointer"
                title="Next Photo"
                aria-label="Next Photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Caption & Quick Dots Footer */}
            <div className="px-4 sm:px-6 py-4 bg-[#143527] border-t border-white/10 space-y-3">
              {currentImage.caption && (
                <p className="text-center text-stone-100 text-xs sm:text-sm font-medium leading-relaxed">
                  {currentImage.caption}
                </p>
              )}

              {/* Quick Dot Navigation */}
              <div className="flex items-center justify-center space-x-1.5">
                {GALLERY_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setDisplayIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      displayIndex === idx
                        ? "w-6 bg-[#168BDE]"
                        : "w-1.5 bg-white/25 hover:bg-white/50"
                    }`}
                    aria-label={`View photo ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
