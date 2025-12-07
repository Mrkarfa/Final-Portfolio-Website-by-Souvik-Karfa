"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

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

      // Form animation
      const formElements = formRef.current?.querySelectorAll(".form-group");
      formElements?.forEach((el, index) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Info animation
      gsap.fromTo(
        infoRef.current?.children || [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleInputFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    gsap.to(e.target, {
      borderColor: "#76ABAE",
      duration: 0.3,
    });
  };

  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    gsap.to(e.target, {
      borderColor: "rgba(238, 238, 238, 0.1)",
      duration: 0.3,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 md:py-32"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="container mx-auto px-6 lg:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-12 md:mb-16">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Contact me
          </h2>
          <p
            className="text-base md:text-lg font-light max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Have a project in mind? Let&apos;s work together to bring your ideas
            to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label
                  htmlFor="name"
                  className="block text-sm font-normal mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-transparent transition-all"
                  style={{
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="form-group">
                <label
                  htmlFor="email"
                  className="block text-sm font-normal mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-transparent transition-all"
                  style={{
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div className="form-group">
              <label
                htmlFor="subject"
                className="block text-sm font-normal mb-2"
                style={{ color: "var(--text-secondary)" }}
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Project Inquiry"
                required
                className="w-full px-4 py-3 rounded-lg bg-transparent transition-all"
                style={{
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="form-group">
              <label
                htmlFor="message"
                className="block text-sm font-normal mb-2"
                style={{ color: "var(--text-secondary)" }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                placeholder="Tell me about your project..."
                rows={6}
                required
                className="w-full px-4 py-3 rounded-lg bg-transparent transition-all resize-none"
                style={{
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full md:w-auto px-8 py-4 text-base font-normal"
            >
              Send Message
              <span className="ml-2">→</span>
            </button>
          </form>

          {/* Contact Info */}
          <div ref={infoRef} className="lg:col-span-5 space-y-8">
            <div
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: "rgba(238, 238, 238, 0.02)",
                border: "1px solid var(--border-color)",
              }}
            >
              <h3
                className="text-xl font-extrabold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                Get in Touch
              </h3>
              <p
                className="text-sm font-light leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)" }}
              >
                I&apos;m always excited to discuss new projects, creative ideas,
                or opportunities to be part of your visions.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: "rgba(118, 171, 174, 0.1)" }}
                  >
                    📧
                  </div>
                  <div>
                    <p
                      className="text-xs font-light"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Email
                    </p>
                    <a
                      href="mailto:hello@souvikkarfa.com"
                      className="text-sm font-normal hover:text-[#76ABAE] transition-colors"
                      style={{ color: "var(--text-primary)" }}
                    >
                      hello@souvikkarfa.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: "rgba(118, 171, 174, 0.1)" }}
                  >
                    📍
                  </div>
                  <div>
                    <p
                      className="text-xs font-light"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Location
                    </p>
                    <span
                      className="text-sm font-normal"
                      style={{ color: "var(--text-primary)" }}
                    >
                      India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: "rgba(118, 171, 174, 0.1)" }}
                  >
                    💼
                  </div>
                  <div>
                    <p
                      className="text-xs font-light"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Availability
                    </p>
                    <span
                      className="text-sm font-normal"
                      style={{ color: "var(--accent)" }}
                    >
                      Open for Freelance
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4
                className="text-sm font-normal mb-4"
                style={{ color: "var(--text-secondary)" }}
              >
                Connect with me
              </h4>
              <div className="flex gap-4">
                {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="px-4 py-2 rounded-full text-sm font-normal transition-all hover:scale-105"
                    style={{
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative line */}
      <div
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-px"
        style={{ backgroundColor: "var(--border-color)" }}
      />
    </section>
  );
};

export default Contact;
