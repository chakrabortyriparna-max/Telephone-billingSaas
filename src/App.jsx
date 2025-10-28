import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { CallsProvider } from "./context/CallsContext";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import FloatingCTA from "./components/FloatingCTA";
import { useNavigate } from 'react-router-dom';
import ParticlesBG from './components/ParticlesBG';

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DialPhone from "./pages/DialPhone";
import CallHistory from "./pages/CallHistory";
import Billing from "./pages/Billing";
import AdminPanel from "./pages/AdminPanel";
import Landing from "./pages/Landing";

export default function App() {
  const navigate = useNavigate();

  return (
    <AuthProvider>
      <CallsProvider>
        <div className="min-h-screen animated-gradient app-container relative overflow-hidden">
          {/* ambient blobs */}
          <div className="blob blob--one" aria-hidden />
          <div className="blob blob--two" aria-hidden />
          {/* subtle particle layer */}
          <ParticlesBG density={0.36} color="var(--ambient-glow)" speed={0.6} />
          <NavBar />
          <main className="p-4 max-w-6xl mx-auto">
            <AnimatedRoutes />
          </main>
          {/* global floating CTA */}
          <FloatingCTA onClick={() => navigate('/login')} />
        </div>
      </CallsProvider>
    </AuthProvider>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/dashboard" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
        <Route path="/dial" element={<ProtectedRoute><PageWrapper><DialPhone /></PageWrapper></ProtectedRoute>} />
        <Route path="/calls" element={<ProtectedRoute><PageWrapper><CallHistory /></PageWrapper></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><PageWrapper><Billing /></PageWrapper></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminRequired><PageWrapper><AdminPanel /></PageWrapper></ProtectedRoute>} />
        <Route path="*" element={<PageWrapper><div>Page not found</div></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function PageWrapper({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.36 }}>
      {children}
    </motion.div>
  );
}
