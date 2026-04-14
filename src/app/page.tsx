import { articles, categories } from '@/lib/data';
import { NewsCard } from '@/components/news-card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default async function Home(props: { searchParams: Promise<{ cat?: string }> }) {
  const searchParams = await props.searchParams;
  const activeCategory = searchParams.cat || 'all';

  const filteredArticles = activeCategory === 'all'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  const featuredArticle = filteredArticles[0];
  const otherArticles = filteredArticles.slice(1);

  return (
    <div className="space-y-12">
      {/* Category Header */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-4xl font-headline font-bold text-primary">Berita Terbaru</h1>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link key={cat.id} href={cat.slug === 'all' ? '/' : `/?cat=${cat.slug}`}>
                <Badge
                  variant={activeCategory === cat.slug ? 'default' : 'outline'}
                  className={`px-4 py-1.5 cursor-pointer text-sm ${
                    activeCategory === cat.slug 
                    ? 'bg-accent text-white hover:bg-accent/90' 
                    : 'bg-card text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {cat.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
        
        {filteredArticles.length === 0 ? (
          <div className="py-20 text-center bg-card rounded-lg border border-dashed border-muted-foreground/30">
            <p className="text-muted-foreground">Tidak ada berita ditemukan dalam kategori ini.</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {activeCategory === 'all' && featuredArticle && (
              <div className="w-full">
                <NewsCard article={featuredArticle} featured />
              </div>
            )}

            {/* Grid of Articles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(activeCategory === 'all' ? otherArticles : filteredArticles).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="bg-primary rounded-2xl p-8 md:p-12 overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-headline font-bold text-white mb-4">Jangan Lewatkan Berita Penting</h2>
          <p className="text-primary-foreground/80 mb-8">Dapatkan rangkuman berita mingguan langsung ke email Anda. Tetap terinformasi dengan Info BTM.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Email anda@example.com"
              className="flex-1 px-4 py-3 rounded-md bg-white text-primary border-none focus:ring-2 focus:ring-accent outline-none"
            />
            <button className="bg-accent hover:bg-accent/90 text-white font-bold py-3 px-8 rounded-md transition-colors">
              Berlangganan
            </button>
          </div>
        </div>
        {/* Abstract shapes for design */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 bg-accent/10 rounded-full blur-2xl"></div>
      </section>
    </div>
  );
}