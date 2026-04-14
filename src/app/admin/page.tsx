import { articles } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <LayoutDashboard className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Admin Panel</h1>
            <p className="text-muted-foreground text-sm">Kelola semua artikel dan konten berita</p>
          </div>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90">
          <Link href="/admin/new">
            <Plus className="h-4 w-4 mr-2" />
            Tulis Berita Baru
          </Link>
        </Button>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-secondary/50">
            <TableRow>
              <TableHead className="w-[300px]">Judul Berita</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Penulis</TableHead>
              <TableHead>Tanggal Rilis</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.id}>
                <TableCell className="font-medium text-primary">
                  <div className="line-clamp-1">{article.title}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize text-xs">
                    {article.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">{article.author}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {format(new Date(article.publishDate), 'dd/MM/yyyy', { locale: idLocale })}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-card border rounded-xl shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Artikel</h3>
          <p className="text-3xl font-bold text-primary">{articles.length}</p>
        </div>
        <div className="p-6 bg-card border rounded-xl shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Kunjungan</h3>
          <p className="text-3xl font-bold text-primary">12.4K</p>
        </div>
        <div className="p-6 bg-card border rounded-xl shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Headline Terpopuler</h3>
          <p className="text-sm font-bold text-primary line-clamp-1">Inovasi Teknologi Terkini...</p>
        </div>
      </div>
    </div>
  );
}