import { useState } from "react";
import { paymentAPI } from "./../../services/api";

const C = {
  bg: "#f5f6fa", white: "#ffffff", border: "#e0e0e0",
  accent: "#1a73e8", text: "#1a1a2e", muted: "#6b7280", green: "#16a34a",
};

const METHODS = ["💳 Card", "📱 UPI", "🏦 Net Banking", "💵 Cash on Pickup"];

const S = {
  page: { minHeight: "100vh", background: C.bg, fontFamily: "'Segoe UI', sans-serif", color: C.text, padding: "24px" },
  backBtn: { background: "none", border: "none", color: C.accent, fontSize: "14px", fontWeight: "600", cursor: "pointer", marginBottom: "20px", padding: 0 },
  pageTitle: { fontSize: "20px", fontWeight: "800", marginBottom: "20px", maxWidth: "820px", margin: "0 auto 20px" },
  layout: { display: "flex", gap: "20px", flexWrap: "wrap", maxWidth: "820px", margin: "0 auto" },
  card: { background: C.white, border: `1px solid ${C.border}`, borderRadius: "12px", padding: "24px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" },
  sectionTitle: { fontSize: "15px", fontWeight: "700", marginBottom: "16px" },
  methodRow: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" },
  methodBtn: (a) => ({
    padding: "9px 16px", border: `1px solid ${a ? C.accent : C.border}`,
    borderRadius: "8px", background: a ? "#eff6ff" : C.white,
    color: a ? C.accent : C.muted, fontSize: "13px", fontWeight: "600", cursor: "pointer",
  }),
  label: { display: "block", fontSize: "13px", fontWeight: "600", color: C.muted, marginBottom: "6px" },
  input: {
    width: "100%", padding: "10px 14px", border: `1px solid ${C.border}`,
    borderRadius: "8px", fontSize: "14px", color: C.text,
    outline: "none", boxSizing: "border-box", marginBottom: "14px",
  },
  row2: { display: "flex", gap: "12px" },
  summaryCard: { flex: "0 0 280px", minWidth: "250px" },
  summaryRow: { display: "flex", justifyContent: "space-between", fontSize: "13px", color: C.muted, padding: "9px 0", borderBottom: `1px solid ${C.border}` },
  summaryTotal: { display: "flex", justifyContent: "space-between", fontSize: "17px", fontWeight: "800", color: C.text, padding: "12px 0" },
  payBtn: {
    width: "100%", padding: "12px", background: C.accent, color: "#fff",
    border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "700", cursor: "pointer",
  },
  secureNote: { textAlign: "center", fontSize: "12px", color: C.muted, marginTop: "10px" },
  infoBox: { padding: "12px 14px", background: "#f0f7ff", border: `1px solid #bfdbfe`, borderRadius: "8px", fontSize: "13px", color: C.muted },
  successPage: { minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif" },
  successCard: { background: C.white, border: `1px solid ${C.border}`, borderRadius: "16px", padding: "48px 36px", textAlign: "center", maxWidth: "420px", width: "100%", boxShadow: "0 4px 16px rgba(0,0,0,0.08)" },
};

export default function PaymentPage({ booking, onBack, onSuccess }) {
  const [method, setMethod] = useState("💳 Card");
  const [cardNo, setCardNo] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [upi, setUpi] = useState("");
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const formatCard = (v) => v.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19);

  const handlePay = async () => {
    try {
      if (method === "💳 Card" && (!cardNo || !expiry || !cvv || !name)) {
        alert("Please fill all card details!");
        return;
      }

      if (method === "📱 UPI" && !upi) {
        alert("Please enter UPI ID!");
        return;
      }

      setLoading(true);

      await paymentAPI.createPayment({
        bookingId: booking.bookingId,
        method,
        amount: booking.grandTotal,
      });

      setPaid(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div style={S.successPage}>
        <div style={S.successCard}>
          <div style={{ fontSize: "56px", marginBottom: "14px" }}>✅</div>
          <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "8px", color: C.green }}>
            Payment Successful!
          </h2>
          <p style={{ fontSize: "13px", color: C.muted, lineHeight: "1.8", marginBottom: "24px" }}>
            Booking confirmed for <strong>{booking?.bike?.name}</strong>.<br />
            Duration: <strong>{booking?.days} day(s)</strong><br />
            Amount Paid: <strong style={{ color: C.accent }}>₹{booking?.grandTotal}</strong><br />
            Booking ID: <strong>{booking?.bookingId}</strong>
          </p>
          <button
            style={S.payBtn}
            onClick={() =>
              onSuccess({
                ...booking,
                status: "Active",
                paidAt: new Date().toLocaleDateString(),
              })
            }
          >
            View My Bookings →
          </button>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div style={S.page}>
        <button style={S.backBtn} onClick={onBack}>← Back</button>
        <p>No booking data. Please go back.</p>
      </div>
    );
  }

  return (
    <div style={S.page}>
      <button style={S.backBtn} onClick={onBack}>← Back to Booking</button>
      <h1 style={S.pageTitle}>Payment</h1>

      <div style={S.layout}>
        <div style={{ ...S.card, flex: 1, minWidth: "260px" }}>
          <div style={S.sectionTitle}>Payment Method</div>
          <div style={S.methodRow}>
            {METHODS.map((m) => (
              <button key={m} type="button" style={S.methodBtn(method === m)} onClick={() => setMethod(m)}>
                {m}
              </button>
            ))}
          </div>

          {method === "💳 Card" && (
            <>
              <label style={S.label}>Cardholder Name</label>
              <input style={S.input} placeholder="Name on card" value={name} onChange={(e) => setName(e.target.value)} />

              <label style={S.label}>Card Number</label>
              <input
                style={S.input}
                placeholder="1234 5678 9012 3456"
                value={cardNo}
                onChange={(e) => setCardNo(formatCard(e.target.value))}
                maxLength={19}
              />

              <div style={S.row2}>
                <div style={{ flex: 1 }}>
                  <label style={S.label}>Expiry</label>
                  <input style={S.input} placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} maxLength={5} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={S.label}>CVV</label>
                  <input style={S.input} placeholder="•••" type="password" value={cvv} onChange={(e) => setCvv(e.target.value)} maxLength={3} />
                </div>
              </div>
            </>
          )}

          {method === "📱 UPI" && (
            <>
              <label style={S.label}>UPI ID</label>
              <input style={S.input} placeholder="yourname@upi" value={upi} onChange={(e) => setUpi(e.target.value)} />
            </>
          )}

          {method === "🏦 Net Banking" && (
            <div style={S.infoBox}>You will be redirected to your bank's portal after confirming.</div>
          )}

          {method === "💵 Cash on Pickup" && (
            <div style={S.infoBox}>
              Pay ₹{booking.grandTotal} in cash at the time of bike pickup at {booking.pickupLocation}.
            </div>
          )}
        </div>

        <div style={{ ...S.card, ...S.summaryCard }}>
          <div style={S.sectionTitle}>Order Summary</div>
          <div style={S.summaryRow}><span>Bike</span><span>{booking.bike?.img} {booking.bike?.name}</span></div>
          <div style={S.summaryRow}><span>Duration</span><span>{booking.days} day(s)</span></div>
          <div style={S.summaryRow}><span>Start Date</span><span>{booking.startDate}</span></div>
          <div style={S.summaryRow}><span>End Date</span><span>{booking.endDate}</span></div>
          <div style={S.summaryRow}><span>Pickup</span><span>{booking.pickupLocation}</span></div>
          <div style={S.summaryRow}><span>Subtotal</span><span>₹{booking.subtotal}</span></div>
          <div style={S.summaryRow}><span>GST (18%)</span><span>₹{booking.gst}</span></div>
          <div style={S.summaryTotal}><span>Total</span><span style={{ color: C.accent }}>₹{booking.grandTotal}</span></div>

          <button style={S.payBtn} onClick={handlePay} disabled={loading}>
            {loading ? "Processing... ⏳" : `Pay ₹${booking.grandTotal} →`}
          </button>
          <p style={S.secureNote}>🔒 Secure Payment</p>
        </div>
      </div>
    </div>
  );
}