import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import {
  Megaphone,
  MessageSquare,
  Globe,
  GraduationCap,
  UtensilsCrossed,
} from "lucide-react";
import Footer from "../components/Footer";

const services = [
  {
    icon: Megaphone,
    title: "Publicité digitale",
    subtitle: "Google Ads, Meta Ads, TikTok Ads",
    description:
      "Campagnes publicitaires orientées ROI sur Google, Facebook, Instagram et TikTok. Retargeting, analytics et optimisation continue pour maximiser chaque euro investi.",
    features: ["Google Ads & Shopping", "Meta Ads (Facebook & Instagram)", "TikTok Ads", "Retargeting & remarketing", "Rapports de performance"],
  },
  {
    icon: MessageSquare,
    title: "Gestion des réseaux sociaux",
    subtitle: "Contenu, community management, croissance",
    description:
      "Création de contenu engageant, storytelling de marque, community management et stratégies de croissance organique pour développer votre audience.",
    features: ["Stratégie de contenu", "Création de visuels et vidéos", "Community management", "Calendrier éditorial", "Rapports mensuels"],
  },
  {
    icon: Globe,
    title: "Création de sites web",
    subtitle: "Sites vitrine, e-commerce, landing pages",
    description:
      "Sites web modernes, rapides et optimisés pour la conversion. Du site vitrine au e-commerce, en passant par les landing pages de campagnes.",
    features: ["Sites vitrine professionnels", "E-commerce", "Landing pages optimisées", "Responsive mobile-first", "Optimisation SEO"],
  },
  {
    icon: UtensilsCrossed,
    title: "DropEats",
    subtitle: "Revenus additionnels pour restaurants",
    description:
      "Création de marques virtuelles pour générer des revenus supplémentaires via Uber Eats, Deliveroo et les plateformes de livraison. Aucun nouvel employé ni matériel requis.",
    features: ["Création de marques virtuelles", "Optimisation des menus", "Gestion des plateformes", "Photos & descriptions", "Accompagnement complet"],
  },
  {
    icon: GraduationCap,
    title: "Formation marketing digital",
    subtitle: "Rendre les entrepreneurs autonomes",
    description:
      "Formations personnalisées pour entrepreneurs et équipes : publicité digitale, réseaux sociaux, création de site, branding. Devenez autonome dans le digital.",
    features: ["Formations sur-mesure", "Publicité digitale", "Réseaux sociaux", "Création de contenu", "Suivi post-formation"],
  },
];

export default function Services() {
  return (
    <>
      <main className="min-h-screen">
        {/* Hero */}
        <section className="py-20 text-center px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              Nos <span className="text-gradient">Services</span>
            </h1>
            <p className="text-lg text-slate-600">
              Des solutions complètes pour développer votre présence digitale et
              générer des résultats concrets. Chaque service est adapté à vos
              objectifs et votre budget.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="pb-24 px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-8 md:p-10 border-border hover:shadow-medium transition-smooth animate-fade-in-up"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl gradient-secondary flex items-center justify-center shadow-soft">
                        <service.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">{service.title}</h2>
                        <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3 text-sm uppercase tracking-wide text-slate-500">
                      Inclus
                    </h3>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 gradient-hero">
          <div className="max-w-3xl mx-auto text-center px-4">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à booster votre activité ?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Discutons de votre projet et trouvons la solution adaptée à vos besoins.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-smooth shadow-medium"
            >
              Demander un audit gratuit
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
