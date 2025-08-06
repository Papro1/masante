import React from "react";

export default function Banner() {
  return (
    <section className="bg-blue-50 py-16" id="accueil">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-10">
        
        {/* Texte à gauche */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
            Restez connecté à votre santé
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            Ma Santé vous aide à ne plus jamais oublier vos rendez-vous médicaux ni vos médicaments.
            Simple, rapide et sécurisé.
          </p>
          <a
            href="/apropos"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg transition"
          >
            Découvrir le projet
          </a>
        </div>

        {/* Image à droite */}
        <div className="flex-1 flex justify-center">
          <img
            src="/healthcares.jpeg"
            alt="Santé et soins"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
