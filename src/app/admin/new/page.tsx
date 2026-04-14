"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Save, ArrowLeft, Loader2, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { generateArticleHeadlines } from '@/ai/flows/generate-article-headlines';
import { generateArticleSummary } from '@/ai/flows/generate-article-summary';
import { useToast } from '@/hooks/use-toast';
import { categories } from '@/lib/data';

export default function NewArticlePage() {
  const [loadingHeadlines, setLoadingHeadlines] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [headlines, setHeadlines] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: '',
    author: 'Admin BTM',
  });
  const { toast } = useToast();

  const handleAIHeadlines = async () => {
    if (!formData.content) {
      toast({ title: "Konten Kosong", description: "Silakan isi konten terlebih dahulu untuk memicu AI.", variant: "destructive" });
      return;
    }
    setLoadingHeadlines(true);
    try {
      const result = await generateArticleHeadlines({ articleContent: formData.content, numberOfHeadlines: 3 });
      setHeadlines(result.headlines);
      toast({ title: "Headline Terpilih", description: "AI berhasil mengusulkan beberapa headline menarik." });
    } catch (error) {
      toast({ title: "Gagal", description: "Terjadi kesalahan saat menghubungi AI.", variant: "destructive" });
    } finally {
      setLoadingHeadlines(false);
    }
  };

  const handleAISummary = async () => {
    if (!formData.content) {
      toast({ title: "Konten Kosong", description: "Silakan isi konten terlebih dahulu untuk memicu AI.", variant: "destructive" });
      return;
    }
    setLoadingSummary(true);
    try {
      const result = await generateArticleSummary({ content: formData.content });
      setFormData(prev => ({ ...prev, summary: result.summary }));
      toast({ title: "Ringkasan Siap", description: "Ringkasan berita berhasil dibuat oleh AI." });
    } catch (error) {
      toast({ title: "Gagal", description: "Terjadi kesalahan saat menghubungi AI.", variant: "destructive" });
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleSave = () => {
    toast({ title: "Berhasil!", description: "Artikel telah disimpan (simulasi)." });
    // Logic to redirect or clear form would go here
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-headline font-bold text-primary">Tulis Berita Baru</h1>
        </div>
        <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
          <Save className="h-4 w-4 mr-2" />
          Publikasikan
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Konten Berita</CardTitle>
              <CardDescription>Tulis detail berita Anda di bawah ini.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul Berita</Label>
                <div className="flex gap-2">
                  <Input 
                    id="title" 
                    value={formData.title} 
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Masukkan judul yang menarik..." 
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="icon" 
                    onClick={handleAIHeadlines}
                    disabled={loadingHeadlines}
                    className="shrink-0 text-accent border-accent/30"
                  >
                    {loadingHeadlines ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                  </Button>
                </div>
                {headlines.length > 0 && (
                  <div className="mt-2 p-3 bg-secondary rounded-lg border text-sm space-y-2">
                    <p className="font-bold text-xs text-muted-foreground uppercase">Saran Headline AI:</p>
                    {headlines.map((h, i) => (
                      <button 
                        key={i} 
                        onClick={() => setFormData({...formData, title: h})}
                        className="block text-left w-full p-2 hover:bg-white rounded transition-colors text-primary"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="summary">Ringkasan (Preview)</Label>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleAISummary}
                    disabled={loadingSummary}
                    className="text-xs text-accent h-8"
                  >
                    {loadingSummary ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Sparkles className="h-3 w-3 mr-1" />}
                    Buat Ringkasan Otomatis
                  </Button>
                </div>
                <Textarea 
                  id="summary" 
                  value={formData.summary}
                  onChange={(e) => setFormData({...formData, summary: e.target.value})}
                  placeholder="Ringkasan singkat untuk tampilan feed..." 
                  className="h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Isi Berita Lengkap</Label>
                <Textarea 
                  id="content" 
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  placeholder="Tulis seluruh isi berita di sini..." 
                  className="min-h-[400px]"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select onValueChange={(val) => setFormData({...formData, category: val})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih Kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c.slug !== 'all').map(cat => (
                      <SelectItem key={cat.id} value={cat.slug}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="author">Penulis</Label>
                <Input 
                  id="author" 
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                />
              </div>

              <div className="pt-4 border-t">
                <Label className="text-xs text-muted-foreground">Tips Menulis:</Label>
                <ul className="mt-2 text-xs text-muted-foreground space-y-1 list-disc pl-4">
                  <li>Gunakan bahasa yang mudah dimengerti.</li>
                  <li>Sertakan kutipan jika tersedia.</li>
                  <li>Periksa kembali ejaan sebelum publikasi.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}