import React from "react";

export default function InfoSection() {
  const sections = [
    {
      title: "Un suivi médical simplifié",
      description:
        "Grâce à Ma Santé, gérez tous vos rendez-vous, ordonnances et rappels en un seul endroit. L'application vous accompagne à chaque étape de votre parcours de soin.",
      img: "/followup.jpg",
      reverse: false,
    },
    {
      title: "Des alertes intelligentes",
      description:
        "Recevez des rappels personnalisés pour vos médicaments, bilans de santé et visites médicales. Ne manquez plus jamais un traitement.",
      img: "/alerts.jpeg",
      reverse: true,
    },
    {
      title: "Un carnet de santé numérique",
      description:
        "Stockez vos résultats d'examens, documents médicaux et prescriptions en toute sécurité. Accédez-y où que vous soyez, quand vous en avez besoin.",
      img: "/digitalhealth.jpg",
      reverse: false,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 space-y-20">
        {sections.map((section, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center ${
              section.reverse ? "md:flex-row-reverse" : ""
            } gap-10`}
          >
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={section.img}
                alt={section.title}
                className="rounded-2xl shadow-lg object-cover w-full h-64 md:h-96"
              />
            </div>

            {/* Texte */}
            <div className="md:w-1/2 text-center md:text-left">
              <h3 className="text-3xl font-bold text-blue-800 mb-4">
                {section.title}
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                {section.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
