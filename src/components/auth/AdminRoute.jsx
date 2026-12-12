import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminRoute({ children }) {
  const { cliente, loading } = useAuth();

  if (loading) return null;

  if (!cliente || !cliente.is_admin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
