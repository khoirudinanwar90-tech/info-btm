import type {Metadata} from 'next';
import './globals.css';
import {Navbar} from '@/components/navbar';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Info BTM - Portal Berita Terpercaya',
  description: 'Info BTM menyajikan berita terbaru seputar lokal, olahraga, teknologi, dan lainnya.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background selection:bg-accent/30">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t bg-card py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-primary mb-4 font-headline">Info BTM</h2>
            <p className="text-muted-foreground mb-6">Portal Berita Digital Terdepan</p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-accent transition-colors">Tentang Kami</a>
              <a href="#" className="hover:text-accent transition-colors">Kontak</a>
              <a href="#" className="hover:text-accent transition-colors">Kebijakan Privasi</a>
            </div>
            <p className="mt-8 text-xs text-muted-foreground">© {new Date().getFullYear()} Info BTM. Hak Cipta Dilindungi.</p>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}