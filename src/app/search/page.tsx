import { articles } from '@/lib/data';
import { NewsCard } from '@/components/news-card';
import { Search as SearchIcon } from 'lucide-react';

export default async function SearchPage(props: { searchParams: Promise<{ q?: string }> }) {
  const searchParams = await props.searchParams;
  const query = searchParams.q || '';

  const results = articles.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.content.toLowerCase().includes(query.toLowerCase()) ||
    a.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-accent/10 rounded-full">
          <SearchIcon className="h-6 w-6 text-accent" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Hasil Pencarian</h1>
          <p className="text-muted-foreground">Menampilkan hasil untuk: <span className="font-bold text-foreground">"{query}"</span></p>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="py-20 text-center bg-card rounded-xl border border-dashed flex flex-col items-center justify-center space-y-4">
          <p className="text-xl text-muted-foreground">Maaf, kami tidak menemukan berita yang cocok.</p>
          <p className="text-sm text-muted-foreground">Coba gunakan kata kunci yang lebih umum atau periksa ejaan Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}