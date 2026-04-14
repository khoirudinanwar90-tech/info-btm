import { articles } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { Calendar, User, Share2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default async function ArticleDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const article = articles.find(a => a.id === params.id);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali ke Beranda
        </Button>
      </Link>

      <header className="space-y-4">
        <Badge className="bg-accent hover:bg-accent/90 capitalize">{article.category}</Badge>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
          {article.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y py-4">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-accent" />
            <span className="font-bold text-primary">{article.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" />
            {format(new Date(article.publishDate), 'EEEE, dd MMMM yyyy', { locale: idLocale })}
          </div>
          <div className="ml-auto">
            <Button variant="outline" size="sm" className="rounded-full">
              <Share2 className="h-4 w-4 mr-2" />
              Bagikan
            </Button>
          </div>
        </div>
      </header>

      <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          priority
          className="object-cover"
          data-ai-hint={article.imageHint}
        />
      </div>

      <div className="prose prose-lg max-w-none prose-headings:font-headline prose-headings:text-primary prose-p:text-muted-foreground prose-strong:text-primary">
        <p className="text-xl font-medium text-foreground mb-8 leading-relaxed">
          {article.summary}
        </p>
        <div className="whitespace-pre-line text-lg text-foreground/80 leading-relaxed">
          {article.content}
        </div>
      </div>

      {relatedArticles.length > 0 && (
        <section className="pt-16 border-t">
          <h2 className="text-2xl font-bold font-headline text-primary mb-8">Berita Terkait</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((ra) => (
              <Link key={ra.id} href={`/article/${ra.id}`} className="group space-y-3">
                <div className="relative h-40 rounded-lg overflow-hidden border">
                  <Image
                    src={ra.imageUrl}
                    alt={ra.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={ra.imageHint}
                  />
                </div>
                <h3 className="font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                  {ra.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}