import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const triggerRef = useRef(null);
  const textGroupRef = useRef(null);
  const img1Ref = useRef(null);
  const img2Ref = useRef(null);
  const img3Ref = useRef(null);
  const videoWrapperRef = useRef(null);
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  // New state tracking variable to keep the HUD hidden initially
  const [showMuteControls, setShowMuteControls] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=200s",
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            if (videoRef.current) {
              if (self.progress > 0.45) {
                videoRef.current.play().catch(() => {});
                setShowMuteControls(true); // ✅ Text is gone -> reveal option
              } else {
                videoRef.current.pause();
                setShowMuteControls(false); // ❌ Text is visible -> hide option
              }
            }
          },
        },
      });

      // Phase 1: Images fade away
      tl.to(
        [img1Ref.current, img2Ref.current, img3Ref.current],
        {
          opacity: 0,
          y: -60,
          scale: 0.8,
          duration: 2.8,
        },
        0,
      );

      tl.to(
        videoWrapperRef.current,
        {
          top: "50%",
          left: "50%",
          xPercent: -50,
          yPercent: -50,
          zIndex: 1,
          duration: 2.8,
        },
        0,
      );

      // Phase 2: Text fades out
      tl.to(
        textGroupRef.current,
        {
          opacity: 0,
          scale: 0.95,
          duration: 2.2,
        },
        "+=0.6",
      );

      // Phase 3: Video scales out to max dimensions
      tl.to(
        videoWrapperRef.current,
        {
          width: "85vw",
          height: "75vh",
          borderRadius: "16px",
          zIndex: 20,
          duration: 3.2,
        },
        "+=0.4",
      );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section ref={triggerRef} style={styles.pinContainer}>
      <div ref={textGroupRef} style={styles.textGroupLayer}>
        <div style={styles.pillTag}>Workspace Platform</div>
        <h1 style={styles.mainHeading}>
          Discover Documents,
          <br />
          Code and People
        </h1>
        <p style={styles.subtext}>
          Explore real-time edits, search changes, control execution parameters,
          <br />
          and manage your squad in one collaborative hub.
        </p>
      </div>

      <div
        ref={img1Ref}
        style={{
          ...styles.floatingCard,
          left: "8%",
          top: "40%",
          transform: "rotate(-8deg)",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Workspace 1"
          style={styles.cardMedia}
        />
      </div>

      <div
        ref={img2Ref}
        style={{
          ...styles.floatingCard,
          left: "22%",
          top: "15%",
          transform: "rotate(6deg)",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400&q=80"
          alt="Workspace 2"
          style={styles.cardMedia}
        />
      </div>

      <div
        ref={img3Ref}
        style={{
          ...styles.floatingCard,
          right: "8%",
          top: "35%",
          transform: "rotate(10deg)",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80"
          alt="Workspace 3"
          style={styles.cardMedia}
        />
      </div>

      <div ref={videoWrapperRef} style={styles.initialVideoWrapper}>
        {videoError ? (
          <img
            src="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Workspace preview"
            style={styles.htmlVideo}
          />
        ) : (
          <video
            ref={videoRef}
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            onError={() => setVideoError(true)}
            style={styles.htmlVideo}
          />
        )}

        {/* Conditional rendering layout logic prevents showing control button early */}
        {showMuteControls && (
          <button onClick={toggleMute} style={styles.muteButtonHUD}>
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            <span>{isMuted ? "Unmute" : "Muted"}</span>
          </button>
        )}
      </div>
    </section>
  );
};

const styles = {
  pinContainer: {
    position: "relative",
    width: "100%",
    height: "100vh",
    background: "#0a0516",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  textGroupLayer: {
    position: "relative",
    zIndex: 10,
    textAlign: "center",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    pointerEvents: "none",
    fontFamily: "Inter, system-ui, sans-serif",
    padding: "0 1rem",
  },
  pillTag: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "rgba(255,255,255,0.8)",
    padding: "0.4rem 1.2rem",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "500",
    marginBottom: "1.5rem",
    letterSpacing: "0.5px",
  },
  mainHeading: {
    fontSize: "3.75rem",
    fontWeight: "800",
    lineHeight: "1.15",
    marginBottom: "1.5rem",
    letterSpacing: "-1px",
  },
  subtext: {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    color: "rgba(255, 255, 255, 0.6)",
    maxWidth: "750px",
  },
  floatingCard: {
    position: "absolute",
    width: "180px",
    height: "240px",
    background: "rgba(255, 255, 255, 0.03)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "0.5rem",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
    boxSizing: "border-box",
    zIndex: 5,
  },
  cardMedia: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "12px",
  },
  initialVideoWrapper: {
    position: "absolute",
    right: "20%",
    top: "12%",
    width: "180px",
    height: "240px",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
    border: "1px solid rgba(255,255,255,0.15)",
    transform: "rotate(-4deg)",
    zIndex: 5,
  },
  htmlVideo: { width: "100%", height: "100%", objectFit: "cover" },
  muteButtonHUD: {
    position: "absolute",
    bottom: "24px",
    right: "24px",
    background: "rgba(0, 0, 0, 0.75)",
    backdropFilter: "blur(8px)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#ffffff",
    padding: "8px 16px",
    borderRadius: "20px",
    fontSize: "0.8rem",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    zIndex: 100,
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
};

export default HeroSection;
