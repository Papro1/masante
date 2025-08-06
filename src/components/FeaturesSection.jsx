// components/FeaturesSection.jsx
import { FaLock, FaMobileAlt, FaMoneyCheckAlt } from "react-icons/fa";
import { MdSupportAgent } from "react-icons/md";

export default function FeaturesSection() {
  const features = [
    {
      icon: <FaLock size={40} />,
      title: "Sécurité maximale",
      desc: "Toutes vos transactions sont protégées avec une technologie de cryptage avancée.",
    },
    {
      icon: <FaMobileAlt size={40} />,
      title: "Accessibilité mobile",
      desc: "Accédez à nos services facilement depuis votre téléphone ou tablette.",
    },
    {
      icon: <FaMoneyCheckAlt size={40} />,
      title: "Paiements rapides",
      desc: "Effectuez et recevez des paiements instantanément, sans attente.",
    },
    {
      icon: <MdSupportAgent size={40} />,
      title: "Support 24/7",
      desc: "Notre équipe d’assistance est toujours disponible pour vous aider à tout moment.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-slate-100 dark:bg-slate-800" id="fonctionnalites">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-blue-800 dark:text-blue-300 mb-4">Nos Fonctionnalités</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12">
          Découvrez les services puissants qui rendent notre plateforme unique.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow hover:shadow-xl transition duration-300"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
