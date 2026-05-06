import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AuthRedirect({ children }) {
  const { user, isReady } = useAuth();

  if (!isReady) {
    return <div className="loading-screen">Preparing secure sign in...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default AuthRedirect;
