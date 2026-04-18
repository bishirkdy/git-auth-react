import React, { useContext } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { getUser } = useContext(AuthContext);
  const user = getUser();
  return user  ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
