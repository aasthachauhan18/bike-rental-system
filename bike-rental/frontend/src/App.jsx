import { useEffect, useState } from "react";
import HomePage from "./pages/auth/HomePage";
import AuthFlow from "./pages/auth/AuthFlow";
import ResetPassword from "./pages/auth/ResetPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import UserDashboard from "./pages/user/UserDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BookBike from "./pages/user/BookBike";
import PaymentPage from "./pages/user/PaymentPage";
import BookingStatus from "./pages/user/BookingStatus";

export default function App() {
  const getInitialScreen = () => {
    if (window.location.pathname.startsWith("/reset-password/")) {
      return "resetPassword";
    }

    const savedRole = localStorage.getItem("role");
    if (savedRole === "admin") return "admin";
    if (savedRole === "user") return "user";

    return "home";
  };

  const [screen, setScreen] = useState(getInitialScreen);
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [selectedBike, setSelectedBike] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.startsWith("/reset-password/")) {
        setScreen("resetPassword");
      } else {
        const savedRole = localStorage.getItem("role");
        if (savedRole === "admin") setScreen("admin");
        else if (savedRole === "user") setScreen("user");
        else setScreen("home");
      }
    };

    const openChangePassword = () => {
      setScreen("changePassword");
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("open-change-password", openChangePassword);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("open-change-password", openChangePassword);
    };
  }, []);

  const handleLoginSuccess = (userRole, email, name, fullUser) => {
    const finalUser = fullUser || { email, name, role: userRole };

    setRole(userRole);
    setUser(finalUser);

    localStorage.setItem("role", userRole);
    localStorage.setItem("user", JSON.stringify(finalUser));

    window.history.pushState({}, "", "/");
    setScreen(userRole === "admin" ? "admin" : "user");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    setRole("");
    setUser(null);
    setSelectedBike(null);
    setCurrentBooking(null);

    window.history.pushState({}, "", "/");
    setScreen("home");
  };

  if (screen === "home") {
    return <HomePage onStart={() => setScreen("auth")} />;
  }

  if (screen === "resetPassword") {
    return (
      <ResetPassword
        onBackToLogin={() => {
          window.history.pushState({}, "", "/");
          setScreen("auth");
        }}
      />
    );
  }

  if (screen === "changePassword") {
    return (
      <ChangePassword
        onBack={() => setScreen(role === "admin" ? "admin" : "user")}
      />
    );
  }

  if (screen === "auth") {
    return <AuthFlow onLoginSuccess={handleLoginSuccess} />;
  }

  if (screen === "user") {
    return (
      <UserDashboard
        user={user}
        onBook={(bike) => {
          setSelectedBike(bike);
          setScreen("book");
        }}
        onMyBookings={() => setScreen("bookings")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "book") {
    return (
      <BookBike
        bike={selectedBike}
        onBack={() => setScreen("user")}
        onPay={(booking) => {
          setCurrentBooking(booking);
          setScreen("payment");
        }}
      />
    );
  }

  if (screen === "payment") {
    return (
      <PaymentPage
        booking={currentBooking}
        onBack={() => setScreen("book")}
        onSuccess={() => setScreen("bookings")}
      />
    );
  }

  if (screen === "bookings") {
    return (
      <BookingStatus
        user={user}
        onBack={() => setScreen("user")}
      />
    );
  }

  if (screen === "admin") {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  return <HomePage onStart={() => setScreen("auth")} />;
}