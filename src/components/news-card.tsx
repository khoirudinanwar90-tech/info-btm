import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface NewsCardProps {
  article: Article;
  featured?: boolean;
}

export function NewsCard({ article, featured = false }: NewsCardProps) {
  return (
    <Link href={`/article/${article.id}`} className="group block h-full">
      <article className={`bg-card rounded-lg overflow-hidden border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col ${featured ? 'md:flex-row' : ''}`}>
        <div className={`relative overflow-hidden ${featured ? 'md:w-3/5 h-64 md:h-auto' : 'h-48'}`}>
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={article.imageHint}
          />
          <Badge className="absolute top-4 left-4 bg-accent hover:bg-accent/90 capitalize">
            {article.category}
          </Badge>
        </div>
        
        <div className={`p-6 flex flex-col flex-1 ${featured ? 'md:w-2/5' : ''}`}>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(new Date(article.publishDate), 'dd MMM yyyy', { locale: id })}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {article.author}
            </span>
          </div>
          
          <h3 className={`font-headline font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
            {article.title}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
            {article.summary}
          </p>
          
          <span className="text-sm font-bold text-primary group-hover:underline underline-offset-4 inline-flex items-center">
            Baca Selengkapnya
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}