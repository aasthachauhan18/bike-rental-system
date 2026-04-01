const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getToken = () => localStorage.getItem("token");

export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();

  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const authAPI = {
  register: (body) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  login: (body) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  forgotPassword: (body) =>
    apiRequest("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  resetPassword: (token, body) =>
    apiRequest(`/auth/reset-password/${token}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  changePassword: (body) =>
    apiRequest("/auth/change-password", {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  profile: () => apiRequest("/auth/profile"),
};

export const bikeAPI = {
  getBikes: (params = "") => apiRequest(`/bikes${params}`),
  createBike: (body) =>
    apiRequest("/bikes", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  updateBike: (id, body) =>
    apiRequest(`/bikes/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  deleteBike: (id) =>
    apiRequest(`/bikes/${id}`, {
      method: "DELETE",
    }),
};

export const bookingAPI = {
  createBooking: (body) =>
    apiRequest("/bookings", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  myBookings: () => apiRequest("/bookings/my"),

  cancelBooking: (bookingId) =>
    apiRequest(`/bookings/${bookingId}/cancel`, {
      method: "PATCH",
    }),

  allBookings: (params = "") => apiRequest(`/bookings/admin/all${params}`),

  pendingBookings: () => apiRequest("/bookings/admin/pending"),

  approveBooking: (bookingId) =>
    apiRequest(`/bookings/admin/${bookingId}/approve`, {
      method: "PATCH",
    }),

  rejectBooking: (bookingId) =>
    apiRequest(`/bookings/admin/${bookingId}/reject`, {
      method: "PATCH",
    }),
};

export const paymentAPI = {
  createPayment: (body) =>
    apiRequest("/payments", {
      method: "POST",
      body: JSON.stringify(body),
    }),
};

export const adminAPI = {
  overview: () => apiRequest("/admin/overview"),

  users: (params = "") => apiRequest(`/admin/users${params}`),

  updateUserStatus: (id, body) =>
    apiRequest(`/admin/users/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
};