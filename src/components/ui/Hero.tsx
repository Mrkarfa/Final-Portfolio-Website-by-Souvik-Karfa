"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const asteriskRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const yearBadgeRef = useRef<HTMLSpanElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for entrance animations
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Animate the scroll indicator
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.5,
        }
      );

      // Animate the asterisk with rotation
      tl.fromTo(
        asteriskRef.current,
        { opacity: 0, scale: 0, rotate: -180 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.5"
      );

      // Animate the main title
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 100, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
        },
        "-=0.8"
      );

      // Animate the year badge
      tl.fromTo(
        yearBadgeRef.current,
        { opacity: 0, scale: 0.8, x: 20 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 0.8,
        },
        "-=0.6"
      );

      // Animate the description text
      tl.fromTo(
        descriptionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.4"
      );

      // Continuous asterisk rotation animation
      gsap.to(asteriskRef.current, {
        rotate: 360,
        repeat: -1,
        duration: 10,
        ease: "linear",
      });

      // Parallax effect on scroll
      gsap.to(titleRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#222831" }}
    >
      <div className="container mx-auto px-6 lg:px-16 pt-24 md:pt-32 pb-12 md:pb-20">
        {/* Scroll Indicator - Top Left */}
        <div ref={scrollIndicatorRef} className="mb-8 md:mb-12 opacity-0">
          <span
            className="inline-block px-4 py-2 text-xs md:text-sm tracking-wider rounded-md border"
            style={{
              color: "#76ABAE",
              borderColor: "#76ABAE",
            }}
          >
            01 // SCROLL DOWN
          </span>
        </div>

        {/* Main Content Layout */}
        <div className="relative">
          {/* Title Row with Asterisk and Year Badge */}
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* Left Side - Title with Asterisk */}
            <div className="relative flex-shrink-0">
              {/* Asterisk Icon - positioned above/right of the text */}
              <span
                ref={asteriskRef}
                className="absolute -top-6 md:-top-10 lg:-top-12 left-[60%] md:left-[80%] text-3xl md:text-4xl lg:text-5xl xl:text-6xl opacity-0"
                style={{ color: "#76ABAE" }}
              >
                ✳
              </span>

              {/* Portfolio Title */}
              <h1
                ref={titleRef}
                className="text-[15vw] sm:text-[14vw] md:text-[12vw] lg:text-[10vw] xl:text-[9vw] font-extrabold leading-[0.85] tracking-normal opacity-0"
                style={{ color: "#EEEEEE" }}
              >
                PORTFOLIO
              </h1>
            </div>

            {/* Right Side - Year Badge */}
            <span
              ref={yearBadgeRef}
              className="flex-shrink-0 self-center inline-block px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base lg:text-lg font-semibold rounded-lg opacity-0"
              style={{
                backgroundColor: "#76ABAE",
                color: "#222831",
              }}
            >
              2025
            </span>
          </div>

          {/* Description Text - Below, aligned right */}
          <div className="flex justify-end mt-6 md:mt-8 lg:mt-10">
            <p
              ref={descriptionRef}
              className="text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg text-left opacity-0"
              style={{ color: "rgba(238, 238, 238, 0.7)" }}
            >
              I am a Self Taught Full Stack Developer Based in Kolkata, West
              Bengal. Loved to Create Design & bring the ideas to live, and
              loved to explore Chinese cuisine, watch Anime Movies, Japanese
              Culture. I am a native Japanese Speaker also just on the Road to
              pass the N3 level of JLPT exam.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
