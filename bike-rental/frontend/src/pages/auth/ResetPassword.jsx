import { useMemo, useState } from "react";
import { authAPI } from "../../services/api";

const C = {
  bg: "#f5f6fa",
  white: "#ffffff",
  border: "#e0e0e0",
  accent: "#1a73e8",
  text: "#1a1a2e",
  muted: "#6b7280",
  red: "#dc2626",
  green: "#16a34a",
};

const S = {
  page: {
    minHeight: "100vh",
    background: C.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "20px",
  },
  card: {
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "16px",
    padding: "36px 32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  logoArea: { textAlign: "center", marginBottom: "20px" },
  logo: { fontSize: "42px" },
  title: {
    fontSize: "21px",
    fontWeight: "800",
    color: C.text,
    margin: "8px 0 3px",
  },
  subtitle: { fontSize: "13px", color: C.muted, lineHeight: "1.6" },
  fieldWrap: { marginBottom: "14px" },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: C.muted,
    marginBottom: "5px",
  },
  pwWrap: { position: "relative" },
  input: {
    width: "100%",
    padding: "11px 42px 11px 14px",
    border: `1px solid ${C.border}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.text,
    outline: "none",
    boxSizing: "border-box",
  },
  eyeBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    padding: 0,
  },
  submitBtn: {
    width: "100%",
    padding: "12px",
    background: C.accent,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "4px",
  },
  backBtn: {
    width: "100%",
    padding: "11px",
    background: C.white,
    color: C.accent,
    border: `1px solid ${C.border}`,
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "10px",
  },
  errorBox: {
    padding: "10px 14px",
    borderRadius: "8px",
    marginBottom: "12px",
    background: "#fef2f2",
    border: `1px solid #fecaca`,
    color: C.red,
    fontSize: "13px",
  },
  successPage: {
    textAlign: "center",
    padding: "8px 0",
  },
};

export default function ResetPassword({ onBackToLogin }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const token = useMemo(() => {
    const pathParts = window.location.pathname.split("/");
    return pathParts[pathParts.length - 1] || "";
  }, []);

  const handleReset = async () => {
    try {
      setError("");
      setSuccess("");

      if (!token) {
        setError("Reset token is missing in URL.");
        return;
      }

      if (!password || !confirmPassword) {
        setError("Please fill both password fields.");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      setLoading(true);

      await authAPI.resetPassword(token, {
        newPassword: password,
      });

      setSuccess("Password reset successful! You can now login.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={S.page}>
        <div style={S.card}>
          <div style={S.successPage}>
            <div style={{ fontSize: "56px", marginBottom: "14px" }}>✅</div>
            <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "8px", color: C.green }}>
              Password Reset Done
            </h2>
            <p style={{ fontSize: "13px", color: C.muted, lineHeight: "1.8", marginBottom: "20px" }}>
              Your password has been updated successfully.
            </p>
            <button style={S.submitBtn} onClick={onBackToLogin}>
              Go to Login →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={S.page}>
      <div style={S.card}>
        <div style={S.logoArea}>
          <div style={S.logo}>🔐</div>
          <h2 style={S.title}>Reset Password</h2>
          <p style={S.subtitle}>Enter your new password below</p>
        </div>

        {error && <div style={S.errorBox}>⚠️ {error}</div>}

        <div style={S.fieldWrap}>
          <label style={S.label}>New Password</label>
          <div style={S.pwWrap}>
            <input
              style={S.input}
              type={showPw ? "text" : "password"}
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" style={S.eyeBtn} onClick={() => setShowPw(!showPw)}>
              {showPw ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <div style={S.fieldWrap}>
          <label style={S.label}>Confirm New Password</label>
          <div style={S.pwWrap}>
            <input
              style={S.input}
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button type="button" style={S.eyeBtn} onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <button style={S.submitBtn} onClick={handleReset} disabled={loading}>
          {loading ? "Updating Password..." : "Reset Password →"}
        </button>

        <button style={S.backBtn} onClick={onBackToLogin}>
          ← Back to Login
        </button>
      </div>
    </div>
  );
}