// src/components/About.jsx

export default function About() {
  return (
    <section id="a-propos" className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image à gauche */}
        <div>
          <img
            src="/about-image.jpg"
            alt="À propos de MaSanté"
            className="rounded-xl object-cover w-full h-70 shadow-lg"
          />
        </div>

        {/* Texte à droite */}
        <div>
          <h2 className="text-4xl font-bold text-blue-800 mb-6">
            À propos de MaSanté
          </h2>
          <p className="text-gray-700 text-lg mb-4 leading-relaxed">
            MaSanté est une plateforme innovante dédiée à la gestion facile et rapide de votre santé. 
            Notre mission est de rendre les services médicaux plus accessibles à tous, grâce à une technologie 
            intuitive et sécurisée.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Avec MaSanté, vous pouvez prendre des rendez-vous, suivre vos traitements, gérer vos informations médicales 
            et bien plus encore — le tout depuis votre téléphone ou ordinateur.
          </p>
        </div>
      </div>
    </section>
  );
}
