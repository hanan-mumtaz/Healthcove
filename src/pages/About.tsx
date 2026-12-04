import React, { memo } from "react";
import { Award, BookOpen, Users, Heart, Star, graduationCap } from "lucide-react";
import n from "../assets/images/Profile.png";
import ParticleBackground from "../components/ParticleBackground";

/* ───────── UPDATED STATS FOR AREEJ ───────── */

const STATS = [
  { id: "clients", icon: Users, value: "100+", label: "Lives Touched" },
  { id: "edu", icon: Award, value: "BS (HND)", label: "In Progress" },
  { id: "focus", icon: Heart, value: "100%", label: "Faith-Centered" },
  { id: "region", icon: Star, value: "AJK", label: "First Virtual RD" },
];

/* ───────── OPTIMIZED COMPONENT ───────── */

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-50 relative pt-16">
      <div className="animated-background" />
      <ParticleBackground />

      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section - Areej's Introduction */}
<div className="grid md:grid-cols-2 gap-12 items-center mb-20">
  <div className="relative mt-4 mb-4 md:mt-0 flex justify-center md:justify-end md:pr-6">
    <div className="group relative w-72 sm:w-80 md:w-[365px]">
      {/* Upper-mid right sunlight bloom hugging the capsule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(240,253,244,0.32)_0%,rgba(167,243,208,0.12)_42%,transparent_70%)] blur-2xl"
      />

      {/* Subtle offset shadow frame shifted down-left */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-2 translate-y-2 rounded-[3rem] sm:rounded-[4.25rem] border border-white/15 bg-[#123830]/14 transition-all duration-500 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1.5"
      />

      {/* Capsule Portrait Container */}
      <div className="relative overflow-hidden rounded-[3rem] sm:rounded-[4.25rem] border border-t-white/75 border-r-white/60 border-l-[#123830]/35 border-b-[#123830]/30 bg-[#47796e] shadow-[-12px_14px_26px_-14px_rgba(8,32,27,0.38)]">
        <img
          src="https://res.cloudinary.com/dnkaadogz/image/upload/c_fill,g_face,q_auto:best,f_auto/v1796392947/output-onlinepngtools_7_oeyxux.png"
          alt="Areej - Student Dietitian"
          crossOrigin="anonymous"
          decoding="async"
          className="w-full h-[430px] sm:h-[465px] object-cover object-[center_22%] [backface-visibility:hidden] [transform:translateZ(0)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Natural upper-mid right sunlight pool + diagonal wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_91%_13%,rgba(255,253,242,0.24)_0%,rgba(255,253,242,0.07)_36%,transparent_66%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,253,242,0.14)_0%,transparent_48%,rgba(15,46,39,0.28)_100%)]"
        />

        {/* Asymmetric bottom-left shadow pocket */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_96%,rgba(12,38,32,0.48)_0%,rgba(12,38,32,0.16)_42%,transparent_72%)]"
        />

        {/* Crisp inner hairline rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[3rem] sm:rounded-[4.25rem] ring-1 ring-inset ring-white/20"
        />
      </div>

      {/* Glassmorphic Pill with top-right specular catchlight & lower-left depth */}
      <div className="absolute -bottom-4 -left-3 sm:-left-5 flex items-center gap-2.5 overflow-hidden rounded-2xl border border-t-white/40 border-r-white/12 border-l-[#0c2620]/50 border-b-[#0c2620]/40 bg-[#10332b]/75 px-3.5 py-2.5 text-white shadow-[-10px_12px_22px_-10px_rgba(6,24,20,0.42)] backdrop-blur-xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Glass light wash from top-right to bottom-left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,253,242,0.16)_0%,rgba(255,255,255,0.03)_50%,rgba(8,28,24,0.28)_100%)]"
        />
        <span className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-emerald-200 shadow-[0_0_8px_rgba(167,243,208,0.75)]" />
        <div className="relative z-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-200/95">
            BS Nutrition &amp; Dietetics
          </p>
          <p className="text-[12px] font-medium text-white/95">
            AJK, Pakistan
          </p>
        </div>
      </div>
    </div>
  </div>

  <div className="space-y-6">
    <h4 className="text-Mg font-bold tracking-widest uppercase text-sm">
      Virtual Dietitian From AJK, Pakistan
    </h4>
    <h1 className="text-4xl md:text-5xl font-bold text-Dg leading-tight">
      I am <span className="text-Mg">Areej</span>
    </h1>
    <p className="text-lg text-Dg leading-relaxed">
      A passionate <strong>Student Dietitian</strong> and <strong>Women&apos;s Health Specialist</strong> dedicated to transforming lives through faith-centered, culturally rooted, and evidence-based nutrition. Currently pursuing my BS in Human Nutrition &amp; Dietetics, I am on a mission to make quality nutrition accessible to every Pakistani woman.
    </p>
  </div>
</div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {STATS.map(({ id, icon: Icon, value, label }) => (
              <div
                key={id}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-center shadow-xl border border-white/50"
              >
                <div className="flex justify-center mb-4">
                  <Icon className="w-8 h-8 text-Mg" />
                </div>
                <div className="text-2xl font-bold mb-2 text-Dg">{value}</div>
                <div className="text-gray-700 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>

          {/* Deep Bio & Mission */}
          <div className="grid md:grid-cols-2 gap-10 mb-20">
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-white/50">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-1 bg-Mg rounded-full"></span>
                Inspired by Faith
              </h2>
              <p className="text-lg text-Dg leading-relaxed">
                I am deeply inspired by the healing wisdom Allah ﷻ has gifted us — from the blessed black seed our Prophet ﷺ called <em>"a cure for everything except death,"</em> to the dates that nourished Maryam عليها السلام. I weave Prophetic Medicine into every plan I create because when the Quran and science speak the same truth, that is where real healing begins.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-white/50">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-1 bg-Mg rounded-full"></span>
                My Focus
              </h2>
              <p className="text-lg text-Dg leading-relaxed">
                My focus is to address your unique health concerns — whether it is PCOS, pregnancy nutrition, fatty liver, hormonal imbalance, weight management, high cholesterol, anemia, or hypertension. I'll honor your food culture and ensure you feel supported at every step of your wellness journey.
              </p>
            </div>
          </div>

          {/* Specializations & Closing */}
          <div className="bg-gradient-to-r from-Mg to-Lg rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
             <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-8 italic">"Together, with knowledge, nourishment, and tawakkul, we will create a path that fits your life and helps you truly thrive."</h2>
                  <p className="text-white/90 text-lg">
                    Whether you are here to book a consultation, explore my programs, or simply gain insights into practical health tips, I am thrilled to have you here.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <h3 className="text-xl font-bold mb-6 border-b border-white/30 pb-2">Specializations</h3>
                  <ul className="grid grid-cols-1 gap-3">
                    {[
                      "Pregnancy & Maternal Nutrition",
                      "Infant & Child Nutrition",
                      "PCOS Management",
                      "Fatty Liver & Hypertension",
                      "Anemia & Iron Deficiency",
                      "Tib-e-Nabwi Nutrition",
                      "Weight Management"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default memo(About);