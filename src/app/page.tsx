"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Components
import Navbar from "@/components/universal/Navbar";
import Hero from "@/components/ui/Hero";
import About from "@/components/ui/About";
import Project from "@/components/ui/Project";
import Skill from "@/components/ui/Skill";
import Blog from "@/components/ui/Blog";
import Reviews from "@/components/ui/Reviews";
import Contact from "@/components/universal/Contact";
import Footer from "@/components/universal/Footer";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Initial page load animation
    gsap.fromTo(
      "body",
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: "power2.out" }
    );

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="relative overflow-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Divider */}
      <div
        className="w-full h-px"
        style={{ backgroundColor: "var(--border-color)" }}
      />

      {/* About Section */}
      <About />
      
      {/* Projects Section */}
      <Project />

      {/* Skills Section */}
      <Skill />

      {/* Divider */}
      <div
        className="w-full h-px"
        style={{ backgroundColor: "var(--border-color)" }}
      />

      {/* Blog Section */}
      <Blog />

      {/* Reviews Section */}
      <Reviews />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Global decorative elements */}
      <div
        className="fixed top-0 left-0 w-full h-full pointer-events-none -z-20"
        style={{
          background:
            "radial-gradient(circle at 20% 80%, rgba(118, 171, 174, 0.03) 0%, transparent 50%)",
        }}
      />
      <div
        className="fixed top-0 left-0 w-full h-full pointer-events-none -z-20"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(118, 171, 174, 0.03) 0%, transparent 50%)",
        }}
      />
    </main>
  );
}
