import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * Wrap any route that requires an authenticated session.
 * Pass `role="doctor"` (or "patient") to also enforce the account type.
 *
 * Usage:
 *   <Route path="/doctor" element={
 *     <ProtectedRoute role="doctor" redirectTo="/login">
 *       <DoctorLayout />
 *     </ProtectedRoute>
 *   }>
 */
export default function ProtectedRoute({ children, role, redirectTo = "/login" }) {
  const { user, isAuthenticated, initializing } = useAuth();
  const location = useLocation();

  // Avoid a flash-redirect while we're still reading localStorage
  if (initializing) return null;

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  if (role && user?.role !== role) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }

  return children;
}
