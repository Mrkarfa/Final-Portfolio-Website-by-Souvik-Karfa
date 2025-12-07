"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  name: string;
  category: string;
  year: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "VOGUE",
    category: "Fashion & Lifestyle",
    year: "2024",
    image: "/project-section-1.jpg",
  },
  {
    id: 2,
    name: "NIKE",
    category: "E-commerce",
    year: "2024",
    image: "/project-section-2.jpg",
  },
  {
    id: 3,
    name: "APPLE CLONE",
    category: "Tech & Innovation",
    year: "2023",
    image: "/project-section-3.jpg",
  },
  {
    id: 4,
    name: "NISSAN",
    category: "Automotive",
    year: "2023",
    image: "/project-section-4.jpg",
  },
  {
    id: 5,
    name: "CARTIER",
    category: "Luxury & Jewelry",
    year: "2023",
    image: "/project-1.jpg",
  },
];

const Project: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imagePreviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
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

      // Project items animation
      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          gsap.fromTo(
            ref,
            { opacity: 0, x: -50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ref,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleProjectHover = (index: number) => {
    const projectEl = projectRefs.current[index];

    if (projectEl) {
      gsap.to(projectEl, {
        x: 20,
        duration: 0.4,
        ease: "power2.out",
      });

      gsap.to(projectEl.querySelector(".project-arrow"), {
        x: 10,
        opacity: 1,
        duration: 0.3,
      });
    }

    // Show image preview
    if (imagePreviewRef.current) {
      const img = imagePreviewRef.current.querySelector("img");
      if (img) {
        img.src = projects[index].image;
      }
      gsap.to(imagePreviewRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    }
  };

  const handleProjectLeave = (index: number) => {
    const projectEl = projectRefs.current[index];

    if (projectEl) {
      gsap.to(projectEl, {
        x: 0,
        duration: 0.4,
        ease: "power2.out",
      });

      gsap.to(projectEl.querySelector(".project-arrow"), {
        x: 0,
        opacity: 0,
        duration: 0.3,
      });
    }

    // Hide image preview
    if (imagePreviewRef.current) {
      gsap.to(imagePreviewRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 0.3,
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="mb-12 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span
              className="text-sm font-light tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              Selected Work
            </span>
            <div
              className="flex-1 h-px"
              style={{ backgroundColor: "var(--border-color)" }}
            />
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold"
            style={{ color: "var(--text-primary)" }}
          >
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Project List */}
          <div ref={listRef} className="lg:col-span-7">
            {projects.map((project, index) => (
              <div
                key={project.id}
                ref={(el) => {
                  projectRefs.current[index] = el;
                }}
                onMouseEnter={() => handleProjectHover(index)}
                onMouseLeave={() => handleProjectLeave(index)}
                className="group cursor-pointer py-6 md:py-8 border-b transition-all"
                style={{ borderColor: "var(--border-color)" }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 md:gap-8">
                    <span
                      className="text-xs md:text-sm font-light w-8"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      0{project.id}
                    </span>
                    <div>
                      <h3
                        className="text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight group-hover:text-[#76ABAE] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.name}
                      </h3>
                      <p
                        className="text-xs md:text-sm font-light mt-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.category} • {project.year}
                      </p>
                    </div>
                  </div>

                  <div
                    className="project-arrow text-2xl opacity-0 transition-all"
                    style={{ color: "var(--accent)" }}
                  >
                    →
                  </div>
                </div>

                {/* Mobile image preview */}
                <div className="lg:hidden mt-4 overflow-hidden rounded-lg">
                  <div className="relative aspect-video">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* See All Button */}
            <div className="mt-8 md:mt-12">
              <a
                href="#"
                className="btn btn-outline inline-flex items-center gap-2"
              >
                See All Projects
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Desktop Image Preview */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-32">
            <div
              ref={imagePreviewRef}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden opacity-0 scale-90 transition-all"
              style={{
                border: "2px solid var(--border-color)",
                backgroundColor: "rgba(238, 238, 238, 0.02)",
              }}
            >
              <img
                src={projects[0].image}
                alt="Project Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222831] via-transparent to-transparent opacity-60" />
            </div>

            {/* Decorative text */}
            <p
              className="text-center mt-6 text-sm font-light italic"
              style={{ color: "var(--text-secondary)" }}
            >
              Here are some selected projects that showcase
              <br />
              my passion for creating memorable web experiences,
              <br />
              products, and brands to life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
