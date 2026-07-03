import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} CodersCollab Workspace Platform. All
        rights reserved.
      </p>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#1e1e2e",
    color: "#5c6370",
    padding: "1.5rem",
    textAlign: "center",
    borderTop: "1px solid #282c34",
    fontSize: "0.9rem",
  },
};

export default Footer;
