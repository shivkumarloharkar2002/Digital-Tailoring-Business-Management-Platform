import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export const ProtectedRoute = ({ children, role }) => {
    const user = JSON.parse(localStorage.getItem('user'));  // ithun te check krt data ahe ka getItem madhey key deto ki barobar pahije
    const location = useLocation();

    if (!user) {
        return <Navigate to="/" state={{ from: location }} />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/home" replace />;
    }

    return children ? children : <Outlet />;
};
