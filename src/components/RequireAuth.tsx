import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface RequireAuthProps {
  children?: React.ReactNode;
  ownerOnly?: boolean;
}

/** Redirects to /login if not authenticated; if ownerOnly, redirects non-owners to /dashboard. */
export function RequireAuth({ children, ownerOnly }: RequireAuthProps) {
  const { isAuthenticated, isOwner } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (ownerOnly && !isOwner) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children ?? null}</>;
}
