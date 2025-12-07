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
  rating: number;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechCorp",
    content:
      "Working with Souvik was an absolute pleasure. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable. The final product exceeded our expectations.",
    avatar: "/Gemini_Generated_Image_2epnm82epnm82epn.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CEO",
    company: "StartupXYZ",
    content:
      "Souvik delivered our web application on time and with exceptional quality. His technical expertise and communication skills made the development process smooth and efficient.",
    avatar: "/Gemini_Generated_Image_km3lm9km3lm9km3l.png",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Creative Director",
    company: "DesignStudio",
    content:
      "The animations and interactions Souvik created for our website are stunning. He has a unique ability to blend creativity with technical precision. Highly recommended!",
    avatar: "/coffee.jpg",
    rating: 5,
  },
];

const Reviews: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      const cards = cardsContainerRef.current?.querySelectorAll(".review-card");
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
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

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className="text-lg"
        style={{ color: i < rating ? "var(--accent)" : "var(--border-color)" }}
      >
        ★
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-20 md:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <span
            className="text-sm font-light tracking-widest uppercase mb-4 block"
            style={{ color: "var(--accent)" }}
          >
            Testimonials
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold"
            style={{ color: "var(--text-primary)" }}
          >
            What People Say
          </h2>
        </div>

        {/* Desktop Grid */}
        <div
          ref={cardsContainerRef}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card p-6 lg:p-8 rounded-2xl transition-all hover:scale-105"
              style={{
                backgroundColor: "rgba(238, 238, 238, 0.02)",
                border: "1px solid var(--border-color)",
              }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {renderStars(review.rating)}
              </div>

              {/* Content */}
              <p
                className="text-base font-light leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)" }}
              >
                &ldquo;{review.content}&rdquo;
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-4 pt-4"
                style={{ borderTop: "1px solid var(--border-color)" }}
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4
                    className="text-base font-extrabold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {review.name}
                  </h4>
                  <p
                    className="text-sm font-light"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {review.role}, {review.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="min-w-full px-2">
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      backgroundColor: "rgba(238, 238, 238, 0.02)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {renderStars(review.rating)}
                    </div>

                    {/* Content */}
                    <p
                      className="text-base font-light leading-relaxed mb-6"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      &ldquo;{review.content}&rdquo;
                    </p>

                    {/* Author */}
                    <div
                      className="flex items-center gap-4 pt-4"
                      style={{ borderTop: "1px solid var(--border-color)" }}
                    >
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                        <Image
                          src={review.avatar}
                          alt={review.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4
                          className="text-base font-extrabold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {review.name}
                        </h4>
                        <p
                          className="text-sm font-light"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {review.role}, {review.company}
                        </p>
                      </div>
                    </div>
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
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor:
                    index === activeIndex
                      ? "var(--accent)"
                      : "var(--border-color)",
                  width: index === activeIndex ? "24px" : "8px",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div
        className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl -z-10 opacity-5"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </section>
  );
};

export default Reviews;
