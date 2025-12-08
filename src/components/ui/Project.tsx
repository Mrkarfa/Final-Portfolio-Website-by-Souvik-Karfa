"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  name: string;
  thumbnail: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "VOGUE",
    thumbnail: "/project-section-1.jpg",
  },
  {
    id: 2,
    name: "NIKE",
    thumbnail: "/project-section-2.jpg",
  },
  {
    id: 3,
    name: "APPLE CLONE",
    thumbnail: "/project-section-3.jpg",
  },
  {
    id: 4,
    name: "NISSAN",
    thumbnail: "/project-section-4.jpg",
  },
  {
    id: 5,
    name: "CARTIER",
    thumbnail: "/project-1.jpg",
  },
];

const Project: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<(HTMLDivElement | null)[]>([]);
  const projectNamesRef = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bottomTextRef = useRef<HTMLParagraphElement>(null);
  const projectRowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top bar animation - fade in with stagger
      if (topBarRef.current) {
        const topBarElements = topBarRef.current.querySelectorAll("span");
        gsap.fromTo(
          topBarElements,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Project rows animation - staggered reveal from left
      projectRowsRef.current.forEach((row, index) => {
        if (row) {
          gsap.fromTo(
            row,
            { 
              opacity: 0, 
              x: -80,
              clipPath: "inset(0 100% 0 0)"
            },
            {
              opacity: 1,
              x: 0,
              clipPath: "inset(0 0% 0 0)",
              duration: 1,
              delay: index * 0.12,
              ease: "power4.out",
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // Button - pop in with scale and fade
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { opacity: 0, scale: 0.8, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: buttonRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Bottom text - fade in from bottom with split effect
      if (bottomTextRef.current) {
        gsap.fromTo(
          bottomTextRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomTextRef.current,
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Hover animation for thumbnails
  const handleThumbnailHover = (index: number) => {
    const thumbnail = thumbnailsRef.current[index];
    if (thumbnail) {
      gsap.to(thumbnail, {
        scale: 1.08,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(thumbnail.querySelector("img"), {
        scale: 1.15,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  };

  const handleThumbnailLeave = (index: number) => {
    const thumbnail = thumbnailsRef.current[index];
    if (thumbnail) {
      gsap.to(thumbnail, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(thumbnail.querySelector("img"), {
        scale: 1,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  };

  // Hover animation for project names
  const handleProjectNameHover = (index: number) => {
    const projectName = projectNamesRef.current[index];
    if (projectName) {
      gsap.to(projectName, {
        x: 15,
        color: "#76ABAE",
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const handleProjectNameLeave = (index: number) => {
    const projectName = projectNamesRef.current[index];
    if (projectName) {
      gsap.to(projectName, {
        x: 0,
        color: "#FFFFFF",
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "#2C3541" }}
    >
      {/* Top Navigation Bar */}
      <div
        ref={topBarRef}
        className="w-full px-6 sm:px-10 md:px-16 lg:px-20 py-8 md:py-10"
      >
        <div className="flex justify-between items-center">
          <span 
            className="text-sm md:text-base font-light tracking-wide"
            style={{ color: "#EEEEEE" }}
          >
            02//
          </span>
          <span
            className="text-sm md:text-base font-light tracking-[0.3em]"
            style={{ color: "#EEEEEE" }}
          >
            WORK
          </span>
          <span 
            className="text-sm md:text-base font-light tracking-wide"
            style={{ color: "#EEEEEE" }}
          >
            //06
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-8 md:py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-0">
          
          {/* Left Side - Thumbnails + Project Names */}
          <div className="flex-1">
            <div className="flex flex-col gap-1 md:gap-2">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    projectRowsRef.current[index] = el;
                  }}
                  className="flex items-center gap-4 md:gap-6 lg:gap-8 group cursor-pointer"
                  onMouseEnter={() => {
                    handleThumbnailHover(index);
                    handleProjectNameHover(index);
                  }}
                  onMouseLeave={() => {
                    handleThumbnailLeave(index);
                    handleProjectNameLeave(index);
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    ref={(el) => {
                      thumbnailsRef.current[index] = el;
                    }}
                    className="relative flex-shrink-0 w-16 h-12 sm:w-20 sm:h-14 md:w-24 md:h-16 lg:w-28 lg:h-20 rounded-lg overflow-hidden"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                    }}
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-500"
                    />
                  </div>

                  {/* Project Name */}
                  <div
                    ref={(el) => {
                      projectNamesRef.current[index] = el;
                    }}
                    style={{ color: "#FFFFFF" }}
                  >
                    <h2
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-extrabold leading-[0.9] tracking-tighter"
                      style={{
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {project.name}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - View All Projects Button */}
          <div className="flex justify-center lg:justify-end lg:items-end lg:self-end lg:pb-8 mt-8 lg:mt-0">
            <button
              ref={buttonRef}
              className="relative px-8 py-5 sm:px-10 sm:py-6 text-sm sm:text-base font-medium tracking-wide overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: "#76ABAE",
                color: "#1A1F25",
                borderRadius: "4px",
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                // Magnetic effect
                gsap.to(e.currentTarget, {
                  x: x * 0.25,
                  y: y * 0.25,
                  scale: 1.03,
                  duration: 0.3,
                  ease: "power2.out",
                });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget, {
                  x: 0,
                  y: 0,
                  scale: 1,
                  duration: 0.5,
                  ease: "elastic.out(1, 0.5)",
                });
              }}
            >
              <span className="relative z-10 font-medium text-center block leading-tight">
                VIEW ALL
                <br />
                PROJECTS
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Descriptive Text */}
      <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-12 md:py-16 lg:py-20">
        <p
          ref={bottomTextRef}
          className="text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-5xl mx-auto italic"
          style={{
            color: "#EEEEEE",
            fontWeight: 300,
          }}
        >
          Here are some selected projects that showcase my passion for creating
          memorable web experiences, products, and brands, to life.
        </p>
      </div>

      {/* Subtle background gradient */}
      <div
        className="absolute top-1/4 -left-32 w-64 h-64 md:w-96 md:h-96 rounded-full blur-3xl -z-10 opacity-10"
        style={{ backgroundColor: "#76ABAE" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-64 h-64 md:w-96 md:h-96 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "#76ABAE" }}
      />
    </section>
  );
};

export default Project;
