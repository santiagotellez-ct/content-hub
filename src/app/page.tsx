import Link from 'next/link';
import { insforge } from '@/lib/insforge';

export const revalidate = 0; // Ensures fresh data for now

export default async function Home() {
  // Fetch articles from InsForge
  const { data: articles, error } = await insforge.database
    .from('articles')
    .select('*')
    .order('fecha_publicacion', { ascending: false });

  if (error) {
    console.error('Error fetching articles:', error);
  }

  return (
    <div className="space-y-12">
      <header className="mb-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Últimas Publicaciones
        </h1>
        <p className="text-xl text-white/60 font-light">
          Explora los artículos, guías y contenido más reciente.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {(!articles || articles.length === 0) && (
          <p className="text-white/40">No hay artículos publicados aún.</p>
        )}
        
        {articles?.map((article) => (
          <Link 
            href={`/article/${article.id}`} 
            key={article.id}
            className="group block p-8 glass-panel rounded-2xl hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70 bg-white/10 px-3 py-1.5 rounded-full">
                {article.tema || 'General'}
              </span>
              <time className="text-sm font-medium text-white/40">
                {new Date(article.fecha_publicacion).toLocaleDateString('es-ES', {
                  month: 'long', day: 'numeric', year: 'numeric'
                })}
              </time>
            </div>
            <h2 className="text-3xl font-bold mb-4 group-hover:text-white/90 text-white transition-colors tracking-tight">
              {article.titulo}
            </h2>
            <p className="text-white/50 leading-relaxed line-clamp-3 text-lg font-light">
              {article.resumen}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
