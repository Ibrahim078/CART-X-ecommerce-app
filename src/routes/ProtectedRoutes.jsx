import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children }) => {
  const user = useSelector((state) => state.auth.user);

  // Wait until Redux loads auth state from localStorage
  if (user === undefined) return null; // or a loading spinner

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoutes;
