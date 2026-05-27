import React from "react";
import './Authentificated.css'
import { useAuth } from "../../hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";

const Authentificated: React.FC= () => {
    const { auth, loading } = useAuth();

    console.log("Authentificated - auth:", auth);

    if (loading) {
        return <div>Chargement...</div>;
    }

    if (auth === null) {
        return <Navigate to="/login" replace />;
    }

    return (
        <Outlet />
    )
}

export default Authentificated