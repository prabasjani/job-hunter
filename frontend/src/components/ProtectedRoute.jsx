import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const ProtectedRoute = ({ children, adminOnly = false, onboardingRequired = true }) => {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-6">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/dashboard" replace />;
  if (onboardingRequired && !user.onboardingCompleted) return <Navigate to="/onboarding" replace />;
  return children;
};

export default ProtectedRoute;
