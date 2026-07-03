import React, { useState } from "react";
import {
  Mail,
  MessageSquare,
  Send,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Connects seamlessly to your prospective backend mailers or database logs
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section id="contact" style={styles.sectionContainer}>
      <div style={styles.contentWrapper}>
        {/* Left Side: Descriptive Column Info */}
        <div style={styles.infoColumn}>
          <div style={styles.pillTag}>Get In Touch</div>
          <h2 style={styles.mainTitle}>Let's start building together</h2>
          <p style={styles.subtitle}>
            Have questions about real-time session scaling, socket pools, or
            workspace permissions? Drop us a message and our dev squad will
            reach out.
          </p>

          <div style={styles.contactDetailsList}>
            <div style={styles.detailItem}>
              <div style={styles.iconCircle}>
                <Mail size={18} color="#7b61ff" />
              </div>
              <div>
                <h4 style={styles.detailLabel}>Email Support</h4>
                <p style={styles.detailValue}>support@nexora.dev</p>
              </div>
            </div>
            <div style={styles.detailItem}>
              <div style={styles.iconCircle}>
                <Phone size={18} color="#7b61ff" />
              </div>
              <div>
                <h4 style={styles.detailLabel}>Direct Line</h4>
                <p style={styles.detailValue}>+1 (555) 234-5678</p>
              </div>
            </div>
            <div style={styles.detailItem}>
              <div style={styles.iconCircle}>
                <MapPin size={18} color="#7b61ff" />
              </div>
              <div>
                <h4 style={styles.detailLabel}>HQ Operations</h4>
                <p style={styles.detailValue}>San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Glassmorphism Contact Form Wrapper */}
        <div style={styles.formColumn}>
          <div style={styles.glassCard}>
            <h3 style={styles.cardHeader}>
              <MessageSquare size={18} color="#7b61ff" />
              <span>Send Message</span>
            </h3>

            {isSubmitted ? (
              <div style={styles.successState}>
                <CheckCircle size={44} color="#98c379" />
                <h4>Message Transmitted!</h4>
                <p>Our collaboration squad will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={styles.formElement}>
                <div style={styles.inputGroup}>
                  <label style={styles.fieldLabel}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Nilesh Shakhya"
                    style={styles.textInput}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.fieldLabel}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    style={styles.textInput}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.fieldLabel}>Message Content</label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your team setup or project requirements..."
                    style={styles.textAreaInput}
                  />
                </div>

                <button type="submit" style={styles.submitBtn}>
                  <span>Send Inquiry</span>
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// CSS-in-JS Component Styles matching the Nexora visual theme
const styles = {
  sectionContainer: {
    width: "100%",
    background: "#0a0516", // Dark background bleeding seamlessly from your video hero element
    padding: "7rem 2rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxSizing: "border-box",
    overflow: "hidden",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  contentWrapper: {
    width: "100%",
    maxWidth: "1200px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    alignItems: "center",
    flexWrap: "wrap",
  },
  infoColumn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  pillTag: {
    background: "rgba(123, 97, 255, 0.1)",
    border: "1px solid rgba(123, 97, 255, 0.25)",
    color: "#a78bfa",
    padding: "0.4rem 1.2rem",
    borderRadius: "20px",
    fontSize: "0.85rem",
    fontWeight: "600",
    marginBottom: "1.5rem",
    letterSpacing: "0.5px",
  },
  mainTitle: {
    fontSize: "2.75rem",
    fontWeight: "800",
    color: "#ffffff",
    margin: "0 0 1.25rem 0",
    lineHeight: "1.2",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "1.05rem",
    lineHeight: "1.6",
    color: "rgba(255, 255, 255, 0.6)",
    marginBottom: "3rem",
    maxWidth: "500px",
  },
  contactDetailsList: {
    display: "flex",
    flexDirection: "column",
    gap: "1.75rem",
    width: "100%",
  },
  detailItem: {
    display: "flex",
    alignItems: "center",
    gap: "1.25rem",
  },
  iconCircle: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    background: "rgba(123, 97, 255, 0.08)",
    border: "1px solid rgba(123, 97, 255, 0.15)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  detailLabel: {
    color: "rgba(255, 255, 255, 0.4)",
    fontSize: "0.75rem",
    fontWeight: "600",
    margin: "0 0 2px 0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  detailValue: {
    color: "#ffffff",
    fontSize: "0.95rem",
    fontWeight: "500",
    margin: 0,
  },
  formColumn: {
    display: "flex",
    justifyContent: "center",
    width: "100%",
  },
  glassCard: {
    width: "100%",
    maxWidth: "480px",
    background: "rgba(255, 255, 255, 0.02)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255, 255, 255, 0.06)",
    borderRadius: "24px",
    padding: "2.5rem",
    boxShadow:
      "0 30px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
    boxSizing: "border-box",
  },
  cardHeader: {
    margin: "0 0 2rem 0",
    color: "#ffffff",
    fontSize: "1.25rem",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  },
  formElement: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  fieldLabel: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  textInput: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    padding: "0.8rem 1rem",
    color: "#ffffff",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease, background-color 0.2s ease",
  },
  textAreaInput: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    padding: "0.8rem 1rem",
    color: "#ffffff",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
    minHeight: "120px",
    resize: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s ease, background-color 0.2s ease",
  },
  submitBtn: {
    background: "#ffffff",
    color: "#0a0516",
    border: "none",
    padding: "0.9rem 1.5rem",
    borderRadius: "12px",
    fontSize: "0.95rem",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.5rem",
    marginTop: "0.5rem",
    boxShadow: "0 4px 20px rgba(255,255,255,0.1)",
    transition: "transform 0.2s ease",
  },
  successState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "3rem 0",
    animation: "fadeIn 0.4s ease",
  },
};

export default ContactSection;
