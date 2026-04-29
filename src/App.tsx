import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { AuthProvider } from "./hooks/useAuth";
import { MainLayout } from "./components/layout/MainLayout";
import { LoginPage } from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Contracts from "./pages/Contracts";
import Finances from "./pages/Finances";
import Templates from "./pages/Templates";
import SignaturePage from "./pages/SignaturePage";
import Clients from "./pages/Clients";
import Agenda from "./pages/Agenda";
import Settings from "./pages/Settings";
import NotificationsPage from "./pages/NotificationsPage";

// Wrapper component for protected routes
function ProtectedRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <MainLayout />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sign/:hash" element={<SignaturePage />} />

          <Route element={<ProtectedRoutes />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/finances" element={<Finances />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
