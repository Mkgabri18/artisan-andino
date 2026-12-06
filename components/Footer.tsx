"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Check, Award, Mail, Phone, MapPin } from "./Icons";

export const Footer: React.FC = () => {
  const { footer, brand, features } = siteConfig;
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmailSubmitted(true);
      setTimeout(() => setEmailSubmitted(false), 4000);
      setEmail("");
    }
  };

  return (
    <footer
      id={footer.sectionId}
      className="relative w-full bg-bg-dark text-bg-primary pt-24 pb-16 px-6 md:px-16 overflow-hidden"
    >
      {/* Geometric Andean Zigzag Pattern */}
      <div className="pattern-zigzag absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        {/* Top Manifesto & Seasonal Dispatch Card */}
        <div className="p-8 md:p-14 rounded-md border border-bg-primary/15 bg-bg-primary/[0.03] mb-20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className={features.enableNewsletter ? "lg:col-span-7" : "lg:col-span-12"}>
              <span className="text-caption-craft text-secondary font-semibold mb-3 block">
                {footer.eyebrow}
              </span>
              <h2 className="text-fluid-h2 text-bg-primary mb-5">
                {footer.headline}
              </h2>
              <p className="text-sm sm:text-base text-bg-primary/75 leading-relaxed mb-8 max-w-xl">
                {footer.description}
              </p>
              <a
                href={footer.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary hover:bg-primary-hover text-bg-primary font-mono text-xs uppercase tracking-[0.12em] font-medium transition-colors duration-300"
              >
                <span>{footer.primaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {features.enableNewsletter && (
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-md border border-bg-primary/15 bg-bg-dark/60">
                <h3 className="font-display text-2xl font-medium text-bg-primary mb-2">
                  {footer.newsletter.title}
                </h3>
                <p className="text-xs sm:text-sm text-bg-primary/70 mb-5 leading-relaxed">
                  {footer.newsletter.description}
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={footer.newsletter.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-sm bg-bg-primary/5 border border-bg-primary/20 focus:border-secondary focus:outline-none text-xs text-bg-primary placeholder-bg-primary/40 font-mono transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-sm bg-secondary hover:bg-secondary-hover text-bg-primary text-xs font-mono uppercase tracking-[0.12em] font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    {emailSubmitted ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{footer.newsletter.subscribedLabel}</span>
                      </>
                    ) : (
                      <span>{footer.newsletter.buttonLabel}</span>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Practical Atelier Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-bg-primary/10 text-xs">
          <div>
            <div className="font-display text-xl tracking-[0.14em] uppercase font-semibold text-bg-primary mb-4">
              {brand.name}
            </div>
            <p className="text-bg-primary/70 leading-relaxed mb-4">
              {footer.aboutDescription}
            </p>
            <div className="flex items-center gap-2 text-tertiary-accent font-mono text-[11px]">
              <Award className="w-4 h-4 shrink-0" />
              <span>{footer.aboutBadge}</span>
            </div>
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-bg-primary/50 block mb-4">
              {footer.location.heading}
            </span>
            <p className="text-bg-primary/85 leading-relaxed mb-2 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <span>
                {footer.location.line1}
                <br />
                {footer.location.line2}
              </span>
            </p>
            <span className="font-mono text-[10px] text-bg-primary/50 block mt-2">
              {footer.location.coordinates}
            </span>
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-bg-primary/50 block mb-4">
              {footer.hours.heading}
            </span>
            {footer.hours.slots.map((slot, idx) => (
              <p
                key={slot.label}
                className={`text-bg-primary/85 leading-relaxed ${
                  idx < footer.hours.slots.length - 1 ? "mb-3" : ""
                }`}
              >
                <strong className="text-bg-primary font-medium">{slot.label}</strong>{" "}
                {slot.schedule}
                <br />
                <span className="font-mono text-[11px] text-bg-primary/65">{slot.time}</span>
              </p>
            ))}
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-bg-primary/50 block mb-4">
              {footer.communications.heading}
            </span>
            <p className="text-bg-primary/85 leading-relaxed mb-2.5 flex items-center gap-2">
              <Mail className="w-4 h-4 text-secondary shrink-0" />
              <span>{footer.communications.email}</span>
            </p>
            <p className="text-bg-primary/85 leading-relaxed flex items-center gap-2">
              <Phone className="w-4 h-4 text-secondary shrink-0" />
              <span>{footer.communications.phone}</span>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-bg-primary/50 uppercase tracking-[0.12em]">
          <div>
            © {new Date().getFullYear()} {brand.copyrightHolder}. TEJIDO A MANO EN PERÚ.
          </div>
          <div className="flex items-center gap-6">
            {footer.secondaryLinks.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
