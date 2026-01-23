import Image from "next/image";
import { fetchResumeFromStrapi, buildAvatarUrl } from "@/services/strapi";

export default async function Home() {
  // Récupérer les données du resume depuis Strapi
  const resume = await fetchResumeFromStrapi();
  const data = resume?.data;
  const avatarUrl = data?.avatar?.url ? buildAvatarUrl(data.avatar.url) : null;
  
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-12 flex items-start gap-6">
          <Image
            src={avatarUrl || "/resume-pic-CK.png"}
            alt={data?.fullName ?? "Clark Kent"}
            width={128}
            height={128}
            className="rounded-full shadow-lg object-cover flex-shrink-0"
            priority
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{data?.fullName ?? "Clark Kent"}</h1>
            <p className="text-xl text-gray-600">{data?.jobTitle ?? "Journaliste d'investigation"}</p>
            <p className="text-gray-500 mt-1">📍 {data?.location ?? "Metropolis"}</p>
          </div>
        </header>

        {/* À propos */}
        <section className="mb-12 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">À propos</h2>
          <p className="text-gray-700 leading-relaxed">
            {data?.about ?? `Journaliste passionné par la vérité et la justice, je me consacre à informer le public 
            sur les enjeux qui façonnent notre société. Mon travail au Daily Planet me permet de 
            couvrir les événements majeurs de Metropolis et au-delà, avec un engagement constant 
            envers l'intégrité journalistique.`}
          </p>
        </section>

        {/* Compétences */}
        {data?.skills && data.skills.length > 0 && (
          <section className="mb-12 bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Compétences</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {data.skills.map((category) => (
                <div key={category.id}>
                  <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                  {category.items && category.items.length > 0 && (
                    <ul className="text-gray-700 space-y-1">
                      {category.items.map((item) => (
                        <li key={item.id}>
                          • {item.name}
                          {item.level && <span className="text-gray-500"> ({item.level})</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Expériences */}
        {data?.experiences && data.experiences.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Expériences</h2>
            
            <div className="space-y-6">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{exp.role}</h3>
                  <p className="text-gray-600 mb-1">{exp.company}</p>
                  <p className="text-gray-500 text-sm mb-2">{exp.period}</p>
                  {exp.description && (
                    <p className="text-gray-700">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Études */}
        {data?.education && data.education.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Études</h2>
            
            <div className="space-y-6">
              {data.education.map((edu) => (
                <div key={edu.id} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-gray-600 mb-1">{edu.degree}</p>
                  <p className="text-gray-500 text-sm">{edu.period}</p>
                  {edu.description && (
                    <p className="text-gray-700 mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projets */}
        {data?.projects && data.projects.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Projets notables</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {data.projects.map((category) => (
                <div key={category.id} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                  {category.items && category.items.length > 0 && (
                    <ul className="text-gray-700 space-y-2">
                      {category.items.map((item) => (
                        <li key={item.id}>
                          • {item.name}
                          {item.description && (
                            <span className="block text-sm text-gray-600 ml-4 mt-1">{item.description}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
