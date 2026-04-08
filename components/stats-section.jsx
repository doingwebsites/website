"use client";

import { useEffect, useRef, useState } from "react";

export function StatsSection() {
  const sectionRef = useRef(null);
  const [visibleLines, setVisibleLines] = useState([]); // Removed TypeScript type

  const floatingIcons = [
    { src: "/icons/uk.png", size: 48, top: "8%", left: "5%", delay: 0 },
    { src: "/icons/bulgaria.png", size: 52, top: "18%", left: "82%", delay: 1.2 },
    { src: "/icons/german.png", size: 44, top: "28%", left: "12%", delay: 0.8 },
    { src: "/icons/russia.png", size: 55, top: "35%", left: "75%", delay: 2.3 },
    { src: "/icons/world.png", size: 46, top: "45%", left: "8%", delay: 0.4 },
    { src: "/icons/maximize.png", size: 50, top: "52%", left: "85%", delay: 1.7 },
    { src: "/icons/arrow.png", size: 48, top: "62%", left: "15%", delay: 2.5 },
    { src: "/icons/accept.png", size: 53, top: "68%", left: "78%", delay: 0.6 },
    { src: "/icons/chart.png", size: 45, top: "22%", left: "45%", delay: 1.9 },
    { src: "/icons/screen.png", size: 49, top: "48%", left: "55%", delay: 0.9 },
    { src: "/icons/case.png", size: 49, top: "60%", left: "40%", delay: 0.5 },
  ];

  const stats = [
    { text: "Scalable workflows" },
    { text: "Multi-language ready" },
    { text: "Designed for any industry" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleLines([0, 1, 2]);
          } else {
            setVisibleLines([]);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-transparent py-20 md:py-32 overflow-hidden w-full"
    >
      <div className="w-full max-w-[95%] mx-auto px-6">
        <div className="h-[85vh] md:h-[90vh] flex flex-col justify-center relative border border-white/10 rounded-3xl bg-transparent overflow-hidden">

          {/* Background grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_.1px)] opacity-30 rounded-3xl" />

          {/* FLOATING ICONS */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {floatingIcons.map((icon, i) => (
              <img
                key={i}
                src={icon.src}
                alt=""
                className={`absolute opacity-40 transition-opacity duration-300 floating-icon-${i % 2}`}
                style={{
                  width: icon.size * 1.5,
                  height: icon.size * 1.5,
                  top: icon.top,
                  left: icon.left,
                  animationDelay: `-${icon.delay}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 text-center px-6">
            <p className="text-2xl font-bold text-[#279389] mb-16">
              Engineered for flexibility
            </p>

            <div className="space-y-28 md:space-y-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`stat-line transition-all duration-1000 ease-out ${
                    visibleLines.includes(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-24"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <p className="text-6xl md:text-7xl font-bold tracking-tighter text-black">
                    {stat.text}
                  </p>
                </div>
              ))}
            </div>

            <p className={`mt-20 text-xl md:text-2xl text-zinc-400 font-medium transition-all duration-1000 ${
              visibleLines.includes(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}>
              Find what matters instantly
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          50%      { transform: translate(125px, -100px) rotate(0deg); }
        }

        @keyframes floatReverse {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          50%      { transform: translate(-125px, -90px) rotate(0deg); }
        }

        .floating-icon-0, .floating-icon-2, .floating-icon-4,
        .floating-icon-6, .floating-icon-8, .floating-icon-10 {
          animation: float 12s ease-in-out infinite;
        }

        .floating-icon-1, .floating-icon-3, .floating-icon-5,
        .floating-icon-7, .floating-icon-9, .floating-icon-11 {
          animation: floatReverse 13s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}