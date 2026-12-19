import { Mail } from "lucide-react";
import Image from "next/image";

// Page de fin d'activité. Autonome : textes inclus ici, aucun autre fichier modifié.
const content = {
  fr: {
    title: "Merci pour tous ces chemins parcourus ensemble",
    retirement:
      "Heidi, Shoki et Sherpa Berclaz ont décidé de prendre une retraite bien méritée. Nous ne proposons désormais plus de randonnées ni de sorties guidées.",
    memories:
      "Des levers de soleil dans les alpages aux fondues au sommet, nous garderons de beaux souvenirs de ces moments partagés. Merci à toutes celles et ceux qui ont marché avec nous et nous ont fait confiance pour leur faire découvrir le Valais.",
    takeoverTitle: "Envie de reprendre Beeheidi ?",
    takeover:
      "Nous sommes ouverts à une reprise de l’activité, y compris du site internet. Si vous souhaitez faire vivre Beeheidi à votre tour, écrivez-nous à info@beeheidi.ch. Nous serons heureux d’en discuter avec vous.",
    signature: "L’équipe Beeheidi",
  },
  en: {
    title: "Thank you for all the paths we have walked together",
    retirement:
      "Heidi, Shoki and Sherpa Berclaz have decided to take a well-earned retirement. We no longer offer hikes or guided outings.",
    memories:
      "From sunrises over the alpine pastures to fondues at the summit, we will keep fond memories of these shared moments. Thank you to everyone who walked with us and trusted us to show them the Valais.",
    takeoverTitle: "Would you like to take over Beeheidi?",
    takeover:
      "We are open to someone taking over the business, including the website. If you would like to bring Beeheidi to life in your turn, write to us at info@beeheidi.ch. We will be happy to discuss it with you.",
    signature: "The Beeheidi team",
  },
};

const EMAIL = "info@beeheidi.ch";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = content[locale] ?? content.fr;

  return {
    title: `Beeheidi – ${t.title}`,
    description: t.retirement,
  };
}

export default async function MerciPage({ params }) {
  const { locale } = await params;
  const t = content[locale] ?? content.fr;

  return (
    <main id="page-merci" className="min-h-screen bg-white text-anthracite">
      {/* Masque le menu et le pied de page du site, sur cette page uniquement */}
      <style>{`
        body:has(#page-merci) > div:has(> header),
        body:has(#page-merci) > div[aria-hidden="true"],
        body:has(#page-merci) > footer,
        body:has(#page-merci) > [role="dialog"] { display: none; }
      `}</style>

      <section className="relative h-[60vh] min-h-[380px] w-full">
        <Image
          src="/images/accueil/2020BeeheidiRandonnevalais.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <Image
            src="/images/logo/logo.svg"
            alt="Beeheidi"
            width={400}
            height={200}
            className="mb-8 h-auto w-56 md:w-72"
          />
          <h1 className="max-w-3xl text-balance text-3xl font-light leading-snug text-white md:text-4xl">
            {t.title}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-6 py-16 text-center md:py-24">
        <p className="text-lg font-light leading-relaxed md:text-xl">
          {t.retirement}
        </p>
        <p className="mt-6 font-light leading-relaxed">{t.memories}</p>

        <section className="mt-14 rounded-2xl px-6 py-10 shadow-card md:px-12">
          <h2 className="text-2xl font-light md:text-3xl">{t.takeoverTitle}</h2>
          <p className="mt-4 font-light leading-relaxed">{t.takeover}</p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-anthracite px-6 py-3 font-light transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-white"
          >
            <Mail size={18} />
            {EMAIL}
          </a>
        </section>

        <p className="mt-12 font-medium text-primary">{t.signature}</p>
      </div>
    </main>
  );
}
