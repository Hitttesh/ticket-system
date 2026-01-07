import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import UserTicketsPage from "../pages/UserTicketsPage";
import TicketDetailPage from "../pages/TicketDetailPage";
import AdminDashboard from "../pages/AdminDashboard";

import ProtectedRoute from "../components/common/ProtectedRoute";
import Navbar from "../components/layout/Navbar";
import ChatTicketWidget from "../components/ChatTicketWidget";

/* -------------------------
   Layouts
------------------------- */

// Auth layout → NO navbar, NO chatbot
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      {children}
    </div>
  );
};

// App layout → Navbar + chatbot
const AppLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <ChatTicketWidget />
    </>
  );
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ROUTES ================= */}
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />

        <Route
          path="/register"
          element={
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          }
        />

        {/* ================= PROTECTED APP ROUTES ================= */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Navigate to="/tickets" />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <ProtectedRoute>
              <AppLayout>
                <UserTicketsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets/:ticketId"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TicketDetailPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ROUTES ================= */}
        <Route
          path="/admin/tickets"
          element={
            <ProtectedRoute>
              <AppLayout>
                <AdminDashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
