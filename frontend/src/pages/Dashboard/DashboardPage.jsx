import React, { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import Stomp from "stompjs";
import { useAuth } from "../../context/AuthContext";
import { MessageSquare, Send, RefreshCw, Layers } from "lucide-react";

const DashboardPage = () => {
  const { user } = useAuth();

  // Configuration Fallbacks matching your system profiles
  const DOCUMENT_ID = 2;
  const CURRENT_USER = user?.username || "friend_dev";
  const SOCKET_URL = "ws://localhost:8081/ws-connect";

  // Component States
  const [isConnected, setIsConnected] = useState(false);
  const [editorText, setEditorText] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  // Refs for tracking socket persistence and scroll targets
  const stompClientRef = useRef(null);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    // Initialize standard Native WebSocket pipe connecting straight to Spring Boot
    const ws = new WebSocket(SOCKET_URL);
    const client = Stomp.over(ws);

    // Turn off noisy debug logging frames inside browser developer console
    client.debug = null;

    client.connect(
      {},
      (frame) => {
        setIsConnected(true);
        stompClientRef.current = client;

        // 1. SUBSCRIBE TO DYNAMIC TEXT STREAM
        client.subscribe(`/topic/document/${DOCUMENT_ID}`, (response) => {
          const payload = JSON.parse(response.body);
          // Sync canvas text value only if it originated from a collaborator
          if (payload.sender !== CURRENT_USER) {
            setEditorText(payload.content);
          }
        });

        // 2. SUBSCRIBE TO THE LIVE CHAT STREAM
        client.subscribe(
          `/topic/document/${DOCUMENT_ID}/chat-stream`,
          (response) => {
            const chatData = JSON.parse(response.body);
            setChatMessages((prev) => [
              ...prev,
              {
                id: chatData.messageId || Date.now(),
                sender: chatData.senderUsername,
                text: chatData.messageText,
              },
            ]);
          },
        );
      },
      (error) => {
        console.error("Socket handshake dropped: ", error);
        setIsConnected(false);
      },
    );

    // Cleanup hook closing network pipes when navigating away
    return () => {
      if (stompClientRef.current) {
        stompClientRef.current.disconnect();
      }
    };
  }, []);

  // Auto scroll down chat window whenever a message prints
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Handler capturing typing event frames from the document textarea
  const handleTextareaInput = (e) => {
    const value = e.target.value;
    setEditorText(value);

    if (stompClientRef.current && isConnected) {
      stompClientRef.current.send(
        `/app/document/${DOCUMENT_ID}/stream`,
        {},
        JSON.stringify({
          sender: CURRENT_USER,
          content: value,
          type: "TYPING",
        }),
      );
    }
  };

  // Handler submitting chat text boxes to MySQL tables
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    const cleanText = chatInput.trim();

    if (cleanText && stompClientRef.current && isConnected) {
      stompClientRef.current.send(
        `/app/document/${DOCUMENT_ID}/chat`,
        {},
        JSON.stringify({
          sender: CURRENT_USER,
          messageText: cleanText,
        }),
      );
      setChatInput("");
    }
  };

  return (
    <>
      <Helmet>
        <title>Live Workspace Dashboard | CodersCollab</title>
        <meta
          name="description"
          content="Active real-time collaborative document editor and inline group discussion platform."
        />
      </Helmet>

      <div style={styles.dashboardContainer}>
        {/* Status Activity Bar Header */}
        <div style={styles.statusBar}>
          <div style={styles.statusInfo}>
            <Layers size={16} color="#61afef" />
            <span>
              Document ID: <strong>{DOCUMENT_ID}</strong>
            </span>
            <span style={styles.divider}>|</span>
            <span>
              Profile Identity:{" "}
              <strong style={{ color: "#98c379" }}>{CURRENT_USER}</strong>
            </span>
          </div>
          <div
            style={{
              ...styles.badge,
              backgroundColor: isConnected ? "#22c55e" : "#ef4444",
            }}
          >
            {isConnected ? "● Connected" : "○ Synchronizing Pool..."}
          </div>
        </div>

        {/* Dynamic Split Layout Area */}
        <div style={styles.workspaceGrid}>
          {/* Left Canvas Panel */}
          <div style={styles.editorSection}>
            <textarea
              value={editorText}
              onChange={handleTextareaInput}
              placeholder="Start co-authoring layout rules or system architectures here..."
              style={styles.documentCanvas}
            />
          </div>

          {/* Right Chat Sidebar Panel */}
          <div style={styles.chatSection}>
            <div style={styles.chatHeader}>
              <MessageSquare size={16} />
              <span>Workspace Chat Feed</span>
            </div>

            <div style={styles.chatMessagesStream}>
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    ...styles.msgBox,
                    alignSelf:
                      msg.sender === CURRENT_USER ? "flex-end" : "flex-start",
                    backgroundColor:
                      msg.sender === CURRENT_USER ? "#dbeafe" : "#ffffff",
                    borderColor:
                      msg.sender === CURRENT_USER ? "#bfdbfe" : "#e5e7eb",
                  }}
                >
                  <div style={styles.msgUser}>{msg.sender}</div>
                  <div style={styles.msgText}>{msg.text}</div>
                </div>
              ))}
              <div ref={chatBottomRef} />
            </div>

            <form style={styles.chatFooter} onSubmit={handleSendChatMessage}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Message team..."
                style={styles.chatInput}
              />
              <button type="submit" style={styles.sendBtn}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

// Unified Dashboard Interface Styles
const styles = {
  dashboardContainer: {
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 70px)",
    background: "#f3f4f6",
  },
  statusBar: {
    background: "#282c34",
    color: "#abb2bf",
    padding: "0.6rem 1.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.85rem",
    borderBottom: "1px solid #1e1e2e",
  },
  statusInfo: { display: "flex", alignItems: "center", gap: "0.75rem" },
  divider: { color: "#4b5263" },
  badge: {
    color: "#fff",
    padding: "3px 10px",
    borderRadius: "12px",
    fontSize: "0.75rem",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },
  workspaceGrid: {
    display: "grid",
    gridTemplateColumns: "3fr 1fr",
    flex: "1",
    overflow: "hidden",
  },
  editorSection: { padding: "1.5rem", display: "flex", background: "#ffffff" },
  documentCanvas: {
    flex: "1",
    width: "100%",
    padding: "1.5rem",
    fontSize: "1.05rem",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    resize: "none",
    outline: "none",
    lineHeight: "1.6",
    backgroundColor: "#fafafa",
    color: "#374151",
    fontFamily: "Consolas, Monaco, monospace",
  },
  chatSection: {
    display: "flex",
    flexDirection: "column",
    background: "#f9fafb",
    borderLeft: "1px solid #e5e7eb",
  },
  chatHeader: {
    padding: "1rem",
    background: "#f3f4f6",
    borderBottom: "1px solid #e5e7eb",
    fontWeight: "600",
    fontSize: "0.9rem",
    color: "#4b5563",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  chatMessagesStream: {
    flex: "1",
    padding: "1.25rem",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  msgBox: {
    padding: "0.6rem 0.9rem",
    borderRadius: "12px",
    maxWidth: "85%",
    boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
    border: "1px solid",
  },
  msgUser: {
    fontSize: "0.7rem",
    fontWeight: "bold",
    color: "#4b5563",
    marginBottom: "2px",
    textTransform: "capitalize",
  },
  msgText: { fontSize: "0.85rem", color: "#1f2937", wordBreak: "break-word" },
  chatFooter: {
    padding: "0.9rem 1.25rem",
    background: "#ffffff",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    gap: "0.5rem",
  },
  chatInput: {
    flex: "1",
    padding: "0.6rem 0.9rem",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    outline: "none",
    fontSize: "0.85rem",
  },
  sendBtn: {
    background: "#2563eb",
    color: "#white",
    border: "none",
    width: "36px",
    height: "36px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#fff",
  },
};

export default DashboardPage;
