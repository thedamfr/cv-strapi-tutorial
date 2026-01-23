import Image from "next/image";
import { fetchResumeFromStrapi, buildAvatarUrl } from "@/services/strapi";

export default async function Home() {
  // Récupérer les données du resume depuis Strapi
  const resume = await fetchResumeFromStrapi();
  const avatarUrl = resume?.data?.avatar?.url ? buildAvatarUrl(resume.data.avatar.url) : null;
  const fullName = resume?.data?.fullName;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-12 flex items-start gap-6">
          <Image
            src={avatarUrl || "/resume-pic-CK.png"}
            alt="Clark Kent"
            width={128}
            height={128}
            className="rounded-full shadow-lg object-cover flex-shrink-0"
            priority
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{fullName ?? "Clark Kent"}</h1>
            <p className="text-xl text-gray-600">Journaliste d'investigation</p>
            <p className="text-gray-500 mt-1">📍 Metropolis</p>
          </div>
        </header>

        {/* À propos */}
        <section className="mb-12 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">À propos</h2>
          <p className="text-gray-700 leading-relaxed">
            Journaliste passionné par la vérité et la justice, je me consacre à informer le public 
            sur les enjeux qui façonnent notre société. Mon travail au Daily Planet me permet de 
            couvrir les événements majeurs de Metropolis et au-delà, avec un engagement constant 
            envers l'intégrité journalistique.
          </p>
        </section>

        {/* Compétences */}
        <section className="mb-12 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Compétences</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Journalisme</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Rédaction et édition d'articles</li>
                <li>• Investigation et vérification des faits</li>
                <li>• Interviews et reportages sur le terrain</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Compétences techniques</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Recherche documentaire approfondie</li>
                <li>• Analyse de données et sources</li>
                <li>• Photographie et documentation visuelle</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Langues</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Anglais (langue maternelle)</li>
                <li>• Espagnol (courant)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Qualités professionnelles</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Rapidité d'exécution</li>
                <li>• Sens de l'éthique</li>
                <li>• Travail sous pression</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Expériences */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Expériences</h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900">Journaliste Senior</h3>
              <p className="text-gray-600 mb-1">Daily Planet · Metropolis</p>
              <p className="text-gray-500 text-sm mb-2">2015 - Présent</p>
              <p className="text-gray-700">
                Rédaction d'articles d'investigation sur les affaires politiques, économiques et sociales. 
                Couverture des événements majeurs de la ville et interviews de personnalités publiques.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900">Investigations indépendantes</h3>
              <p className="text-gray-600 mb-1">Projets personnels</p>
              <p className="text-gray-500 text-sm mb-2">2018 - Présent</p>
              <p className="text-gray-700">
                Recherches approfondies sur la corruption, les scandales corporatifs et les injustices sociales. 
                Publication d'enquêtes exclusives révélant des vérités cachées au grand public.
              </p>
            </div>
          </div>
        </section>

        {/* Études */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Études</h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900">École de journalisme de Smallville</h3>
              <p className="text-gray-600 mb-1">Master en Journalisme d'investigation</p>
              <p className="text-gray-500 text-sm">2011 - 2013</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900">Lycée de Smallville</h3>
              <p className="text-gray-600 mb-1">Baccalauréat général</p>
              <p className="text-gray-500 text-sm">2007 - 2011</p>
            </div>
          </div>
        </section>

        {/* Projets */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Projets notables</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Articles d'investigation</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Enquête sur LexCorp et ses pratiques douteuses</li>
                <li>• Série sur la criminalité organisée à Metropolis</li>
                <li>• Reportage sur les héros anonymes de la ville</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Dossiers spéciaux</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Impact des nouvelles technologies sur la société</li>
                <li>• Portraits des citoyens qui changent Metropolis</li>
                <li>• Analyse des politiques urbaines et leurs conséquences</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
