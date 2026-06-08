import Footer from "../components/Footer";

export default function MentionsLegales() {
  return (
    <>
      <main className="min-h-screen py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-10">Mentions légales</h1>

          <div className="space-y-8 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Éditeur du site</h2>
              <p>
                <strong>Boost Activity</strong><br />
                Fondateur : Adel Maghrabi<br />
                Adresse : Carrières-sur-Seine, Île-de-France, France<br />
                Email : contact@boostactivity.fr<br />
                SIRET : en cours d'immatriculation
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Hébergeur</h2>
              <p>
                <strong>Vercel Inc.</strong><br />
                340 S Lemon Ave #4133<br />
                Walnut, CA 91789, États-Unis<br />
                Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">vercel.com</a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Propriété intellectuelle</h2>
              <p>
                L'ensemble du contenu de ce site (textes, images, logos, éléments graphiques) est la propriété
                exclusive de Boost Activity, sauf mention contraire. Toute reproduction, représentation ou
                diffusion, même partielle, est interdite sans autorisation préalable écrite.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Responsabilité</h2>
              <p>
                Boost Activity met tout en œuvre pour assurer l'exactitude et la mise à jour des informations
                diffusées sur ce site. Toutefois, Boost Activity ne peut garantir l'exactitude, la précision
                ou l'exhaustivité des informations mises à disposition. En conséquence, Boost Activity décline
                toute responsabilité pour les imprécisions, inexactitudes ou omissions portant sur des
                informations disponibles sur ce site.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Crédits</h2>
              <p>
                Site conçu et développé par Boost Activity.<br />
                Police : Inter (Google Fonts).
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
