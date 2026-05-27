import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const RoleAdmin: React.FC = () => {

  const { auth, loading } = useAuth();

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (auth && auth.role.role !== 'ADMIN') {
    return <Navigate to="/home" replace />;
  }

  return (
    <Outlet />
  )

};

export default RoleAdmin;
