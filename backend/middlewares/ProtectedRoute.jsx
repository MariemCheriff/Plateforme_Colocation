import React from 'react';
import { Navigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';

const ProtectedRoute = ({ children }) => {
    const [cookies] = useCookies(['token']); 

    if (!cookies.token) {
        alert("please login first! ")
        return <Navigate to="/login" replace/>;
    }

    return children;
};

export default ProtectedRoute;