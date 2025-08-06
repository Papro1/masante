import React from "react";

export default function Hero() {
  const features = [
    {
      image: "/calendar.webp",
      title: "Rappels de rendez-vous",
      description:
        "Recevez des notifications pour vos prochains rendez-vous médicaux, et ne ratez plus jamais une consultation.",
    },
    {
      image: "/treatment.webp",
      title: "Suivi des traitements",
      description:
        "Suivez vos prises de médicaments facilement avec un historique clair et des alertes intelligentes.",
    },
    {
      image: "/security.webp",
      title: "Sécurité assurée",
      description:
        "Vos données sont protégées avec un haut niveau de sécurité et de confidentialité.",
    },
  ];

  return (
    <section className="py-20 bg-white" id="fonctionnalites">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6">
          Pourquoi choisir Ma Santé ?
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-3xl mx-auto">
          L'application qui révolutionne la gestion de votre santé au quotidien, conçue pour vous simplifier la vie.
        </p>

        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center"
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="w-32 h-32 object-cover mb-4 rounded-full border-4 border-white shadow"
              />
              <h3 className="text-xl font-semibold text-blue-700 mb-2">{feature.title}</h3>
              <p className="text-gray-700 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
