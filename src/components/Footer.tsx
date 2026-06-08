import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              Boost <span className="text-blue-400">Activity</span>
            </h3>
            <p className="text-slate-400 mb-4 max-w-md">
              Votre partenaire de croissance digitale. Stratégie, créativité et
              technologie pour booster votre activité en ligne.
            </p>
            <p className="text-slate-400 text-sm">
              Carrières-sur-Seine, Île-de-France
            </p>
            <p className="text-slate-400 text-sm mt-1">
              contact@boostactivity.fr
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-smooth">
                  Publicité digitale
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-smooth">
                  Réseaux sociaux
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-smooth">
                  Création de sites
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-smooth">
                  Formations
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition-smooth">
                  DropEats
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link to="/a-propos" className="hover:text-blue-400 transition-smooth">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-smooth">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/mentions-legales" className="hover:text-blue-400 transition-smooth">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="hover:text-blue-400 transition-smooth">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-700 text-center text-slate-500 text-sm">
          <p>&copy; {currentYear} Boost Activity. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
