import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { UserPlus, UserCheck, Mail, Search, ShieldCheck } from "lucide-react";

const AddFriend = () => {
  // Form input state
  const [friendIdentifier, setFriendIdentifier] = useState("");
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  // Mock initial friends list array (Matches your backend's User entity structures)
  const [friendsList, setFriendsList] = useState([
    {
      id: 101,
      username: "rahul_dev",
      email: "rahul@example.com",
      status: "ACTIVE",
    },
    {
      id: 102,
      username: "priya_code",
      email: "priya@example.com",
      status: "ACTIVE",
    },
    {
      id: 103,
      username: "sneha_sys",
      email: "sneha@example.com",
      status: "ACTIVE",
    },
  ]);

  // Form submission handler
  const handleAddFriendSubmit = (e) => {
    e.preventDefault();
    const input = friendIdentifier.trim();

    if (!input) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid username or email address.",
      });
      return;
    }

    // Check if friend is already in the list to prevent duplicates
    const checkExists = friendsList.some(
      (f) =>
        f.username.toLowerCase() === input.toLowerCase() ||
        f.email.toLowerCase() === input.toLowerCase(),
    );

    if (checkExists) {
      setSubmitStatus({
        type: "error",
        message: "This user is already in your friend directory!",
      });
      return;
    }

    // Simulating a successful backend request loop response
    const newFriend = {
      id: Date.now(),
      username: input.includes("@") ? input.split("@")[0] : input,
      email: input.includes("@") ? input : `${input}@example.com`,
      status: "ACTIVE",
    };

    setFriendsList([newFriend, ...friendsList]);
    setFriendIdentifier("");
    setSubmitStatus({
      type: "success",
      message: `Success! Invitation sent to ${newFriend.username}.`,
    });

    // Clear alert bubble after 4 seconds
    setTimeout(() => setSubmitStatus({ type: "", message: "" }), 4000);
  };

  return (
    <>
      <Helmet>
        <title>Manage Friends Network | CodersCollab</title>
        <meta
          name="description"
          content="Expand your development squad workspace. Invite your network to co-edit technical requirements and blueprints simultaneously."
        />
      </Helmet>

      <div style={styles.container}>
        <div style={styles.workspaceHeader}>
          <h2>🤝 Your Collaboration Squad</h2>
          <p>
            Add friends by their profile handle or email address to instantly
            invite them into your live document editing sessions.
          </p>
        </div>

        {/* ✉️ Add Friend Form Section */}
        <section style={styles.cardSection}>
          <h3 style={styles.cardTitle}>
            <UserPlus size={18} /> Invite New Collaborator
          </h3>
          <form style={styles.formInline} onSubmit={handleAddFriendSubmit}>
            <div style={styles.inputWrapper}>
              <Search style={styles.inputIcon} size={18} />
              <input
                type="text"
                value={friendIdentifier}
                onChange={(e) => setFriendIdentifier(e.target.value)}
                placeholder="Enter username or email address..."
                style={styles.inputField}
              />
            </div>
            <button type="submit" style={styles.submitBtn}>
              Send Connection Request
            </button>
          </form>

          {/* Feedback Toast Bubbles */}
          {submitStatus.message && (
            <div
              style={{
                ...styles.statusMessage,
                backgroundColor:
                  submitStatus.type === "success" ? "#edf7ed" : "#fdeded",
                color: submitStatus.type === "success" ? "#1e4620" : "#5f2120",
                border: `1px solid ${submitStatus.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
              }}
            >
              {submitStatus.message}
            </div>
          )}
        </section>

        {/* 👥 Friends Directory List Grid View */}
        <section style={styles.listSection}>
          <h3 style={styles.sectionTitle}>
            <UserCheck size={18} /> Active Team Directory ({friendsList.length})
          </h3>

          <div style={styles.gridContainer}>
            {friendsList.map((friend) => (
              <div key={friend.id} style={styles.friendCard}>
                <div style={styles.avatarZone}>
                  {friend.username.charAt(0).toUpperCase()}
                </div>
                <div style={styles.friendDetails}>
                  <h4 style={styles.friendName}>{friend.username}</h4>
                  <p style={styles.friendEmail}>
                    <Mail size={12} style={{ marginRight: "4px" }} />{" "}
                    {friend.email}
                  </p>
                </div>
                <div style={styles.statusBadge}>
                  <ShieldCheck size={14} style={{ marginRight: "4px" }} />{" "}
                  Active
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

// CSS-in-JS Component Clean Layout Specifications
const styles = {
  container: { maxWidth: "1000px", margin: "0 auto", padding: "3rem 2rem" },
  workspaceHeader: { marginBottom: "2.5rem" },
  cardSection: {
    background: "#ffffff",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
    marginBottom: "3rem",
    border: "1px solid #eef2f5",
  },
  cardTitle: {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#1e1e2e",
    marginBottom: "1.25rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  formInline: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  inputWrapper: { position: "relative", flex: "1", minWidth: "280px" },
  inputIcon: {
    position: "absolute",
    left: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#9cb3c9",
  },
  inputField: {
    width: "100%",
    padding: "0.75rem 1rem 0.75rem 2.5rem",
    borderRadius: "6px",
    border: "1px solid #dcdfe6",
    fontSize: "1rem",
    outline: "none",
    transition: "border 0.2s",
  },
  submitBtn: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "0.75rem 1.5rem",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  statusMessage: {
    marginTop: "1rem",
    padding: "0.75rem 1rem",
    borderRadius: "6px",
    fontSize: "0.95rem",
  },
  listSection: { display: "flex", flexDirection: "column" },
  sectionTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#282c34",
    marginBottom: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  friendCard: {
    background: "#ffffff",
    border: "1px solid #eef2f5",
    borderRadius: "8px",
    padding: "1.25rem",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
    position: "relative",
  },
  avatarZone: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#e0f2fe",
    color: "#0369a1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "1.2rem",
  },
  friendDetails: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  friendName: {
    fontSize: "1.05rem",
    color: "#1f2937",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  friendEmail: {
    fontSize: "0.85rem",
    color: "#6b7280",
    display: "flex",
    alignItems: "center",
  },
  statusBadge: {
    position: "absolute",
    top: "12px",
    right: "12px",
    display: "flex",
    alignItems: "center",
    fontSize: "0.75rem",
    fontWeight: "bold",
    background: "#ecfdf5",
    color: "#065f46",
    padding: "2px 8px",
    borderRadius: "10px",
  },
};

export default AddFriend;
