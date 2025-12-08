"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(ScrollTrigger, Draggable);

// Skills data with positioning for organic scattered layout
interface SkillItem {
  name: string;
  // Position percentages for absolute positioning
  top: number;
  left: number;
  // Size multiplier (1 = normal, 0.9 = smaller, 1.1 = larger)
  size: number;
}

const skillsData: SkillItem[] = [
  // Row 1 - Top area
  { name: "REACT", top: 12, left: 2, size: 1.1 },
  { name: "NEXT.JS", top: 4, left: 14, size: 0.95 },
  { name: "TAILWIND\nCSS", top: 12, left: 24, size: 1.05 },
  { name: "POSTGRE\nSQL", top: 5, left: 38, size: 1 },
  { name: "KUBERN\nETES", top: 4, left: 54, size: 1.05 },
  { name: "CI / CD", top: 10, left: 68, size: 1.1 },
  { name: "TERRAF\nORM", top: 5, left: 84, size: 0.95 },
  
  // Row 2 - Middle area
  { name: "TYPE\nSCRIPT", top: 38, left: 4, size: 1.1 },
  { name: "REDUX", top: 35, left: 18, size: 1.05 },
  { name: "GIT", top: 30, left: 33, size: 1 },
  { name: "GITHUB", top: 24, left: 46, size: 0.95 },
  { name: "VS\nCODE", top: 28, left: 58, size: 1.05 },
  { name: "FIGMA", top: 32, left: 72, size: 1.15 },
  { name: "POST\nMAN", top: 28, left: 84, size: 0.95 },
  { name: "CURSOR", top: 34, left: 94, size: 0.9 },
  
  // Row 3 - Bottom area
  { name: "NODE.JS", top: 62, left: 3, size: 0.95 },
  { name: "EXPRESS", top: 58, left: 20, size: 1.1 },
  { name: "MONGO\nDB", top: 54, left: 38, size: 1 },
  { name: "PRISMA", top: 58, left: 55, size: 1.05 },
  { name: "DOCKER", top: 55, left: 72, size: 1.15 },
  { name: "AWS", top: 52, left: 90, size: 1 },
];

const Skill: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const draggablesRef = useRef<Draggable[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -30 },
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

      // Container border drawing animation
      gsap.fromTo(
        containerRef.current,
        { 
          opacity: 0,
          clipPath: "inset(0 100% 0 0)"
        },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Skill badges stagger animation with organic feel
      const badges = badgesRef.current.filter(Boolean);
      gsap.fromTo(
        badges,
        { 
          opacity: 0, 
          scale: 0,
          rotation: () => gsap.utils.random(-15, 15)
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: {
            amount: 1.2,
            from: "random",
            ease: "power2.out",
          },
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
          onComplete: () => {
            // Initialize Draggable after entrance animation completes
            initializeDraggable();
          }
        }
      );

      // Label slide-in animation
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, x: -40, skewX: -5 },
        {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: labelRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Heading reveal animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    // Initialize draggable for all skill badges
    const initializeDraggable = () => {
      const badges = badgesRef.current.filter(Boolean) as HTMLDivElement[];
      
      badges.forEach((badge, index) => {
        const draggable = Draggable.create(badge, {
          type: "x,y",
          bounds: containerRef.current,
          inertia: true,
          edgeResistance: 0.65,
          cursor: "grab",
          activeCursor: "grabbing",
          
          onPress: function() {
            // Scale up and add glow effect on press
            gsap.to(badge, {
              scale: 1.15,
              boxShadow: "0 0 30px rgba(118, 171, 174, 0.5)",
              zIndex: 100,
              duration: 0.2,
              ease: "power2.out",
            });
          },
          
          onDrag: function() {
            // Subtle rotation while dragging
            gsap.to(badge, {
              rotation: this.getDirection("velocity") === "left" ? -5 : 5,
              duration: 0.1,
            });
          },
          
          onRelease: function() {
            // Return to normal on release with elastic effect
            gsap.to(badge, {
              scale: 1,
              rotation: 0,
              boxShadow: "0 0 0px rgba(118, 171, 174, 0)",
              zIndex: 1,
              duration: 0.5,
              ease: "elastic.out(1, 0.4)",
            });
          },
          
          onThrowComplete: function() {
            // Ensure badge is back to normal after throw
            gsap.to(badge, {
              rotation: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          },
        })[0];
        
        draggablesRef.current[index] = draggable;
      });
    };

    // Initialize on mount if animations are already complete
    const timer = setTimeout(() => {
      if (draggablesRef.current.length === 0) {
        initializeDraggable();
      }
    }, 2000);

    return () => {
      ctx.revert();
      clearTimeout(timer);
      // Kill all draggables on cleanup
      draggablesRef.current.forEach(d => d?.kill());
      draggablesRef.current = [];
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
    >
      <div className="skills-container">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="skills-header"
        >
          <span className="skills-header-text">03//</span>
          <span className="skills-header-title">CAPABILITIES</span>
          <span className="skills-header-text">//06</span>
        </div>

        {/* Skills Container with scattered bubbles */}
        <div
          ref={containerRef}
          className="skills-bubbles-container"
        >
          {/* Desktop: Absolute positioned scattered layout */}
          <div className="skills-bubbles-wrapper skills-bubbles-desktop">
            {skillsData.map((skill, index) => (
              <div
                key={skill.name}
                ref={(el) => { badgesRef.current[index] = el; }}
                className="skill-badge"
                style={{
                  top: `${skill.top}%`,
                  left: `${skill.left}%`,
                  width: `calc(100px * ${skill.size})`,
                  height: `calc(100px * ${skill.size})`,
                }}
              >
                <span className="skill-badge-text">
                  {skill.name.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < skill.name.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile/Tablet: Responsive flex layout for smaller screens */}
          <div className="skills-bubbles-wrapper skills-bubbles-mobile">
            {skillsData.map((skill, index) => (
              <div
                key={`mobile-${skill.name}`}
                ref={(el) => { 
                  // Only set ref if not already set by desktop version
                  if (!badgesRef.current[index]) {
                    badgesRef.current[index] = el;
                  }
                }}
                className="skill-badge skill-badge-mobile"
              >
                <span className="skill-badge-text">
                  {skill.name.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < skill.name.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Click & Drag Label */}
        <div
          ref={labelRef}
          className="skills-label"
        >
          Click & Drag
        </div>

        {/* Bottom Heading */}
        <h2
          ref={headingRef}
          className="skills-heading"
        >
          PROJECT TYPES I<br />
          SPECIALIZE IN.
        </h2>
      </div>

      {/* Subtle background glow */}
      <div className="skills-bg-glow" />

      <style jsx>{`
        .skills-section {
          position: relative;
          padding: 3rem 0 5rem;
          background-color: var(--bg-dark);
          overflow: hidden;
        }

        .skills-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        /* Header styles */
        .skills-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .skills-header-text {
          font-size: 0.75rem;
          font-weight: 300;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
        }

        .skills-header-title {
          font-size: 0.75rem;
          font-weight: 300;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }

        /* Skills bubbles container */
        .skills-bubbles-container {
          position: relative;
          border: 1px solid var(--border-color);
          border-radius: 1.5rem;
          margin-bottom: 3rem;
          background: transparent;
          overflow: hidden;
        }

        .skills-bubbles-wrapper {
          position: relative;
          width: 100%;
        }

        /* Desktop scattered layout */
        .skills-bubbles-desktop {
          display: none;
          height: 420px;
        }

        /* Mobile flex layout */
        .skills-bubbles-mobile {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          padding: 1.5rem;
        }

        /* Skill badge base styles */
        .skill-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          border-radius: 50%;
          color: var(--text-primary);
          cursor: grab;
          transition: border-color 0.3s ease;
          background: transparent;
          user-select: none;
          touch-action: none;
        }

        .skill-badge:hover {
          border-color: var(--accent);
        }

        .skill-badge:active {
          cursor: grabbing;
        }

        .skills-bubbles-desktop .skill-badge {
          position: absolute;
          transform: translate(-50%, -50%);
        }

        .skill-badge-mobile {
          width: 70px !important;
          height: 70px !important;
          flex-shrink: 0;
        }

        .skill-badge-text {
          font-size: 0.6rem;
          font-weight: 400;
          text-align: center;
          line-height: 1.3;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.5rem;
          white-space: pre-line;
          pointer-events: none;
        }

        /* Click & Drag label */
        .skills-label {
          display: inline-block;
          padding: 0.625rem 1.25rem;
          margin-bottom: 1.5rem;
          background-color: rgba(118, 171, 174, 0.12);
          border: 1px solid var(--accent);
          border-radius: 4px;
          color: var(--accent);
          font-size: 0.875rem;
          font-weight: 400;
          letter-spacing: 0.02em;
        }

        /* Bottom heading */
        .skills-heading {
          font-size: 2rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-primary);
          text-transform: uppercase;
          letter-spacing: -0.02em;
        }

        /* Background glow effect */
        .skills-bg-glow {
          position: absolute;
          top: 50%;
          right: -10%;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: var(--accent);
          filter: blur(150px);
          opacity: 0.03;
          pointer-events: none;
          z-index: -1;
        }

        /* Tablet breakpoint */
        @media (min-width: 640px) {
          .skills-section {
            padding: 4rem 0 6rem;
          }

          .skills-container {
            padding: 0 2rem;
          }

          .skills-header {
            margin-bottom: 2.5rem;
          }

          .skills-header-text,
          .skills-header-title {
            font-size: 0.8rem;
          }

          .skills-bubbles-container {
            border-radius: 2rem;
            margin-bottom: 4rem;
          }

          .skills-bubbles-mobile {
            gap: 1rem;
            padding: 2rem;
          }

          .skill-badge-mobile {
            width: 80px !important;
            height: 80px !important;
          }

          .skill-badge-text {
            font-size: 0.65rem;
          }

          .skills-heading {
            font-size: 3rem;
          }
        }

        /* Medium tablet breakpoint */
        @media (min-width: 768px) {
          .skills-container {
            padding: 0 3rem;
          }

          .skill-badge-mobile {
            width: 90px !important;
            height: 90px !important;
          }

          .skill-badge-text {
            font-size: 0.7rem;
          }

          .skills-heading {
            font-size: 4rem;
          }
        }

        /* Desktop breakpoint - switch to absolute positioning */
        @media (min-width: 1024px) {
          .skills-section {
            padding: 5rem 0 8rem;
          }

          .skills-container {
            padding: 0 4rem;
          }

          .skills-header {
            margin-bottom: 3rem;
          }

          .skills-header-text,
          .skills-header-title {
            font-size: 0.85rem;
          }

          .skills-bubbles-container {
            border-radius: 2.5rem;
            margin-bottom: 5rem;
          }

          .skills-bubbles-desktop {
            display: block;
          }

          .skills-bubbles-mobile {
            display: none;
          }

          .skill-badge-text {
            font-size: 0.7rem;
          }

          .skills-label {
            padding: 0.75rem 1.5rem;
            font-size: 1rem;
            margin-bottom: 2rem;
          }

          .skills-heading {
            font-size: 5rem;
          }
        }

        /* Large desktop breakpoint */
        @media (min-width: 1280px) {
          .skills-container {
            padding: 0 5rem;
          }

          .skills-bubbles-desktop {
            height: 480px;
          }

          .skill-badge-text {
            font-size: 0.75rem;
          }

          .skills-heading {
            font-size: 6rem;
          }
        }

        /* Extra large desktop */
        @media (min-width: 1536px) {
          .skills-container {
            max-width: 1600px;
            padding: 0 6rem;
          }

          .skills-bubbles-desktop {
            height: 520px;
          }

          .skills-heading {
            font-size: 7rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skill;
