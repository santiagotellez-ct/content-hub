import { insforge } from '@/lib/insforge';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;

  const { data: article, error } = await insforge.database
    .from('articles')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !article) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-10">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-white/50 hover:text-white transition-colors mb-12">
        ← Volver al inicio
      </Link>
      
      <header className="mb-14">
        <div className="flex items-center gap-4 mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-black bg-white px-3 py-1.5 rounded-full">
            {article.tema || 'General'}
          </span>
          <time className="text-sm font-medium text-white/50">
            {new Date(article.fecha_publicacion).toLocaleDateString('es-ES', {
              month: 'long', day: 'numeric', year: 'numeric'
            })}
          </time>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-tight mb-8">
          {article.titulo}
        </h1>
        {article.resumen && (
          <p className="text-2xl text-white/60 font-light leading-relaxed">
            {article.resumen}
          </p>
        )}
      </header>

      {/* Content body with Medium-like typography styling */}
      <div 
        className="text-xl text-white/80 font-light leading-loose space-y-8 
                   [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-14 [&>h2]:tracking-tight
                   [&>h3]:text-2xl [&>h3]:font-semibold [&>h3]:text-white [&>h3]:mt-10 
                   [&>p]:mb-8 
                   [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-8 [&>ul>li]:mb-2
                   [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-8 [&>ol>li]:mb-2
                   [&>a]:underline [&>a]:text-white hover:[&>a]:text-white/80 
                   [&>blockquote]:border-l-4 [&>blockquote]:border-white/30 [&>blockquote]:pl-6 [&>blockquote]:italic [&>blockquote]:text-white/60 [&>blockquote]:my-10 [&>blockquote]:text-2xl
                   [&>img]:rounded-2xl [&>img]:my-12 [&>img]:w-full [&>img]:glass-panel"
        dangerouslySetInnerHTML={{ __html: article.cuerpo }}
      />
    </article>
  );
}
