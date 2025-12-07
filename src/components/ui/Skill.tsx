"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  category: string;
  level: number;
}

const skills: Skill[] = [
  { name: "React / Next.js", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Language", level: 90 },
  { name: "Node.js", category: "Backend", level: 88 },
  { name: "Python", category: "Language", level: 85 },
  { name: "MongoDB", category: "Database", level: 82 },
  { name: "PostgreSQL", category: "Database", level: 80 },
  { name: "AWS / Cloud", category: "DevOps", level: 78 },
  { name: "Docker", category: "DevOps", level: 75 },
];

const specializations = [
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "API Development",
  "Cloud Architecture",
  "Performance Optimization",
];

const Skill: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Skills bars animation
      const skillBars = skillsRef.current?.querySelectorAll(".skill-bar");
      skillBars?.forEach((bar, index) => {
        const progress = bar.querySelector(".skill-progress");
        const skillItem = bar.closest(".skill-item");

        gsap.fromTo(
          skillItem,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          progress,
          { width: 0 },
          {
            width: (progress as HTMLElement).dataset.level + "%",
            duration: 1.2,
            delay: 0.3 + index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Tags animation
      const tags = tagsRef.current?.querySelectorAll(".spec-tag");
      gsap.fromTo(
        tags || [],
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: tagsRef.current,
            start: "top 85%",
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
      id="skills"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div ref={titleRef} className="mb-12 md:mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            PROJECT TYPES I<br />
            <span style={{ color: "var(--accent)" }}>SPECIALIZE IN.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Skills List */}
          <div ref={skillsRef} className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <span
                      className="text-base md:text-lg font-normal"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {skill.name}
                    </span>
                    <span
                      className="ml-2 text-xs font-light"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      ({skill.category})
                    </span>
                  </div>
                  <span
                    className="text-sm font-light"
                    style={{ color: "var(--accent)" }}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div
                  className="skill-bar h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: "var(--border-color)" }}
                >
                  <div
                    className="skill-progress h-full rounded-full"
                    data-level={skill.level}
                    style={{
                      backgroundColor: "var(--accent)",
                      width: 0,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Specializations */}
          <div>
            <h3
              className="text-xl md:text-2xl font-extrabold mb-8"
              style={{ color: "var(--text-primary)" }}
            >
              Areas of Expertise
            </h3>

            <div ref={tagsRef} className="flex flex-wrap gap-3 md:gap-4">
              {specializations.map((spec, index) => (
                <span
                  key={index}
                  className="spec-tag px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-normal cursor-pointer transition-all hover:scale-105"
                  style={{
                    backgroundColor: "rgba(118, 171, 174, 0.1)",
                    border: "1px solid var(--accent)",
                    color: "var(--accent)",
                  }}
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div
              className="mt-12 p-6 md:p-8 rounded-2xl"
              style={{
                backgroundColor: "rgba(238, 238, 238, 0.02)",
                border: "1px solid var(--border-color)",
              }}
            >
              <p
                className="text-base md:text-lg font-light leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                With expertise spanning multiple technologies and frameworks, I
                deliver comprehensive solutions that are scalable, performant,
                and user-friendly. My focus is on creating products that not
                only meet but exceed expectations.
              </p>

              <div className="grid grid-cols-2 gap-8 mt-8">
                <div>
                  <h4
                    className="text-2xl md:text-3xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    10+
                  </h4>
                  <p
                    className="text-sm font-light mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Technologies Mastered
                  </p>
                </div>
                <div>
                  <h4
                    className="text-2xl md:text-3xl font-extrabold"
                    style={{ color: "var(--accent)" }}
                  >
                    100%
                  </h4>
                  <p
                    className="text-sm font-light mt-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Client Satisfaction
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default Skill;
