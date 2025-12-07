"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Portfolio Website Examples that stand out in 2026",
    excerpt:
      "Discover the most inspiring portfolio designs that are setting trends in the industry.",
    date: "Dec 2024",
    category: "Design",
    image: "/inside-project-1.jpg",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Creating Modern Animations with GSAP",
    excerpt:
      "A comprehensive guide to building smooth, performant animations for the web.",
    date: "Nov 2024",
    category: "Development",
    image: "/inside-project-2.jpg",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "The Future of Full Stack Development",
    excerpt:
      "Exploring emerging technologies and trends shaping the future of web development.",
    date: "Nov 2024",
    category: "Tech",
    image: "/inside-project-3.jpg",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    excerpt:
      "Best practices for architecting applications that grow with your business.",
    date: "Oct 2024",
    category: "Architecture",
    image: "/inside-project-4.jpg",
    readTime: "10 min read",
  },
  {
    id: 5,
    title: "UI/UX Design Principles",
    excerpt: "Essential design principles every developer should know.",
    date: "Oct 2024",
    category: "Design",
    image: "/inside-project-5.jpg",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Mastering TypeScript",
    excerpt: "Advanced TypeScript patterns for production-ready applications.",
    date: "Sep 2024",
    category: "Development",
    image: "/inside-project-6.jpg",
    readTime: "12 min read",
  },
];

const Blog: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll(".blog-card");
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, rotateX: 10 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const handleCardHover = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      y: -10,
      scale: 1.02,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(e.currentTarget.querySelector(".card-image"), {
      scale: 1.1,
      duration: 0.6,
    });
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(e.currentTarget.querySelector(".card-image"), {
      scale: 1,
      duration: 0.6,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="blog"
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
              Latest Articles
            </span>
            <div
              className="flex-1 h-px"
              style={{ backgroundColor: "var(--border-color)" }}
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold"
              style={{ color: "var(--text-primary)" }}
            >
              From the Blog
            </h2>
            <a href="#" className="btn btn-outline text-sm">
              View All Posts →
            </a>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {blogPosts.map((post) => (
            <div
              key={post.id}
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardLeave}
              className="blog-card cursor-pointer rounded-2xl overflow-hidden transition-shadow"
              style={{
                backgroundColor: "rgba(238, 238, 238, 0.02)",
                border: "1px solid var(--border-color)",
              }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="card-image w-full h-full transition-transform">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#222831] via-transparent to-transparent opacity-40" />
                {/* Category Tag */}
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-normal"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--bg-dark)",
                  }}
                >
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <div
                  className="flex items-center gap-3 text-xs font-light mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3
                  className="text-lg md:text-xl font-extrabold mb-3 line-clamp-2 transition-colors hover:text-[#76ABAE]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {post.title}
                </h3>

                <p
                  className="text-sm font-light line-clamp-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {post.excerpt}
                </p>

                <div
                  className="mt-4 pt-4"
                  style={{ borderTop: "1px solid var(--border-color)" }}
                >
                  <span
                    className="text-sm font-normal flex items-center gap-2 transition-colors group-hover:text-[#76ABAE]"
                    style={{ color: "var(--accent)" }}
                  >
                    Read More
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div
        className="absolute top-1/3 right-0 w-96 h-96 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default Blog;
