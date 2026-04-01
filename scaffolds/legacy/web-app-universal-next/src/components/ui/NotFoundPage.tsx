import Link from 'next/link';

interface NotFoundPageProps {
  type: 'forest' | 'project' | 'organization' | 'event' | 'article';
}

export default function NotFoundPage({ type }: NotFoundPageProps) {
  const getEntityName = () => {
    switch (type) {
      case 'forest':
        return 'Bosc';
      case 'project':
        return 'Projecte';
      case 'organization':
        return 'Organització';
      case 'event':
        return 'Esdeveniment';
      case 'article':
        return 'Article';
      default:
        return 'Element';
    }
  };

  const getEntityNamePlural = () => {
    switch (type) {
      case 'forest':
        return 'boscos';
      case 'project':
        return 'projectes';
      case 'organization':
        return 'organitzacions';
      case 'event':
        return 'esdeveniments';
      case 'article':
        return 'articles';
      default:
        return 'elements';
    }
  };

  const getEntityPath = () => {
    switch (type) {
      case 'forest':
        return '/forests';
      case 'project':
        return '/projects';
      case 'organization':
        return '/organizations';
      case 'event':
        return '/events';
      case 'article':
        return '/blog';
      default:
        return '/';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <div className="mx-auto h-24 w-24 text-gray-400">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
            </svg>
          </div>
        </div>
        
        <h1 className="text-2xl font-whyte-inktrap text-gray-900 mb-4">
          {getEntityName()} no trobat
        </h1>
        
        <p className="text-gray-600 font-format-grotesk mb-8">
          El {getEntityName().toLowerCase()} que estàs buscant no existeix o ha estat eliminat.
        </p>
        
        <div className="space-y-4">
          <Link
            href={getEntityPath()}
            className="inline-block w-full btn-primary"
          >
            Veure tots els {getEntityNamePlural()}
          </Link>
          
          <Link
            href="/"
            className="inline-block w-full bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-format-grotesk-fett hover:bg-gray-50 transition-colors"
          >
            Tornar a l'inici
          </Link>
        </div>
      </div>
    </div>
  );
}
