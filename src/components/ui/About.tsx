"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current?.children || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Image parallax
      gsap.fromTo(
        imageRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <h2
              ref={titleRef}
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-8 leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              About Me
              <span
                className="block text-lg md:text-xl font-light mt-2"
                style={{ color: "var(--accent)" }}
              >
                Full Stack Developer
              </span>
            </h2>

            <div ref={contentRef} className="space-y-6">
              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                I&apos;m a creative developer passionate about building
                beautiful digital experiences. With a strong foundation in both
                frontend and backend technologies, I specialize in creating
                seamless, user-centric applications that make a lasting impact.
              </p>

              <p
                className="text-base md:text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                My approach combines technical expertise with creative
                problem-solving, ensuring every project I undertake is not just
                functional, but also visually stunning and intuitive to use.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8">
                <div className="text-center md:text-left">
                  <h4
                    className="text-3xl md:text-4xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    3+
                  </h4>
                  <p
                    className="text-sm font-light mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Years Experience
                  </p>
                </div>
                <div className="text-center md:text-left">
                  <h4
                    className="text-3xl md:text-4xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    50+
                  </h4>
                  <p
                    className="text-sm font-light mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Projects Completed
                  </p>
                </div>
                <div className="text-center md:text-left col-span-2 md:col-span-1">
                  <h4
                    className="text-3xl md:text-4xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    30+
                  </h4>
                  <p
                    className="text-sm font-light mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Happy Clients
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div ref={imageRef} className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative">
              <div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden"
                style={{
                  border: "2px solid var(--border-color)",
                }}
              >
                <Image
                  src="/coffee.jpg"
                  alt="About Souvik Karfa"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222831] via-transparent to-transparent opacity-60" />
              </div>

              {/* Decorative accent */}
              <div
                className="absolute -bottom-4 -right-4 w-3/4 h-3/4 rounded-2xl -z-10"
                style={{
                  border: "2px solid var(--accent)",
                  opacity: 0.3,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full blur-3xl -z-10 opacity-10"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default About;
