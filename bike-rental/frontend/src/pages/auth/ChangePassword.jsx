import { useState } from "react";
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
  title: {
    fontSize: "22px",
    fontWeight: "800",
    color: C.text,
    marginBottom: "6px",
    textAlign: "center",
  },
  subtitle: {
    fontSize: "13px",
    color: C.muted,
    textAlign: "center",
    marginBottom: "20px",
  },
  fieldWrap: { marginBottom: "14px" },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: C.muted,
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    border: `1px solid ${C.border}`,
    borderRadius: "8px",
    fontSize: "14px",
    color: C.text,
    outline: "none",
    boxSizing: "border-box",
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
    marginTop: "8px",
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
  successBox: {
    padding: "10px 14px",
    borderRadius: "8px",
    marginBottom: "12px",
    background: "#f0fdf4",
    border: `1px solid #bbf7d0`,
    color: C.green,
    fontSize: "13px",
  },
};

export default function ChangePassword({ onBack }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    try {
      setError("");
      setSuccess("");

      if (!currentPassword || !newPassword || !confirmPassword) {
        setError("Please fill all fields.");
        return;
      }

      if (newPassword.length < 6) {
        setError("New password must be at least 6 characters.");
        return;
      }

      if (newPassword !== confirmPassword) {
        setError("New password and confirm password do not match.");
        return;
      }

      setLoading(true);

      await authAPI.changePassword({
        currentPassword,
        newPassword,
      });

      setSuccess("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={S.page}>
      <div style={S.card}>
        <h2 style={S.title}>Change Password</h2>
        <p style={S.subtitle}>Update your account password securely</p>

        {error && <div style={S.errorBox}>⚠️ {error}</div>}
        {success && <div style={S.successBox}>✅ {success}</div>}

        <div style={S.fieldWrap}>
          <label style={S.label}>Current Password</label>
          <input
            style={S.input}
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />
        </div>

        <div style={S.fieldWrap}>
          <label style={S.label}>New Password</label>
          <input
            style={S.input}
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />
        </div>

        <div style={S.fieldWrap}>
          <label style={S.label}>Confirm New Password</label>
          <input
            style={S.input}
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />
        </div>

        <button style={S.submitBtn} onClick={handleChangePassword} disabled={loading}>
          {loading ? "Updating..." : "Change Password"}
        </button>

        <button style={S.backBtn} onClick={onBack}>
          ← Back
        </button>
      </div>
    </div>
  );
}