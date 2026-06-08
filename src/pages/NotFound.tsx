import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const NotFound = () => {
  return (
    <>
      <main className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-7xl font-extrabold text-blue-600 mb-4">404</h1>
          <h2 className="text-2xl font-bold mb-4 text-slate-800">Page introuvable</h2>
          <p className="text-slate-600 mb-8">
            La page que vous cherchez n'existe pas ou a été déplacée.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-smooth"
          >
            Retour à l'accueil
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
