import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <span style={styles.badge}>React One-Page App</span>

        <h1 style={styles.title}>
          Beautiful UI.<br />Zero Setup.
        </h1>

        <p style={styles.subtitle}>
          A clean, modern React layout built entirely inside <code>App.jsx</code>.
          Perfect for demos, MVPs, and landing pages.
        </p>

        <div style={styles.actions}>
          <button style={styles.primaryBtn}>Get Started</button>
          <button style={styles.secondaryBtn}>View Docs</button>
        </div>

        <footer style={styles.footer}>
          <span>⚡ Powered by React + Vite</span>
        </footer>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    padding: 24
  },

  card: {
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: 20,
    padding: "48px 40px",
    maxWidth: 520,
    width: "100%",
    boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
    textAlign: "center"
  },

  badge: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: 999,
    background: "#e0f2fe",
    color: "#0369a1",
    fontSize: 12,
    fontWeight: 600,
    marginBottom: 16
  },

  title: {
    fontSize: 36,
    fontWeight: 800,
    lineHeight: 1.2,
    marginBottom: 16,
    color: "#0f172a"
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 1.6,
    color: "#475569",
    marginBottom: 32
  },

  actions: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap"
  },

  primaryBtn: {
    padding: "14px 26px",
    borderRadius: 12,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.15s ease, box-shadow 0.15s ease",
    boxShadow: "0 10px 20px rgba(37, 99, 235, 0.35)"
  },

  secondaryBtn: {
    padding: "14px 26px",
    borderRadius: 12,
    border: "1px solid #cbd5f5",
    background: "#fff",
    color: "#1e40af",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer"
  },

  footer: {
    marginTop: 40,
    fontSize: 13,
    color: "#64748b"
  }
};

