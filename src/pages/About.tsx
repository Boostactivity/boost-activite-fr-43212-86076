import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Target, Users, Lightbulb } from "lucide-react";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <main className="min-h-screen">
        {/* Hero */}
        <section className="py-20 text-center px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              À propos de <span className="text-gradient">Boost Activity</span>
            </h1>
            <p className="text-lg text-slate-600">
              Une agence fondée sur une conviction : le marketing digital doit être accessible à tous les entrepreneurs.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 border-border shadow-soft">
              <h2 className="text-2xl font-bold mb-6">L'histoire du fondateur</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  <strong className="text-slate-800">Adel Maghrabi</strong> a fondé Boost Activity en 2022
                  avec une conviction simple : le marketing digital ne devrait pas être réservé aux grandes entreprises.
                </p>
                <p>
                  Ancien cadre dans l'industrie automobile, il a vu trop de PME et d'entrepreneurs passer à côté
                  du digital par manque d'accompagnement adapté. Boost Activity est née pour combler ce fossé —
                  des stratégies concrètes, des résultats mesurables, et un accompagnement humain.
                </p>
                <p>
                  Pas de jargon, pas de promesses vides. Des actions et des résultats.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Values */}
        <section className="pb-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Nos valeurs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "Résultats mesurables",
                  description: "Chaque action est pilotée par les données. Nous mesurons, ajustons et optimisons en continu pour maximiser votre ROI.",
                },
                {
                  icon: Users,
                  title: "Accompagnement humain",
                  description: "Un interlocuteur dédié qui comprend vos enjeux. Disponible, réactif, et transparent sur les résultats.",
                },
                {
                  icon: Lightbulb,
                  title: "Pragmatisme",
                  description: "Nous privilégions les actions concrètes aux stratégies théoriques. Ce qui compte, c'est ce qui marche pour vous.",
                },
              ].map((value, index) => (
                <Card
                  key={index}
                  className="p-8 text-center border-border hover:shadow-medium transition-smooth animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-secondary mb-6 shadow-soft">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 gradient-hero">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-slate-600">Entreprises accompagnées</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">x3</div>
                <div className="text-slate-600">ROI moyen sur les campagnes</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-slate-600">Satisfaction client</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto text-center px-4">
            <h2 className="text-3xl font-bold mb-4">Envie de travailler ensemble ?</h2>
            <p className="text-lg text-slate-600 mb-8">
              Discutons de votre projet et trouvons la meilleure stratégie pour votre activité.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-smooth shadow-medium"
            >
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
