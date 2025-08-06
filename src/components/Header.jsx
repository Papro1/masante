import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, Navigate } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md py-3 px-4 md:px-6 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/logo-masante.png"
            alt="Logo Ma Santé"
            className="h-12 w-12 object-contain"
          />
          <span className="text-xl font-bold text-blue-700">Ma Santé</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600">Accueil</Link>
          <Link to="/apropos" className="hover:text-blue-600">À propos</Link>
          <Link to="/mission" className="hover:text-blue-600">Mission</Link>
          <Link to="/fonctionnalites" className="hover:text-blue-600">Fonctionnalités</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-blue-700"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 py-3 space-y-2 shadow-md">
          <Link to="/" className="block hover:text-blue-600">Accueil</Link>
          <Link to="/apropos" className="block hover:text-blue-600">À propos</Link>
          <Link to="/mission" className="block hover:text-blue-600">Mission</Link>
          <Link to="/fonctionnalites" className="block hover:text-blue-600">Fonctionnalités</Link>
          <Link to="/contact" className="block hover:text-blue-600">Contact</Link>
        </div>
      )}
    </header>
  );
}
