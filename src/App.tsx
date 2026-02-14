import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { PromptPage } from './components/PromptPage';
import { TeamPage } from './components/TeamPage';
import { RequireAuth } from './components/RequireAuth';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={<RequireAuth children={<Dashboard />} />}
        />
        <Route
          path="/prompt"
          element={<RequireAuth children={<PromptPage />} />}
        />
        <Route
          path="/team"
          element={<RequireAuth ownerOnly children={<TeamPage />} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}