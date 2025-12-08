"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const topCenterRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomCenterRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top section animation - staggered from left to right
      gsap.fromTo(
        [topLeftRef.current, topCenterRef.current, topRightRef.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Large name animation - spectacular reveal
      gsap.fromTo(
        nameRef.current,
        { 
          opacity: 0, 
          y: 80,
          scale: 0.95,
          clipPath: "inset(100% 0 0 0)" 
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: nameRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Bottom section animation - staggered
      gsap.fromTo(
        [bottomLeftRef.current, bottomCenterRef.current, bottomRightRef.current],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: nameRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Copyright animation
      gsap.fromTo(
        copyrightRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: nameRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Hover animations for links
      const links = footerRef.current?.querySelectorAll("a");
      links?.forEach((link) => {
        link.addEventListener("mouseenter", () => {
          gsap.to(link, {
            x: 3,
            duration: 0.3,
            ease: "power2.out",
          });
        });
        link.addEventListener("mouseleave", () => {
          gsap.to(link, {
            x: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-16 md:py-24 lg:py-32"
      style={{
        backgroundColor: "#2C3639",
        color: "#EEEEEE",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Top Section - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {/* Left - Passion Statement */}
          <div ref={topLeftRef}>
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ 
                color: "#A6B0B5",
                fontWeight: 300,
                lineHeight: "1.7"
              }}
            >
              Passion is to develop thing's & give a premium experience. By birth, I am a Bengali so a great foodie at the same time, love to explore the world also, love to consume different culture.
            </p>
          </div>

          {/* Center - Experience */}
          <div ref={topCenterRef} className="flex flex-col items-start md:items-center gap-2">
            <p
              className="text-sm md:text-base font-light"
              style={{ color: "#EEEEEE" }}
            >
              2 Years of Experience
            </p>
            <a
              href="#projects"
              className="text-sm md:text-base underline transition-colors"
              style={{ color: "#EEEEEE" }}
            >
              View work
            </a>
          </div>

          {/* Right - Location */}
          <div ref={topRightRef} className="flex flex-col items-start md:items-end gap-2">
            <p
              className="text-sm md:text-base font-light"
              style={{ color: "#EEEEEE" }}
            >
              Kolkata, West Bengal
            </p>
            <p
              className="text-sm md:text-base font-light"
              style={{ color: "#EEEEEE" }}
            >
              2025
            </p>
          </div>
        </div>

        {/* Large Name */}
        <h2
          ref={nameRef}
          className="text-[15vw] md:text-[12vw] lg:text-[10rem] font-extrabold leading-none tracking-tight text-center mb-16 md:mb-24"
          style={{ 
            color: "#EEEEEE",
            fontFamily: "var(--font-telegraf)",
            letterSpacing: "-0.02em"
          }}
        >
          SOUVIK KARFA
        </h2>

        {/* Bottom Section - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Left - Contact */}
          <div ref={bottomLeftRef}>
            <p
              className="text-sm md:text-base mb-1"
              style={{ color: "#EEEEEE", fontWeight: 300 }}
            >
              contact
            </p>
          </div>

          {/* Center - Email */}
          <div ref={bottomCenterRef} className="flex items-center md:justify-center">
            <a
              href="mailto:souvikkarfa40227@gmail.com"
              className="text-sm md:text-base transition-colors"
              style={{ color: "#EEEEEE", fontWeight: 300 }}
            >
              souvikkarfa40227@gmail.com
            </a>
          </div>

          {/* Right - Privacy Policy */}
          <div ref={bottomRightRef} className="flex items-center md:justify-end">
            <a
              href="#privacy"
              className="text-sm md:text-base transition-colors"
              style={{ color: "#EEEEEE", fontWeight: 300 }}
            >
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-16">
          <p
            ref={copyrightRef}
            className="text-xs md:text-sm"
            style={{ color: "#A6B0B5", fontWeight: 300 }}
          >
            Created with love by Souvik Karfa @2025
          </p>
        </div>
      </div>

      {/* Decorative gradient overlay */}
      <div
        className="absolute bottom-0 left-0 w-full h-64 pointer-events-none -z-10"
        style={{
          background: "radial-gradient(ellipse at center bottom, rgba(118, 171, 174, 0.08) 0%, transparent 60%)",
        }}
      />
    </footer>
  );
};

export default Footer;
