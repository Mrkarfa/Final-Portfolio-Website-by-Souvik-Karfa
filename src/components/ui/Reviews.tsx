"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface Review {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  logo?: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "John Shahawy",
    role: "Founder at Moonbeam",
    company: "and Rogue",
    content:
      "Manu was quick to respond, very professional, and delivered a website within a week. It was a good job. Looking forward to collaborating again",
    avatar: "/Gemini_Generated_Image_2epnm82epnm82epn.png",
  },
  {
    id: 2,
    name: "John Ferry",
    role: "President at TAC",
    company: "CEO at Rogue",
    content:
      "Excellent communication and professionalism from the start and throughout. Happily and calmly accepted and entertained our additional out-of-scope requests as well. Good open-minded approach to suggestions, ideas and feedback and a humble way to deal with differences of understanding. An excellent experience overall, we will certainly re-engage Manu for future requirements, can't wait to do another job together.",
    avatar: "/Gemini_Generated_Image_km3lm9km3lm9km3l.png",
    logo: "/Navigation Bar.png",
  },
  {
    id: 3,
    name: "Asriel Han",
    role: "Founder / CTO at Adverx",
    company: "AI",
    content:
      "The work that Manu did laid the foundation of online education that we provide today. The website he built for us is used by thousands of students every day. He took the",
    avatar: "/coffee.jpg",
  },
  {
    id: 4,
    name: "Henrik Söderlund",
    role: "CTO at Creme Digital",
    company: "",
    content:
      "I've been working with Manu for a couple of months now and I can't express enough how impressed I am with his talent. Manu's JavaScript/React web UI programming skills are through the roof. He's helped us in bring website and made it highly dynamic and visually compelling. What amazes me is how fast he works and how easy it is to coordinate with him. I'm in the process of helping him get started right into an Astro framework project, and we have a streamlined workflow that provides him access to Figma, a GitHub repo, and a Slack channel. He's extremely responsive and communication is",
    avatar: "/Gemini_Generated_Image_2epnm82epnm82epn.png",
  },
  {
    id: 5,
    name: "Ray Thai",
    role: "",
    company: "",
    content:
      "lot of direction changes and rapid iterations this way. Manu took everything in stride, demonstrating excellent communication skills and a willingness to collaborate. He was patient with our feedback and always open to meeting and discussing new ideas, ensuring the final product aligned with our evolving vision. We had originally scoped our project with Manu to be a limited engagement for a website pages. Manu went beyond our expectation, working quickly, comprehensively and across a larger scope than envisioned, so we expanded the engagement. I'd recommend Manu to any company, especially startups, looking for a talented and adaptable website developer.",
    avatar: "/Gemini_Generated_Image_km3lm9km3lm9km3l.png",
  },
];

const Reviews: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const sectionNumberLeftRef = useRef<HTMLDivElement>(null);
  const sectionNumberRightRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section numbers animation
      gsap.fromTo(
        sectionNumberLeftRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        sectionNumberRightRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger animation with masonry effect
      const cards = cardsContainerRef.current?.querySelectorAll(".review-card");
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Hover animation
        const cardElement = card as HTMLElement;
        cardElement.addEventListener("mouseenter", () => {
          gsap.to(card, {
            y: -8,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        cardElement.addEventListener("mouseleave", () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // Auto-slide for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-16">
        {/* Section Header with Numbers */}
        <div ref={headerRef} className="relative mb-12 md:mb-20">
          <div className="flex items-center justify-between md:justify-center gap-4 md:gap-8 lg:gap-12">
            {/* Left Section Number */}
            <div
              ref={sectionNumberLeftRef}
              className="text-sm md:text-base lg:text-lg font-light tracking-wider"
              style={{ color: "var(--text-secondary)" }}
            >
              05//
            </div>

            {/* Title */}
            <h2
              ref={titleRef}
              className="text-2xl md:text-3xl lg:text-4xl font-light tracking-[0.3em] uppercase"
              style={{ color: "var(--text-primary)" }}
            >
              REVIEWS
            </h2>

            {/* Right Section Number */}
            <div
              ref={sectionNumberRightRef}
              className="text-sm md:text-base lg:text-lg font-light tracking-wider"
              style={{ color: "var(--text-secondary)" }}
            >
              //06
            </div>
          </div>
        </div>

        {/* Desktop Masonry Grid */}
        <div
          ref={cardsContainerRef}
          className="hidden md:block"
          style={{
            columnCount: 2,
            columnGap: "1.5rem",
          }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card mb-6 break-inside-avoid"
              style={{
                display: "inline-block",
                width: "100%",
              }}
            >
              <div
                className="p-6 lg:p-8 rounded-lg"
                style={{
                  backgroundColor: "rgba(238, 238, 238, 0.03)",
                  border: "1px solid rgba(238, 238, 238, 0.1)",
                  transition: "all 0.3s ease",
                }}
              >
                {/* Header with Avatar and Logo */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4
                        className="text-sm md:text-base font-semibold leading-tight"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {review.name}
                      </h4>
                      <p
                        className="text-xs md:text-sm font-light leading-tight mt-0.5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {review.role}
                      </p>
                      {review.company && (
                        <p
                          className="text-xs font-light leading-tight"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {review.company}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Company Logo */}
                  {review.logo && (
                    <div className="relative w-16 h-8 shrink-0">
                      <Image
                        src={review.logo}
                        alt="Company logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Review Content */}
                <p
                  className="text-sm md:text-base font-light leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Single Column */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="min-w-full px-2">
                  <div
                    className="p-6 rounded-lg"
                    style={{
                      backgroundColor: "rgba(238, 238, 238, 0.03)",
                      border: "1px solid rgba(238, 238, 238, 0.1)",
                    }}
                  >
                    {/* Header with Avatar and Logo */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                          <Image
                            src={review.avatar}
                            alt={review.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4
                            className="text-sm font-semibold leading-tight"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {review.name}
                          </h4>
                          <p
                            className="text-xs font-light leading-tight mt-0.5"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {review.role}
                          </p>
                          {review.company && (
                            <p
                              className="text-xs font-light leading-tight"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              {review.company}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Company Logo */}
                      {review.logo && (
                        <div className="relative w-16 h-8 shrink-0">
                          <Image
                            src={review.logo}
                            alt="Company logo"
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Review Content */}
                    <p
                      className="text-sm font-light leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      &ldquo;{review.content}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    index === activeIndex
                      ? "var(--accent)"
                      : "rgba(238, 238, 238, 0.2)",
                  width: index === activeIndex ? "24px" : "8px",
                }}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div
        className="absolute top-1/4 left-0 w-96 h-96 rounded-full blur-3xl -z-10 opacity-10"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl -z-10 opacity-10"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default Reviews;
