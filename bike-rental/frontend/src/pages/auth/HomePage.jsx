const C = {
  bg: "#f5f6fa",
  white: "#ffffff",
  border: "#e0e0e0",
  accent: "#1a73e8",
  text: "#1a1a2e",
  muted: "#6b7280",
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
    width: "100%",
    maxWidth: "760px",
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "18px",
    padding: "40px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  title: {
    fontSize: "34px",
    fontWeight: "800",
    color: C.text,
    marginBottom: "10px",
  },
  sub: {
    fontSize: "15px",
    color: C.muted,
    marginBottom: "24px",
    lineHeight: "1.7",
  },
  row: {
    display: "flex",
    gap: "14px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "20px",
  },
  btn: {
    padding: "12px 22px",
    borderRadius: "10px",
    border: "none",
    background: C.accent,
    color: "#fff",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },
  featureWrap: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "14px",
    marginTop: "28px",
  },
  feature: {
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "18px",
    background: "#fafafa",
  },
};

export default function HomePage({ onStart }) {
  return (
    <div style={S.page}>
      <div style={S.card}>
        <div style={{ fontSize: "56px", marginBottom: "10px" }}>🚲</div>
        <h1 style={S.title}>Bike Rental Management System</h1>
        <p style={S.sub}>
          A full-stack MERN application for bike booking, bike management,
          user authentication, admin approvals, search, pagination, and dashboard operations.
        </p>

        <div style={S.row}>
          <button style={S.btn} onClick={onStart}>Get Started</button>
        </div>

        <div style={S.featureWrap}>
          <div style={S.feature}>🔐 Login / Register / Forgot / Reset / Change Password</div>
          <div style={S.feature}>🏍️ Bike CRUD with Search and Pagination</div>
          <div style={S.feature}>📋 Booking, Payment, Approval Workflow</div>
          <div style={S.feature}>🛠️ Admin Dashboard + User Dashboard</div>
        </div>
      </div>
    </div>
  );
}