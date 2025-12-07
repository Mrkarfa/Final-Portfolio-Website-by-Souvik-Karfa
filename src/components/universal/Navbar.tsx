"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuBgRef = useRef<HTMLDivElement>(null);
  const navLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const socialLinksRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Work", href: "#projects" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "GitHub", href: "https://github.com" },
    { name: "Twitter", href: "https://twitter.com" },
  ];

  // Initial navbar animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power3.out" }
      );
      gsap.fromTo(
        menuButtonRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu animation timeline - Nike style diagonal wipe
  useEffect(() => {
    const menuContainer = menuContainerRef.current;
    const menuBg = menuBgRef.current;

    if (!menuContainer || !menuBg) return;

    menuTl.current = gsap.timeline({ paused: true });

    menuTl.current
      // Background diagonal wipe in
      .set(menuContainer, { visibility: "visible" })
      .fromTo(
        menuBg,
        { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 0.6,
          ease: "power3.inOut",
        }
      )
      // Nav links stagger in with slide up
      .fromTo(
        navLinksRef.current.filter(Boolean),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.2"
      )
      // Social links fade in
      .fromTo(
        socialLinksRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.3"
      );

    return () => {
      menuTl.current?.kill();
    };
  }, []);

  // Play/reverse menu animation
  useEffect(() => {
    if (menuTl.current) {
      if (isMenuOpen) {
        document.body.style.overflow = "hidden";
        menuTl.current.play();
      } else {
        document.body.style.overflow = "";
        menuTl.current.reverse();
      }
    }
  }, [isMenuOpen]);

  // Link hover animations
  const handleLinkHover = (index: number) => {
    setHoveredLink(index);
    const link = navLinksRef.current[index];
    if (link) {
      gsap.to(link, { x: 30, duration: 0.3, ease: "power2.out" });
      gsap.to(link.querySelector(".link-line"), {
        width: "100%",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleLinkLeave = (index: number) => {
    setHoveredLink(null);
    const link = navLinksRef.current[index];
    if (link) {
      gsap.to(link, { x: 0, duration: 0.3, ease: "power2.out" });
      gsap.to(link.querySelector(".link-line"), {
        width: "0%",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  // Magnetic effect for menu button
  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = menuButtonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  const handleButtonMouseLeave = () => {
    gsap.to(menuButtonRef.current, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const handleNavLinkClick = () => setIsMenuOpen(false);

  return (
    <>
      {/* Fixed Navbar Header */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "py-4" : "py-6 md:py-8"
        }`}
        style={{
          background: isScrolled ? "rgba(34, 40, 49, 0.95)" : "transparent",
          backdropFilter: isScrolled ? "blur(10px)" : "none",
        }}
      >
        <div className="container mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              ref={logoRef}
              href="#"
              className="text-[2rem] tracking-normal font-bold opacity-0"
              style={{ color: "#EEEEEE" }}
            >
              SOUVIK K.
            </a>

            {/* Menu Button */}
            <button
              ref={menuButtonRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              onMouseMove={handleButtonMouseMove}
              onMouseLeave={handleButtonMouseLeave}
              className="text-sm md:text-base tracking-[0.2em] font-normal transition-colors duration-300 hover:text-[#76ABAE] opacity-0"
              style={{ color: "#EEEEEE" }}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen Menu */}
      <div
        ref={menuContainerRef}
        className="fixed inset-0 z-40"
        style={{ visibility: "hidden" }}
      >
        {/* Background */}
        <div
          ref={menuBgRef}
          className="absolute inset-0"
          style={{ backgroundColor: "#222831" }}
        />

        {/* Menu Content */}
        <div className="relative h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 xl:px-32 pt-20 md:pt-24">
          {/* Navigation Links - Centered */}
          <nav className="flex flex-col items-start space-y-4 md:space-y-6 lg:space-y-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                ref={(el) => {
                  navLinksRef.current[index] = el;
                }}
                href={link.href}
                onClick={handleNavLinkClick}
                onMouseEnter={() => handleLinkHover(index)}
                onMouseLeave={() => handleLinkLeave(index)}
                className="relative group cursor-pointer opacity-0"
              >
                {/* Link Text */}
                <span
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tight transition-colors duration-300"
                  style={{
                    color: hoveredLink === index ? "#76ABAE" : "#EEEEEE",
                  }}
                >
                  {link.name}
                </span>

                {/* Underline animation */}
                <span
                  className="link-line absolute bottom-2 left-0 h-1 md:h-1.5"
                  style={{
                    width: "0%",
                    backgroundColor: "#76ABAE",
                  }}
                />
              </a>
            ))}
          </nav>

          {/* Social Links - Bottom */}
          <div
            ref={socialLinksRef}
            className="absolute bottom-8 md:bottom-12 left-8 md:left-16 lg:left-24 xl:left-32 right-8 flex items-center justify-between opacity-0"
          >
            <div className="flex items-center gap-6 md:gap-10">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs md:text-sm tracking-[0.15em] font-normal transition-colors duration-300 hover:text-[#76ABAE]"
                  style={{ color: "rgba(238, 238, 238, 0.6)" }}
                >
                  {social.name}
                </a>
              ))}
            </div>

            {/* Decorative line */}
            <div
              className="hidden md:block flex-1 h-px mx-8"
              style={{ backgroundColor: "rgba(238, 238, 238, 0.2)" }}
            />

            {/* Year */}
            <span
              className="hidden md:block text-xs tracking-[0.15em]"
              style={{ color: "rgba(238, 238, 238, 0.4)" }}
            >
              © 2025
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
