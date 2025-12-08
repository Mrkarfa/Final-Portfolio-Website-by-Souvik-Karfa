"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const largeTextRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top bar animation - fade in with stagger from top
      if (topBarRef.current) {
        gsap.fromTo(
          topBarRef.current.children,
          { opacity: 0, y: -30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Left text animation - slide in from left
      if (leftTextRef.current) {
        gsap.fromTo(
          leftTextRef.current.children,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: leftTextRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Profile image card - scale in with subtle rotation
      if (imageCardRef.current) {
        gsap.fromTo(
          imageCardRef.current,
          { opacity: 0, scale: 0.85, rotation: -5 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.2,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: imageCardRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Continuous floating animation
        gsap.to(imageCardRef.current, {
          y: -15,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
          },
        });
      }

      // Button animation - fade in from right
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: buttonRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Infinite marquee animation for large text
      if (marqueeRef.current) {
        const marqueeContent = marqueeRef.current;
        
        // Initial fade in
        gsap.fromTo(
          largeTextRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: largeTextRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Infinite horizontal scroll
        gsap.to(marqueeContent, {
          x: "-50%",
          duration: 20,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      {/* Top Bar */}
      <div
        ref={topBarRef}
        className="absolute top-0 left-0 right-0 z-10 px-4 sm:px-8 md:px-12 lg:px-16 py-6 md:py-8 lg:py-10"
      >
        <div className="flex justify-between items-center text-xs sm:text-sm md:text-base">
          <span style={{ color: "var(--text-primary)" }}>02//</span>
          <div
            className="hidden sm:flex gap-2 md:gap-3 text-xs md:text-sm"
            style={{ color: "var(--text-primary)" }}
          >
            <span>LI</span>
            <span>/</span>
            <span>GI</span>
            <span>/</span>
            <span>IN</span>
            <span>/</span>
            <span>TW</span>
            <span>/</span>
            <span>BE</span>
            <span>/</span>
            <span>DR</span>
          </div>
          <span style={{ color: "var(--text-primary)" }}>//06</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center px-4 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-28 md:pt-32 pb-32 sm:pb-40 md:pb-48">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center px-6 sm:px-10 md:px-16 lg:px-20">
          {/* Left Text */}
          <div
            ref={leftTextRef}
            className="lg:col-span-3 space-y-2 order-2 lg:order-1"
          >
            <p
              className="text-sm sm:text-base md:text-lg font-light leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Currently, I am a Full Stack Developer, & working
            </p>
            <p
              className="text-sm sm:text-base md:text-lg font-light leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              as a Freelancer only.
            </p>
            <p
              className="text-sm sm:text-base md:text-lg font-light leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Currently, I am a Full Stack Developer, & working
            </p>
          </div>

          {/* Center Profile Image */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
            <div
              ref={imageCardRef}
              className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] aspect-3/4"
            >
              <div
                className="w-full h-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden"
                style={{ backgroundColor: "#e8e3d8" }}
              >
                <Image
                  src="/Gemini_Generated_Image_km3lm9km3lm9km3l.png"
                  alt="Souvik Karfa - Full Stack Developer"
                  fill
                  className="object-cover object-center rounded-3xl sm:rounded-[2.5rem]"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Button */}
          <div className="lg:col-span-3 flex justify-center lg:justify-end order-3">
            <button
              ref={buttonRef}
              className="group relative px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg font-normal tracking-wide overflow-hidden transition-all duration-500"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--bg-dark)",
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Magnetic effect - move button toward cursor
                gsap.to(e.currentTarget, {
                  x: x * 0.3,
                  y: y * 0.3,
                  scale: 1.05,
                  duration: 0.4,
                  ease: "power2.out",
                });
              }}
              onMouseLeave={(e) => {
                // Reset position and scale
                gsap.to(e.currentTarget, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  duration: 0.5,
                  ease: "elastic.out(1, 0.5)",
                });
              }}
            >
              <span className="relative z-10">KNOW MORE</span>
            </button>
          </div>
        </div>
      </div>

      {/* Large Typography - Infinite Marquee */}
      <div
        ref={largeTextRef}
        className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none"
        style={{ height: "clamp(120px, 25vw, 400px)" }}
      >
        <div className="relative w-full h-full flex items-end">
          <div
            ref={marqueeRef}
            className="flex whitespace-nowrap"
            style={{ willChange: "transform" }}
          >
            {/* Duplicate the text twice for seamless loop */}
            {[1, 2].map((index) => (
              <div
                key={index}
                className="text-[clamp(80px,16vw,280px)] font-extrabold leading-none tracking-tight flex items-center"
                style={{
                  color: "var(--text-primary)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                <span className="inline-block">SOU</span>
                <span className="inline-block ml-4 sm:ml-6 md:ml-8">VIK</span>
                <span className="inline-block ml-4 sm:ml-6 md:ml-8">KARFA</span>
                <span className="inline-block ml-8 sm:ml-12 md:ml-16">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div
        className="absolute top-1/2 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default About;
