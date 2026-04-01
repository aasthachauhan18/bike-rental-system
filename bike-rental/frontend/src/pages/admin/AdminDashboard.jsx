import { useEffect, useMemo, useState } from "react";
import { adminAPI, bikeAPI, bookingAPI } from "./../../services/api";

const C = {
  bg: "#f5f6fa",
  white: "#ffffff",
  border: "#e0e0e0",
  accent: "#1a73e8",
  text: "#1a1a2e",
  muted: "#6b7280",
  green: "#16a34a",
  red: "#dc2626",
  yellow: "#ca8a04",
  sidebar: "#1a1a2e",
};

const STATUS_S = {
  Active: { bg: "#dcfce7", color: "#16a34a" },
  Pending: { bg: "#fef9c3", color: "#ca8a04" },
  Completed: { bg: "#dbeafe", color: "#1d4ed8" },
  Cancelled: { bg: "#fee2e2", color: "#dc2626" },
  Suspended: { bg: "#fee2e2", color: "#dc2626" },
  Rejected: { bg: "#fee2e2", color: "#dc2626" },
};

const NAV_ITEMS = [
  { key: "overview", label: "Dashboard", icon: "📊" },
  { key: "users", label: "Users & Operators", icon: "👥" },
  { key: "bikes", label: "Bike Management", icon: "🏍️" },
  { key: "rentals", label: "All Rentals", icon: "📋" },
  { key: "approvals", label: "Approvals", icon: "✅" },
];

const S = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
    color: C.text,
  },
  sidebar: {
    width: "220px",
    background: C.sidebar,
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },
  sidebarTop: {
    padding: "20px 16px 16px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  logoText: { fontSize: "15px", fontWeight: "800", color: "#fff" },
  logoSub: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.4)",
    marginTop: "2px",
  },
  adminName: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.55)",
    marginTop: "6px",
  },
  navItem: (a) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "11px 16px",
    cursor: "pointer",
    background: a ? "rgba(26,115,232,0.3)" : "transparent",
    borderLeft: a ? "3px solid #1a73e8" : "3px solid transparent",
    color: a ? "#fff" : "rgba(255,255,255,0.55)",
    fontSize: "13px",
    fontWeight: a ? "700" : "500",
  }),
  logoutBtn: {
    margin: "auto 16px 16px",
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    background: "rgba(220,38,38,0.15)",
    color: "#fca5a5",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },
  main: { flex: 1, background: C.bg, padding: "24px", overflowY: "auto" },
  pageTitle: { fontSize: "20px", fontWeight: "800", marginBottom: "4px" },
  pageSub: { fontSize: "13px", color: C.muted, marginBottom: "22px" },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))",
    gap: "14px",
    marginBottom: "24px",
  },
  statCard: (col) => ({
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "18px",
    borderTop: `3px solid ${col}`,
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  }),
  statNum: { fontSize: "24px", fontWeight: "800", marginBottom: "4px" },
  statLabel: { fontSize: "12px", color: C.muted },
  tableWrap: {
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },
  tableHead: {
    display: "grid",
    padding: "12px 18px",
    background: C.bg,
    fontSize: "11px",
    fontWeight: "700",
    color: C.muted,
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    borderBottom: `1px solid ${C.border}`,
  },
  tableRow: {
    display: "grid",
    padding: "13px 18px",
    borderBottom: `1px solid ${C.border}`,
    fontSize: "13px",
    alignItems: "center",
  },
  badge: (s) => ({
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "600",
    background: STATUS_S[s]?.bg || "#f3f4f6",
    color: STATUS_S[s]?.color || C.muted,
  }),
  actionBtn: (col) => ({
    padding: "5px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    background:
      col === C.red ? "#fef2f2" : col === C.green ? "#f0fdf4" : "#eff6ff",
    color: col,
  }),
  formCard: {
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },
  formTitle: { fontSize: "15px", fontWeight: "700", marginBottom: "14px" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))",
    gap: "12px",
  },
  input: {
    padding: "10px 14px",
    border: `1px solid ${C.border}`,
    borderRadius: "8px",
    fontSize: "13px",
    color: C.text,
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  addBtn: {
    marginTop: "12px",
    padding: "10px 22px",
    border: "none",
    borderRadius: "8px",
    background: C.accent,
    color: "#fff",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
  },
  approvalCard: {
    background: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: "12px",
    padding: "18px",
    marginBottom: "12px",
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
    alignItems: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
  },
  empty: { textAlign: "center", padding: "50px 20px", color: C.muted },
  toolbar: {
    display: "flex",
    gap: "10px",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
};

function Overview({ overview, rentals, pendingCount }) {
  const activeRentals = rentals.filter((r) => r.status === "Active").length;
  const totalRevenue = rentals
    .filter((r) => r.status !== "Cancelled" && r.status !== "Rejected")
    .reduce((s, r) => s + (r.grandTotal || 0), 0);
  const completedRentals = rentals.filter(
    (r) => r.status === "Completed"
  ).length;

  const stats = [
    { label: "Total Users", num: overview.totalUsers || 0, color: C.accent },
    { label: "Total Bikes", num: overview.totalBikes || 0, color: "#8b5cf6" },
    { label: "Active Rentals", num: activeRentals, color: C.green },
    { label: "Pending Approvals", num: pendingCount, color: C.yellow },
    {
      label: "Total Revenue",
      num: `₹${totalRevenue.toLocaleString()}`,
      color: "#ec4899",
    },
    { label: "Completed Trips", num: completedRentals, color: "#06b6d4" },
  ];

  return (
    <>
      <div style={S.statsGrid}>
        {stats.map((s) => (
          <div key={s.label} style={S.statCard(s.color)}>
            <div style={{ ...S.statNum, color: s.color }}>{s.num}</div>
            <div style={S.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "12px" }}>
        Recent Rentals
      </h3>

      <div style={S.tableWrap}>
        <div
          style={{
            ...S.tableHead,
            gridTemplateColumns: "1.2fr 1.5fr 2fr 1fr 1fr 1fr",
          }}
        >
          <span>ID</span>
          <span>User</span>
          <span>Bike</span>
          <span>Days</span>
          <span>Total</span>
          <span>Status</span>
        </div>

        {rentals.slice(0, 5).map((r) => (
          <div
            key={r.bookingId}
            style={{
              ...S.tableRow,
              gridTemplateColumns: "1.2fr 1.5fr 2fr 1fr 1fr 1fr",
            }}
          >
            <span style={{ fontWeight: "700", color: C.accent }}>
              {r.bookingId}
            </span>
            <span>{r.user?.name}</span>
            <span style={{ color: C.muted }}>{r.bike?.name}</span>
            <span>{r.days}d</span>
            <span>₹{r.grandTotal}</span>
            <span style={S.badge(r.status)}>{r.status}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ManageUsers({ users, reloadUsers }) {
  const toggle = async (u) => {
    try {
      const nextStatus = u.status === "active" ? "suspended" : "active";
      await adminAPI.updateUserStatus(u._id, { status: nextStatus });
      reloadUsers();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={S.tableWrap}>
      <div
        style={{
          ...S.tableHead,
          gridTemplateColumns: "2fr 2.5fr 1fr 1fr 1.5fr",
        }}
      >
        <span>Name</span>
        <span>Email</span>
        <span>Role</span>
        <span>Status</span>
        <span>Action</span>
      </div>

      {users.map((u) => (
        <div
          key={u._id}
          style={{
            ...S.tableRow,
            gridTemplateColumns: "2fr 2.5fr 1fr 1fr 1.5fr",
          }}
        >
          <span style={{ fontWeight: "700" }}>{u.name}</span>
          <span style={{ color: C.muted }}>{u.email}</span>
          <span style={{ color: C.accent, fontWeight: "600" }}>{u.role}</span>
          <span style={S.badge(u.status === "active" ? "Active" : "Suspended")}>
            {u.status === "active" ? "Active" : "Suspended"}
          </span>
          <button
            style={S.actionBtn(u.status === "active" ? C.red : C.green)}
            onClick={() => toggle(u)}
          >
            {u.status === "active" ? "Suspend" : "Activate"}
          </button>
        </div>
      ))}
    </div>
  );
}

function BikeManagement({ bikes, reloadBikes }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    price: "",
    cc: "",
    img: "🏍️",
    rating: "4.5",
  });
  const [editId, setEditId] = useState(null);

  const addBike = async () => {
    try {
      if (!form.name || !form.type || !form.price || !form.cc) {
        alert("Fill all fields!");
        return;
      }

      const payload = {
        name: form.name,
        type: form.type,
        price: Number(form.price),
        cc: Number(form.cc),
        img: form.img || "🏍️",
        rating: Number(form.rating || 4.5),
        available: true,
      };

      if (editId) {
        await bikeAPI.updateBike(editId, payload);
        setEditId(null);
      } else {
        await bikeAPI.createBike(payload);
      }

      setForm({
        name: "",
        type: "",
        price: "",
        cc: "",
        img: "🏍️",
        rating: "4.5",
      });
      reloadBikes();
    } catch (err) {
      alert(err.message);
    }
  };

  const startEdit = (bike) => {
    setForm({
      name: bike.name,
      type: bike.type,
      price: String(bike.price),
      cc: String(bike.cc),
      img: bike.img || "🏍️",
      rating: String(bike.rating || 4.5),
    });
    setEditId(bike._id);
  };

  const toggleAvail = async (bike) => {
    try {
      await bikeAPI.updateBike(bike._id, { available: !bike.available });
      reloadBikes();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div style={S.formCard}>
        <div style={S.formTitle}>
          {editId ? "✏️ Edit Bike" : "➕ Add New Bike"}
        </div>
        <div style={S.formGrid}>
          <input
            style={S.input}
            placeholder="Bike Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            style={S.input}
            placeholder="Type (Sports/Cruiser)"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          />
          <input
            style={S.input}
            placeholder="Price/Day (₹)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            style={S.input}
            placeholder="Engine CC"
            value={form.cc}
            onChange={(e) => setForm({ ...form, cc: e.target.value })}
          />
          <input
            style={S.input}
            placeholder="Emoji / Image Text"
            value={form.img}
            onChange={(e) => setForm({ ...form, img: e.target.value })}
          />
          <input
            style={S.input}
            placeholder="Rating"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
          />
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button style={S.addBtn} onClick={addBike}>
            {editId ? "Update Bike" : "Add Bike"}
          </button>
          {editId && (
            <button
              style={{ ...S.addBtn, background: C.muted }}
              onClick={() => {
                setEditId(null);
                setForm({
                  name: "",
                  type: "",
                  price: "",
                  cc: "",
                  img: "🏍️",
                  rating: "4.5",
                });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div style={S.tableWrap}>
        <div
          style={{
            ...S.tableHead,
            gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1.5fr",
          }}
        >
          <span>Bike Name</span>
          <span>Type</span>
          <span>CC</span>
          <span>Price/Day</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {bikes.map((b) => (
          <div
            key={b._id}
            style={{
              ...S.tableRow,
              gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1.5fr",
            }}
          >
            <span style={{ fontWeight: "700" }}>{b.name}</span>
            <span style={{ color: C.muted }}>{b.type}</span>
            <span>{b.cc}cc</span>
            <span style={{ color: C.accent, fontWeight: "600" }}>
              ₹{b.price}
            </span>
            <span style={S.badge(b.available ? "Active" : "Cancelled")}>
              {b.available ? "Available" : "Unavailable"}
            </span>
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                style={S.actionBtn(C.accent)}
                onClick={() => startEdit(b)}
              >
                Edit
              </button>
              <button
                style={S.actionBtn(b.available ? C.red : C.green)}
                onClick={() => toggleAvail(b)}
              >
                {b.available ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function AllRentals({ rentals }) {
  return (
    <div style={S.tableWrap}>
      <div
        style={{
          ...S.tableHead,
          gridTemplateColumns: "1.2fr 1.5fr 2fr 1fr 1fr 1fr 1fr",
        }}
      >
        <span>ID</span>
        <span>User</span>
        <span>Bike</span>
        <span>Days</span>
        <span>Subtotal</span>
        <span>Total</span>
        <span>Status</span>
      </div>

      {rentals.map((r) => (
        <div
          key={r.bookingId}
          style={{
            ...S.tableRow,
            gridTemplateColumns: "1.2fr 1.5fr 2fr 1fr 1fr 1fr 1fr",
          }}
        >
          <span style={{ fontWeight: "700", color: C.accent }}>
            {r.bookingId}
          </span>
          <span>{r.user?.name}</span>
          <span style={{ color: C.muted }}>{r.bike?.name}</span>
          <span>{r.days}d</span>
          <span style={{ color: C.muted }}>₹{r.subtotal || "-"}</span>
          <span style={{ fontWeight: "600" }}>₹{r.grandTotal}</span>
          <span style={S.badge(r.status)}>{r.status}</span>
        </div>
      ))}
    </div>
  );
}

function Approvals({ items, reloadApprovals, reloadRentals, reloadOverview }) {
  const approve = async (id) => {
    try {
      await bookingAPI.approveBooking(id);
      reloadApprovals();
      reloadRentals();
      reloadOverview();
      alert(`✅ Booking ${id} Approved!`);
    } catch (err) {
      alert(err.message);
    }
  };

  const reject = async (id) => {
    const ok = window.confirm(`Reject booking ${id}?`);
    if (!ok) return;

    try {
      await bookingAPI.rejectBooking(id);
      reloadApprovals();
      reloadRentals();
      reloadOverview();
    } catch (err) {
      alert(err.message);
    }
  };

  if (items.length === 0) {
    return (
      <div style={S.empty}>
        <div style={{ fontSize: "40px", marginBottom: "10px" }}>🎉</div>
        <p>All caught up! No pending approvals.</p>
      </div>
    );
  }

  return items.map((a) => (
    <div key={a.bookingId} style={S.approvalCard}>
      <div style={{ flex: 1, minWidth: "160px" }}>
        <div
          style={{ fontSize: "15px", fontWeight: "800", marginBottom: "3px" }}
        >
          🏍️ {a.bike?.name}
        </div>
        <div style={{ fontSize: "12px", color: C.muted }}>
          ID: <strong style={{ color: C.accent }}>{a.bookingId}</strong>
        </div>
      </div>

      <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
        {[
          ["User", a.user?.name],
          ["Days", `${a.days}d`],
          ["Total", `₹${a.grandTotal}`],
          ["Pickup", a.pickupLocation],
          ["Date", a.startDate],
        ].map(([l, v]) => (
          <div key={l}>
            <div
              style={{
                fontSize: "10px",
                color: C.muted,
                textTransform: "uppercase",
                letterSpacing: "0.6px",
              }}
            >
              {l}
            </div>
            <div style={{ fontSize: "13px", fontWeight: "700" }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button
          style={{ ...S.actionBtn(C.green), padding: "9px 18px" }}
          onClick={() => approve(a.bookingId)}
        >
          ✅ Approve
        </button>
        <button
          style={{ ...S.actionBtn(C.red), padding: "9px 18px" }}
          onClick={() => reject(a.bookingId)}
        >
          ❌ Reject
        </button>
      </div>
    </div>
  ));
}

export default function AdminDashboard({ user, onLogout }) {
  const [active, setActive] = useState("overview");

  const [overview, setOverview] = useState({});
  const [users, setUsers] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [pending, setPending] = useState([]);

  const [userSearch, setUserSearch] = useState("");
  const [userPage, setUserPage] = useState(1);
  const [userPages, setUserPages] = useState(1);

  const [rentalSearch, setRentalSearch] = useState("");
  const [rentalPage, setRentalPage] = useState(1);
  const [rentalPages, setRentalPages] = useState(1);

  const adminName = user?.name || "Admin";

  const PAGE_INFO = useMemo(
    () => ({
      overview: ["Dashboard Overview", "Welcome back, Admin!"],
      users: ["Users & Operators", "Manage all users and rental operators"],
      bikes: ["Bike Management", "Add, edit, and manage bike inventory"],
      rentals: ["All Rentals", "Monitor every rental in the system"],
      approvals: [
        "Booking Approvals",
        "Review and approve/reject pending bookings",
      ],
    }),
    []
  );

  const [title, sub] = PAGE_INFO[active];

  const loadOverview = async () => {
    try {
      const res = await adminAPI.overview();
      setOverview(res.data || {});
    } catch (err) {
      console.error(err.message);
    }
  };

  const loadUsers = async () => {
    try {
      const params = `?search=${encodeURIComponent(
        userSearch
      )}&page=${userPage}&limit=10`;
      const res = await adminAPI.users(params);
      setUsers(res.data.users || []);
      setUserPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error(err.message);
    }
  };

  const loadBikes = async () => {
    try {
      const res = await bikeAPI.getBikes(`?page=1&limit=100`);
      setBikes(res.data.bikes || []);
    } catch (err) {
      console.error(err.message);
    }
  };

  const loadRentals = async () => {
    try {
      const params = `?search=${encodeURIComponent(
        rentalSearch
      )}&page=${rentalPage}&limit=10`;
      const res = await bookingAPI.allBookings(params);
      setRentals(res.data.bookings || []);
      setRentalPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error(err.message);
    }
  };

  const loadPending = async () => {
    try {
      const res = await bookingAPI.pendingBookings();
      setPending(res.data || []);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    loadOverview();
    loadBikes();
    loadPending();
    loadRentals();
  }, []);

  useEffect(() => {
    if (active === "users") loadUsers();
  }, [active, userSearch, userPage]);

  useEffect(() => {
    if (active === "rentals") loadRentals();
  }, [active, rentalSearch, rentalPage]);

  useEffect(() => {
    if (active === "bikes") loadBikes();
  }, [active]);

  useEffect(() => {
    if (active === "approvals") loadPending();
  }, [active]);

  return (
    <div style={S.shell}>
      <div style={S.sidebar}>
        <div style={S.sidebarTop}>
          <div style={{ fontSize: "20px", marginBottom: "4px" }}>🚲</div>
          <div style={S.logoText}>Bike Rental</div>
          <div style={S.logoSub}>Admin Panel</div>
          <div style={S.adminName}>👤 {adminName}</div>
        </div>

        {NAV_ITEMS.map((n) => (
          <div
            key={n.key}
            style={S.navItem(active === n.key)}
            onClick={() => setActive(n.key)}
          >
            <span>{n.icon}</span>
            <span>{n.label}</span>
          </div>
        ))}
        <button
          style={{
            margin: "12px 16px 0",
            padding: "10px 14px",
            border: "none",
            borderRadius: "8px",
            background: "rgba(26,115,232,0.15)",
            color: "#93c5fd",
            fontSize: "13px",
            fontWeight: "600",
            cursor: "pointer",
          }}
          onClick={() =>
            window.dispatchEvent(new CustomEvent("open-change-password"))
          }
        >
          🔐 Change Password
        </button>
        <button style={S.logoutBtn} onClick={onLogout}>
          🚪 Logout
        </button>
      </div>

      <div style={S.main}>
        <div style={S.pageTitle}>{title}</div>
        <div style={S.pageSub}>{sub}</div>

        {active === "overview" && (
          <Overview
            overview={overview}
            rentals={rentals}
            pendingCount={pending.length}
          />
        )}

        {active === "users" && (
          <>
            <div style={S.toolbar}>
              <input
                style={S.input}
                placeholder="Search users..."
                value={userSearch}
                onChange={(e) => {
                  setUserSearch(e.target.value);
                  setUserPage(1);
                }}
              />
            </div>

            <ManageUsers users={users} reloadUsers={loadUsers} />

            <div
              style={{
                marginTop: "16px",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              <button
                style={S.actionBtn(C.accent)}
                disabled={userPage <= 1}
                onClick={() => setUserPage((p) => p - 1)}
              >
                Prev
              </button>
              <span>
                Page {userPage} of {userPages}
              </span>
              <button
                style={S.actionBtn(C.accent)}
                disabled={userPage >= userPages}
                onClick={() => setUserPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}

        {active === "bikes" && (
          <BikeManagement bikes={bikes} reloadBikes={loadBikes} />
        )}

        {active === "rentals" && (
          <>
            <div style={S.toolbar}>
              <input
                style={S.input}
                placeholder="Search rentals by booking ID, user, or bike..."
                value={rentalSearch}
                onChange={(e) => {
                  setRentalSearch(e.target.value);
                  setRentalPage(1);
                }}
              />
            </div>

            <AllRentals rentals={rentals} />

            <div
              style={{
                marginTop: "16px",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              <button
                style={S.actionBtn(C.accent)}
                disabled={rentalPage <= 1}
                onClick={() => setRentalPage((p) => p - 1)}
              >
                Prev
              </button>
              <span>
                Page {rentalPage} of {rentalPages}
              </span>
              <button
                style={S.actionBtn(C.accent)}
                disabled={rentalPage >= rentalPages}
                onClick={() => setRentalPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}

        {active === "approvals" && (
          <Approvals
            items={pending}
            reloadApprovals={loadPending}
            reloadRentals={loadRentals}
            reloadOverview={loadOverview}
          />
        )}
      </div>
    </div>
  );
}
