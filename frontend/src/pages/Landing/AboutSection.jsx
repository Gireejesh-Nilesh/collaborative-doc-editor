import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Users2,
  MessageSquareCode,
  FileEdit,
  ChevronRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const animationSequence = [
      headingRef.current,
      ...cardsRef.current.filter(Boolean),
    ];

    const ctx = gsap.context(() => {
      // Create a timeline that binds directly to the scroll actions
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // Starts when top of section hits 80% viewport height
          end: "bottom 40%", // Finishes animating by the time it reaches here
          scrub: 1, // Smoothly catches up with the scrollbar (1 second delay feedback)
        },
      });

      tl.fromTo(
        animationSequence,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          stagger: 0.1, // Distributes the entrance perfectly across the scroll area
        },
      );
    });

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Real-time Collaboration",
      description:
        "Co-author source documentation and architecture blueprints with your development network simultaneously.",
      icon: <Users2 size={40} color="#1d4ed8" />,
    },
    {
      title: "Live Synchronous Chat",
      description:
        "Discuss execution setups and coordinate design patterns using our ultra-low latency inline chat room stream.",
      icon: <MessageSquareCode size={40} color="#1d4ed8" />,
    },
    {
      title: "Document Workspace",
      description:
        "Organize, save, and manage your markdown document pools cleanly within private developer directories.",
      icon: <FileEdit size={40} color="#1d4ed8" />,
    },
  ];

  return (
    <section ref={containerRef} style={styles.sectionContainer}>
      <div style={styles.contentWrapper}>
        <h2 ref={headingRef} style={styles.sectionTitle}>
          Why Nexora?
        </h2>

        <div style={styles.gridContainer}>
          {features.map((feat, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              style={styles.featureCard}
            >
              <div style={styles.mediaContainer}>
                <div style={styles.iconWrapper}>{feat.icon}</div>
              </div>

              <h3 style={styles.cardHeading}>{feat.title}</h3>
              <p style={styles.cardDescription}>{feat.description}</p>

              <button style={styles.learnMoreBtn}>
                <span>Learn More</span>
                <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  sectionContainer: {
    marginTop: "12rem",
    width: "100%",
    background: "#1d4ed8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
    padding: "5rem 2rem",
  },
  contentWrapper: {
    width: "100%",
    maxWidth: "1200px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: "3rem",
    fontWeight: "800",
    color: "#ffffff",
    margin: "0 0 3.5rem 0",
    textAlign: "center",
    letterSpacing: "-0.5px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  gridContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
    gap: "2rem",
    width: "100%",
    flexWrap: "wrap",
  },
  featureCard: {
    background: "#1e40af",
    borderRadius: "24px",
    padding: "2rem 1.5rem",
    width: "320px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
    boxSizing: "border-box",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  mediaContainer: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.06)",
    borderRadius: "16px",
    height: "140px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "1.5rem",
    border: "1px solid rgba(255, 255, 255, 0.03)",
  },
  iconWrapper: {
    background: "#ffffff",
    width: "64px",
    height: "64px",
    borderRadius: "16px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
  },
  cardHeading: {
    color: "#ffffff",
    fontSize: "1.3rem",
    fontWeight: "700",
    margin: "0 0 0.5rem 0",
    lineHeight: "1.3",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  cardDescription: {
    color: "rgba(255, 255, 255, 0.75)",
    fontSize: "0.9rem",
    lineHeight: "1.5",
    margin: "0 0 1.5rem 0",
    flexGrow: 1,
    fontFamily: "Inter, system-ui, sans-serif",
  },
  learnMoreBtn: {
    width: "100%",
    background: "#ffffff",
    color: "#1d4ed8",
    border: "none",
    padding: "0.75rem 1.2rem",
    borderRadius: "12px",
    fontSize: "0.9rem",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.4rem",
    transition: "transform 0.2s ease",
    fontFamily: "Inter, system-ui, sans-serif",
  },
};

export default AboutSection;
