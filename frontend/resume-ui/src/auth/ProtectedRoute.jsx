import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }) {
  const { token, authReady } = useAuth();

  // ✅ Don't redirect until auth initialization completes
  if (!authReady) {
    return <div style={{ padding: 40 }}>Loading…</div>;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}