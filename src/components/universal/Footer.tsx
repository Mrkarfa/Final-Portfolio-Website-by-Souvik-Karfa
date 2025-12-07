"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Name animation
      gsap.fromTo(
        nameRef.current,
        { opacity: 0, y: 100, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Links animation
      gsap.fromTo(
        linksRef.current?.children || [],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: linksRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Bottom row animation
      gsap.fromTo(
        bottomRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "GitHub", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "Dribbble", href: "#" },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative py-16 md:py-24"
      style={{
        backgroundColor: "var(--bg-dark)",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Large Name */}
        <h2
          ref={nameRef}
          className="text-[14vw] md:text-[10vw] lg:text-[8vw] font-extrabold leading-none tracking-tighter text-center mb-12 md:mb-16"
          style={{ color: "var(--text-primary)" }}
        >
          SOUVIK KARFA
        </h2>

        {/* Links Section */}
        <div
          ref={linksRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 md:mb-16"
        >
          {/* Quick Links */}
          <div>
            <h4
              className="text-sm font-extrabold mb-4 uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-light transition-colors hover:text-[#76ABAE]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4
              className="text-sm font-extrabold mb-4 uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Social
            </h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-light transition-colors hover:text-[#76ABAE]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm font-extrabold mb-4 uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@souvikkarfa.com"
                  className="text-sm font-light transition-colors hover:text-[#76ABAE]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  hello@souvikkarfa.com
                </a>
              </li>
              <li>
                <span
                  className="text-sm font-light"
                  style={{ color: "var(--text-secondary)" }}
                >
                  India
                </span>
              </li>
            </ul>
          </div>

          {/* Status */}
          <div>
            <h4
              className="text-sm font-extrabold mb-4 uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Status
            </h4>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "#22c55e" }}
              />
              <span
                className="text-sm font-light"
                style={{ color: "var(--text-secondary)" }}
              >
                Available for work
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          ref={bottomRef}
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          <p
            className="text-sm font-light text-center md:text-left"
            style={{ color: "var(--text-secondary)" }}
          >
            © {new Date().getFullYear()} Souvik Karfa. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm font-light transition-colors hover:text-[#76ABAE]"
              style={{ color: "var(--text-secondary)" }}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm font-light transition-colors hover:text-[#76ABAE]"
              style={{ color: "var(--text-secondary)" }}
            >
              Terms of Service
            </a>
          </div>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-normal transition-all hover:gap-3"
            style={{ color: "var(--accent)" }}
          >
            Back to top
            <span>↑</span>
          </a>
        </div>
      </div>

      {/* Decorative gradient */}
      <div
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-32 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(118, 171, 174, 0.1) 0%, transparent 70%)",
        }}
      />
    </footer>
  );
};

export default Footer;
