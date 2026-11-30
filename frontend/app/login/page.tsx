"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Login failed");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
    } catch {
      setError("Network error");
      setLoading(false);
    }
  }

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Space Mono, monospace" }}>
      <div style={{ width: "360px", border: "1px solid var(--border)", background: "var(--bg2)", padding: "32px" }}>
        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontSize: "9px", color: "var(--cyan)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "6px" }}>ROAD WEATHER SYSTEM</div>
          <div style={{ fontSize: "18px", fontWeight: 800, color: "var(--text-bright)", letterSpacing: "0.05em" }}>FORSSA COMMAND CENTER</div>
          <div style={{ fontSize: "9px", color: "var(--text-dim)", marginTop: "4px", letterSpacing: "0.1em" }}>AUTHORIZED ACCESS ONLY</div>
        </div>
        <div style={{ marginBottom: "14px" }}>
          <div style={{ fontSize: "9px", color: "var(--text-dim)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>EMAIL</div>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
            style={{ width: "100%", background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text-bright)", padding: "10px 12px", fontSize: "11px", fontFamily: "Space Mono, monospace", outline: "none", boxSizing: "border-box" }}
            placeholder="user@example.com" />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "9px", color: "var(--text-dim)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "6px" }}>PASSWORD</div>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
            style={{ width: "100%", background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text-bright)", padding: "10px 12px", fontSize: "11px", fontFamily: "Space Mono, monospace", outline: "none", boxSizing: "border-box" }}
            placeholder="••••••••" />
        </div>
        {error && (
          <div style={{ marginBottom: "14px", padding: "8px 12px", fontSize: "10px", background: "var(--red-dim)", border: "1px solid var(--red)", color: "var(--red)", letterSpacing: "0.08em" }}>
            ✗ {error.toUpperCase()}
          </div>
        )}
        <button onClick={handleLogin} disabled={loading}
          style={{ width: "100%", padding: "12px", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer", border: "1px solid var(--cyan)", background: loading ? "var(--cyan-dim)" : "transparent", color: "var(--cyan)", fontFamily: "Space Mono, monospace", fontWeight: 700 }}>
          {loading ? "AUTHENTICATING..." : "LOGIN →"}
        </button>

      </div>
    </div>
  );
}
