import Footer from "../components/Footer";

export default function Confidentialite() {
  return (
    <>
      <main className="min-h-screen py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-10">Politique de confidentialité</h1>

          <div className="space-y-8 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Introduction</h2>
              <p>
                La présente politique de confidentialité décrit comment Boost Activity collecte,
                utilise et protège les informations personnelles que vous nous communiquez via
                notre site web boostactivity.fr.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Données collectées</h2>
              <p>
                Nous collectons uniquement les données que vous nous transmettez volontairement
                via le formulaire de contact :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone (facultatif)</li>
                <li>Contenu de votre message</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Utilisation des données</h2>
              <p>
                Les données collectées sont utilisées uniquement pour répondre à vos demandes
                de contact et vous fournir des informations sur nos services. Elles ne sont
                jamais vendues, louées ou partagées avec des tiers à des fins commerciales.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Cookies</h2>
              <p>
                Ce site n'utilise pas de cookies tiers ni de cookies de suivi publicitaire.
                Aucun outil de tracking tiers n'est installé sur ce site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Hébergement des données</h2>
              <p>
                Le site est hébergé par Vercel Inc. (États-Unis). Les données transmises via
                le formulaire de contact sont envoyées directement par email et ne sont pas
                stockées sur un serveur tiers.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Vos droits (RGPD)</h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous
                disposez des droits suivants :
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Droit d'accès à vos données personnelles</li>
                <li>Droit de rectification de vos données</li>
                <li>Droit à l'effacement de vos données</li>
                <li>Droit à la portabilité de vos données</li>
                <li>Droit d'opposition au traitement de vos données</li>
              </ul>
              <p className="mt-3">
                Pour exercer ces droits, contactez-nous à l'adresse :{" "}
                <a href="mailto:contact@boostactivity.fr" className="text-blue-600 hover:underline">
                  contact@boostactivity.fr
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Modification de cette politique</h2>
              <p>
                Boost Activity se réserve le droit de modifier cette politique de confidentialité
                à tout moment. La version en vigueur est celle accessible sur cette page.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Dernière mise à jour : avril 2026
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
