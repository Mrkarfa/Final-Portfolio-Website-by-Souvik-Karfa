"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

interface BlogCard {
  id: number;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  date: string;
  image: string;
  cardType: "blue" | "olive" | "brown";
  gridArea: string;
}

const featuredPost = {
  title: "10 Portfolio Website Examples that stand out in 2025",
  description:
    "Portfolio websites are a way of displaying your skills to the world. Amazing design and perfect execution can help you stand out from the crowd. Here are 10 examples of portfolio websites that stand out in 2024.",
  image: "/inside-project-1.jpg",
  tag: ["Half the Size", "Twice as Quiet", "Full Room", "Circulation"],
};

const blogCards: BlogCard[] = [
  {
    id: 1,
    titleLine1: "Amazing",
    titleLine2: "Tracing Beam",
    titleLine3: "Effect with\nTailwind CSS",
    date: "2nd Nov, 2025",
    image: "/inside-project-1.jpg",
    cardType: "blue",
    gridArea: "card1",
  },
  {
    id: 2,
    titleLine1: "Amazing",
    titleLine2: "Grid Layouts",
    titleLine3: "Effect with\nTailwind CSS",
    date: "2nd Dec, 2025",
    image: "/project-section-3.jpg",
    cardType: "olive",
    gridArea: "card2",
  },
  {
    id: 3,
    titleLine1: "Understanding",
    titleLine2: "Website",
    titleLine3: "Development",
    date: "2nd Oct, 2025",
    image: "/inside-project-1.jpg",
    cardType: "brown",
    gridArea: "card3",
  },
  {
    id: 4,
    titleLine1: "Amazing",
    titleLine2: "Tracing Beam",
    titleLine3: "Effect with\nTailwind CSS",
    date: "2nd Nov, 2025",
    image: "/inside-project-1.jpg",
    cardType: "blue",
    gridArea: "card4",
  },
  {
    id: 5,
    titleLine1: "Amazing",
    titleLine2: "Grid Layouts",
    titleLine3: "Effect with\nTailwind CSS",
    date: "2nd Dec, 2025",
    image: "/project-section-3.jpg",
    cardType: "olive",
    gridArea: "card5",
  },
  {
    id: 6,
    titleLine1: "Understanding",
    titleLine2: "Website",
    titleLine3: "Development",
    date: "2nd Oct, 2025",
    image: "/inside-project-1.jpg",
    cardType: "brown",
    gridArea: "card6",
  },
];

const cardStyles = {
  blue: {
    highlightColor: "#5FA8A3",
    tagBg: "linear-gradient(135deg, #1a3a5c 0%, #0d2438 100%)",
    tagText: "Meet the Future",
    imageBg: "linear-gradient(145deg, #1a4a6e 0%, #0a2540 50%, #061a2e 100%)",
  },
  olive: {
    highlightColor: "#8BA888",
    tagBg: "linear-gradient(135deg, #4a5f4a 0%, #2d3d2d 100%)",
    tagText: "Cool. Calm.\nConnected.",
    imageBg: "linear-gradient(145deg, #4a5f4a 0%, #3d4f3d 50%, #2d3d2d 100%)",
  },
  brown: {
    highlightColor: "#C9A067",
    tagBg: "linear-gradient(135deg, #C4956A 0%, #a07850 100%)",
    tagText: "W5",
    imageBg: "linear-gradient(145deg, #C4956A 0%, #b08560 50%, #9a7550 100%)",
    smallText: ["Half the Size", "Twice as Quiet", "Full Room", "Circulation"],
  },
};

const Blog: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Featured card animation
      gsap.fromTo(
        featuredRef.current,
        { opacity: 0, scale: 0.9, y: 80 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Featured image floating
      const featuredImage = featuredRef.current?.querySelector(".featured-float");
      if (featuredImage) {
        gsap.to(featuredImage, {
          y: -15,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      // Grid cards staggered 3D reveal
      cardRefs.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 100,
              rotateY: 8,
              rotateX: 5,
              scale: 0.9,
            },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              duration: 1,
              delay: index * 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // Background parallax
      const bgGlows = sectionRef.current?.querySelectorAll(".bg-glow");
      bgGlows?.forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? 120 : -120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardHover = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      y: -10,
      scale: 1.02,
      boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.5)",
      duration: 0.4,
      ease: "power3.out",
    });
    const img = card.querySelector(".card-img");
    if (img) {
      gsap.to(img, { scale: 1.1, duration: 0.5, ease: "power2.out" });
    }
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      y: 0,
      scale: 1,
      boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
      duration: 0.4,
      ease: "power3.out",
    });
    const img = card.querySelector(".card-img");
    if (img) {
      gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
    }
  };

  const handleButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.06,
      y: -2,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const renderCard = (card: BlogCard, index: number) => {
    const style = cardStyles[card.cardType];
    const isBrown = card.cardType === "brown";

    return (
      <div
        key={card.id}
        ref={(el) => { cardRefs.current[index] = el; }}
        className="bento-card relative rounded-2xl overflow-hidden cursor-pointer group"
        onMouseEnter={handleCardHover}
        onMouseLeave={handleCardLeave}
        style={{
          gridArea: card.gridArea,
          backgroundColor: "#E8E8E8",
          boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
        }}
      >
        <div className="h-full flex flex-col p-5 sm:p-6">
          {/* Content Layout */}
          <div className="flex gap-3 sm:gap-4 flex-1 min-h-0">
            {/* Title Section */}
            <div className="w-[40%] flex-shrink-0">
              <h3 className="text-base sm:text-lg md:text-xl font-bold leading-tight tracking-tight">
                <span className="block text-black">{card.titleLine1}</span>
                <span className="block" style={{ color: style.highlightColor }}>
                  {card.titleLine2}
                </span>
                <span className="block text-black whitespace-pre-line">
                  {card.titleLine3}
                </span>
              </h3>
            </div>

            {/* Image Section */}
            <div className="flex-1 relative rounded-xl overflow-hidden min-h-[160px] sm:min-h-[200px]">
              <div
                className="card-img absolute inset-0 transition-transform duration-500"
                style={{ background: style.imageBg }}
              >
                {!isBrown && (
                  <>
                    <Image
                      src={card.image}
                      alt={card.titleLine2}
                      fill
                      className="object-cover"
                    />
                    <div 
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(180deg, transparent 30%, ${card.cardType === 'blue' ? 'rgba(26,58,92,0.9)' : 'rgba(74,95,74,0.9)'} 100%)`,
                      }}
                    />
                  </>
                )}

                {/* Tag */}
                {isBrown ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl sm:text-6xl md:text-7xl font-black text-white drop-shadow-lg">
                      {style.tagText}
                    </span>
                    <div className="relative w-[60%] h-14 sm:h-16 mt-2">
                      <Image
                        src={card.image}
                        alt={card.titleLine2}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 text-right">
                      {style.smallText?.map((t, i) => (
                        <div key={i} className="text-white/80 text-[7px] sm:text-[8px] leading-relaxed">
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 px-3 py-2 rounded-lg backdrop-blur-sm"
                    style={{ background: style.tagBg }}
                  >
                    <p className="text-white text-[10px] sm:text-xs font-semibold text-center whitespace-pre-line">
                      {style.tagText}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 mt-4 border-t border-black/10">
            <span className="text-[10px] sm:text-xs text-black/50 font-medium">
              {card.date}
            </span>
            <button
              className="px-4 py-1.5 sm:px-5 sm:py-2 bg-black text-white text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest hover:bg-black/80 transition-colors"
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonLeave}
            >
              READ MORE
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="relative py-20 md:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: "#2C3539" }}
    >
      {/* Background Glows */}
      <div 
        className="bg-glow absolute top-20 -left-32 w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.08]"
        style={{ backgroundColor: "#5FA8A3" }}
      />
      <div 
        className="bg-glow absolute bottom-20 -right-32 w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.06]"
        style={{ backgroundColor: "#C4956A" }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-[1400px] relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex items-center justify-between mb-12 md:mb-16"
        >
          <span className="text-xs md:text-sm font-light text-white/50 tracking-widest">
            04//
          </span>
          <h2 className="text-sm md:text-base font-light text-white tracking-[0.35em] uppercase">
            BLOG
          </h2>
          <span className="text-xs md:text-sm font-light text-white/50 tracking-widest">
            //06
          </span>
        </div>

        {/* Featured Card */}
        <div ref={featuredRef} className="mb-10 md:mb-14">
          <div
            className="rounded-2xl overflow-hidden cursor-pointer"
            style={{ boxShadow: "0 20px 50px -15px rgba(0, 0, 0, 0.4)" }}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardLeave}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[42%_58%]">
              {/* Image Side */}
              <div 
                className="relative h-[280px] sm:h-[320px] lg:h-[400px]"
                style={{
                  background: "linear-gradient(145deg, #C4956A 0%, #a07850 40%, #2C3539 100%)",
                }}
              >
                <div className="featured-float absolute inset-0 flex items-center justify-center p-6">
                  <div className="relative w-full max-w-[260px] h-full max-h-[260px]">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      className="object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>
                {/* Tag */}
                <div
                  className="absolute top-5 right-5 lg:bottom-8 lg:right-8 lg:top-auto px-4 py-3 rounded-lg"
                  style={{ backgroundColor: "#C4956A", boxShadow: "0 8px 25px rgba(196, 149, 106, 0.4)" }}
                >
                  {featuredPost.tag.map((line, i) => (
                    <p key={i} className="text-white text-[10px] sm:text-[11px] font-medium">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Content Side */}
              <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center bg-[#2C3539]">
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-white mb-5 leading-tight tracking-tight">
                  {featuredPost.title}
                </h3>
                <p className="text-sm md:text-base text-white/50 mb-7 leading-relaxed max-w-xl">
                  {featuredPost.description}
                </p>
                <button
                  className="self-start px-8 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase border-2 border-[#5FA8A3] text-[#5FA8A3] hover:bg-[#5FA8A3] hover:text-[#1a1a1a] transition-all"
                  onMouseEnter={handleButtonHover}
                  onMouseLeave={handleButtonLeave}
                >
                  READ MORE
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="bento-grid"
          style={{
            display: "grid",
            gap: "20px",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(2, minmax(320px, auto))",
            gridTemplateAreas: `
              "card1 card2 card3"
              "card4 card5 card6"
            `,
          }}
        >
          {blogCards.map((card, index) => renderCard(card, index))}
        </div>

        {/* Mobile/Tablet Responsive Grid Styles */}
        <style jsx>{`
          @media (max-width: 1024px) {
            .bento-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              grid-template-rows: repeat(3, minmax(300px, auto)) !important;
              grid-template-areas: 
                "card1 card2"
                "card3 card4"
                "card5 card6" !important;
            }
          }
          @media (max-width: 640px) {
            .bento-grid {
              grid-template-columns: 1fr !important;
              grid-template-rows: repeat(6, minmax(340px, auto)) !important;
              grid-template-areas: 
                "card1"
                "card2"
                "card3"
                "card4"
                "card5"
                "card6" !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Blog;
