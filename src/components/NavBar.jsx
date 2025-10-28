
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ShoppingCart, LogIn } from 'lucide-react';

export default function NavBar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-transparent py-4">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full btn-warm flex items-center justify-center text-white shadow">TB</div>
            <div className="text-lg font-semibold">TelBilling</div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="px-3 py-2 rounded-md text-sm soft-transition">Dashboard</Link>
          <Link to="/dial" className="px-3 py-2 rounded-md text-sm soft-transition">Dial</Link>
          <Link to="/calls" className="px-3 py-2 rounded-md text-sm soft-transition">Calls</Link>
          <Link to="/billing" className="px-3 py-2 rounded-md text-sm soft-transition">Billing</Link>
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-sm text-muted">{user.name || user.email}</div>
              <button onClick={() => logout()} className="px-3 py-2 rounded-md bg-red-100 text-red-700">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="px-4 py-2 rounded-md btn-warm flex items-center gap-2"><LogIn size={16}/>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
