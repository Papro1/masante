import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-blue-800 text-white pt-10 pb-6">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* À propos */}
        <div>
          <h4 className="text-2xl font-semibold mb-4">À propos</h4>
          <p className="text-sm text-gray-200">
            Ma Santé est une plateforme numérique dédiée à améliorer l’accès aux soins et à simplifier la gestion de votre santé au quotidien.
          </p>
        </div>

        {/* Liens utiles */}
        <div>
          <h4 className="text-2xl font-semibold mb-4">Liens utiles</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li><a href="/" className="hover:underline">Accueil</a></li>
            <li><a href="/services" className="hover:underline">Nos services</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
            <li><a href="/confidentialite" className="hover:underline">Politique de confidentialité</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-2xl font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-200">
            <li className="flex items-center gap-2">
              <FaPhone /> +257 61 00 00 00
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> contact@masante.bi
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> Bujumbura, Burundi
            </li>
          </ul>
        </div>
      </div>

      {/* Réseaux sociaux + copyright */}
      <div className="mt-10 border-t border-blue-600 pt-6 text-center text-sm text-gray-300">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-white"><FaFacebook size={20} /></a>
          <a href="#" className="hover:text-white"><FaTwitter size={20} /></a>
          <a href="#" className="hover:text-white"><FaInstagram size={20} /></a>
        </div>
        <p>© {new Date().getFullYear()} Ma Santé. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
