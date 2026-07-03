import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>CodersCollab | Real-Time Collaborative Document Workspace</title>
        <meta
          name="description"
          content="Co-author source documentation and architecture designs simultaneously with your engineering friends using timed edit windows and live code chat rooms."
        />
        <meta
          name="keywords"
          content="real-time editor, markdown collaborative workspace, timed permission editor, developer chat room, WebSockets"
        />
        <link rel="canonical" href="https://coderscollab.com" />
      </Helmet>

      <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
        {/* 🚀 1. Cinematic Video Pin Canvas (With navbar locked above it) */}
        <HeroSection />

        {/* 🧑‍💻 2. Sequenced Royal Blue Card Deck Grid Section */}
        <AboutSection />

        {/* 📬 3. Contact Feed Area */}
        <ContactSection />
      </div>
    </>
  );
};

const styles = {
  container: { display: "flex", flexDirection: "column" },
  section: {
    padding: "5rem 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  heroTitle: {
    fontSize: "3rem",
    fontWeight: "800",
    marginBottom: "1rem",
    color: "#61afef",
  },
  heroSubtitle: {
    fontSize: "1.25rem",
    maxWidth: "800px",
    color: "#abb2bf",
    lineHeight: "1.6",
  },
  sectionHeading: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "2rem",
    color: "#282c34",
  },
  videoWrapper: {
    width: "100%",
    maxWidth: "800px",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    background: "#000",
    aspectRatio: "16/9",
  },
  bodyText: {
    fontSize: "1.1rem",
    maxWidth: "700px",
    color: "#5c6370",
    lineHeight: "1.8",
  },
  form: {
    width: "100%",
    maxWidth: "500px",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    minHeight: "120px",
    resize: "vertical",
  },
  submitBtn: {
    background: "#61afef",
    color: "#fff",
    border: "none",
    padding: "0.75rem",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default LandingPage;
