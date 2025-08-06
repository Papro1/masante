import React from "react";

export default function MissionSection() {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
          Notre Mission
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-10">
          Chez <strong>MaSanté</strong>, notre mission est de révolutionner l’accès
          aux soins en rendant la santé plus accessible, plus efficace et plus
          humaine grâce à la technologie. Nous croyons en une santé connectée,
          préventive et centrée sur l’utilisateur.
        </p>

        <div className="grid gap-8 md:grid-cols-3 mt-12">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Accessibilité
            </h3>
            <p className="text-gray-600">
              Offrir des services de santé disponibles partout, même dans les zones
              reculées.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Simplicité
            </h3>
            <p className="text-gray-600">
              Proposer une plateforme intuitive et facile d’utilisation pour tous.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Innovation
            </h3>
            <p className="text-gray-600">
              Intégrer les dernières technologies pour améliorer le suivi médical.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
