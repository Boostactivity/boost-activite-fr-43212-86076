import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 md:py-32 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight animate-fade-in-up">
        Boostez votre activité avec le{" "}
        <span className="text-gradient">marketing digital</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "100ms" }}>
        Publicité digitale, réseaux sociaux, création de sites web et DropEats pour les restaurants.
        Des stratégies concrètes, des résultats mesurables.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
        <Link
          to="/services"
          className="px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-smooth shadow-medium"
        >
          Découvrir nos services
        </Link>
        <Link
          to="/contact"
          className="px-8 py-4 rounded-xl border border-slate-300 font-semibold hover:border-blue-600 hover:text-blue-600 transition-smooth"
        >
          Demander un audit gratuit
        </Link>
      </div>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "300ms" }}>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">50+</div>
          <div className="text-sm text-slate-500 mt-1">Entreprises accompagnées</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">x3</div>
          <div className="text-sm text-slate-500 mt-1">ROI moyen sur les campagnes</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">98%</div>
          <div className="text-sm text-slate-500 mt-1">Satisfaction client</div>
        </div>
      </div>
    </section>
  );
}
