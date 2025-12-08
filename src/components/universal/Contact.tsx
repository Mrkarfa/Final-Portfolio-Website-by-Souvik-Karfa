"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const sectionNumberRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contactInfoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section number animation
      if (sectionNumberRef.current) {
        gsap.fromTo(
          sectionNumberRef.current.children,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Contact info animation
      if (contactInfoRef.current) {
        const infoItems = contactInfoRef.current.querySelectorAll(".contact-info-item");
        gsap.fromTo(
          infoItems,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contactInfoRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Form fields animation
      if (formRef.current) {
        const formFields = formRef.current.querySelectorAll(".form-field");
        gsap.fromTo(
          formFields,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: formRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Button animation
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: buttonRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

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
    console.log("Form submitted:", formData);
  };

  const handleInputFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    gsap.to(e.target, {
      borderBottomColor: "#76ABAE",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    gsap.to(e.target, {
      borderBottomColor: "rgba(255, 255, 255, 0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonHover = () => {
    gsap.to(buttonRef.current, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonLeave = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen py-16 px-6 md:px-12 lg:px-16"
      style={{
        backgroundColor: "#1a2332",
      }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          ref={sectionNumberRef}
          className="flex items-center justify-between mb-12 md:mb-16"
        >
          <span
            className="text-sm tracking-wider"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            06//
          </span>
          <span
            className="text-sm tracking-widest"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            CONTACT
          </span>
          <span
            className="text-sm tracking-wider"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            //06
          </span>
        </div>

        {/* Main Heading */}
        <h2
          ref={headingRef}
          className="text-6xl md:text-8xl lg:text-9xl font-bold text-center mb-20 md:mb-28"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <span style={{ color: "#76ABAE" }}>C</span>
          <span style={{ color: "#FFFFFF" }}>ontact me</span>
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Contact Information */}
          <div ref={contactInfoRef} className="space-y-4">
            <div className="contact-info-item">
              <p
                className="text-sm md:text-base"
                style={{ color: "rgba(255, 255, 255, 0.85)" }}
              >
                souvikkarfa40227@gmail.com
              </p>
            </div>
            <div className="contact-info-item">
              <p
                className="text-sm md:text-base"
                style={{ color: "rgba(255, 255, 255, 0.85)" }}
              >
                Ph No. - 7872132879
              </p>
            </div>
            <div className="contact-info-item mt-6">
              <p
                className="text-sm md:text-base"
                style={{ color: "rgba(255, 255, 255, 0.85)" }}
              >
                Kala Bagan, Kolkata
              </p>
              <p
                className="text-sm md:text-base"
                style={{ color: "rgba(255, 255, 255, 0.85)" }}
              >
                7000001
              </p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
            {/* Name Label */}
            <div className="form-field">
              <label
                className="block text-sm mb-4 font-medium"
                style={{ color: "#76ABAE" }}
              >
                Name (required)
              </label>
              
              {/* Name Fields Row */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    required
                    className="w-full bg-transparent pb-2 text-sm outline-none transition-all placeholder-opacity-60"
                    style={{
                      color: "#FFFFFF",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    className="w-full bg-transparent pb-2 text-sm outline-none transition-all placeholder-opacity-60"
                    style={{
                      color: "#FFFFFF",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Email Field */}
            <div className="form-field">
              <label
                htmlFor="email"
                className="block text-sm mb-4"
                style={{ color: "rgba(255, 255, 255, 0.6)" }}
              >
                Email (required)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                required
                className="w-full bg-transparent pb-2 text-sm outline-none transition-all"
                style={{
                  color: "#FFFFFF",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
                }}
              />
            </div>

            {/* Message Field */}
            <div className="form-field">
              <label
                htmlFor="message"
                className="block text-sm mb-4"
                style={{ color: "rgba(255, 255, 255, 0.6)" }}
              >
                Message (required)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                required
                rows={1}
                className="w-full bg-transparent pb-2 text-sm outline-none resize-none transition-all"
                style={{
                  color: "#FFFFFF",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
                }}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                ref={buttonRef}
                type="submit"
                onMouseEnter={handleButtonHover}
                onMouseLeave={handleButtonLeave}
                className="px-16 py-3 text-sm font-medium tracking-widest transition-all"
                style={{
                  backgroundColor: "#76ABAE",
                  color: "#1a2332",
                }}
              >
                SUBMIT
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Global Styles for Placeholder */}
      <style>{`
        input::placeholder,
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.875rem;
        }
      `}</style>
    </section>
  );
};

export default Contact;
