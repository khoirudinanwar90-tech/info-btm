"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Search, Menu, X, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-card border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary font-headline tracking-tight">Info <span className="text-accent">BTM</span></span>
            </Link>
            
            <div className="hidden md:flex space-x-6 text-sm font-medium">
              <Link href="/" className="text-foreground hover:text-accent transition-colors">Beranda</Link>
              <Link href="/?cat=lokal" className="text-foreground hover:text-accent transition-colors">Lokal</Link>
              <Link href="/?cat=olahraga" className="text-foreground hover:text-accent transition-colors">Olahraga</Link>
              <Link href="/?cat=teknologi" className="text-foreground hover:text-accent transition-colors">Teknologi</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative group">
              <Input
                type="text"
                placeholder="Cari berita..."
                className="w-64 pl-10 pr-4 h-9 bg-secondary border-none focus-visible:ring-accent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
            </form>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin">
                <User className="h-4 w-4 mr-2" />
                Admin
              </Link>
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-primary p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-b py-4 px-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <Input
              type="text"
              placeholder="Cari berita..."
              className="w-full pl-10 pr-4 h-10 bg-secondary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          </form>
          <div className="flex flex-col space-y-3 font-medium">
            <Link href="/" onClick={() => setIsOpen(false)} className="hover:text-accent">Beranda</Link>
            <Link href="/?cat=lokal" onClick={() => setIsOpen(false)} className="hover:text-accent">Lokal</Link>
            <Link href="/?cat=olahraga" onClick={() => setIsOpen(false)} className="hover:text-accent">Olahraga</Link>
            <Link href="/?cat=teknologi" onClick={() => setIsOpen(false)} className="hover:text-accent">Teknologi</Link>
            <Link href="/admin" onClick={() => setIsOpen(false)} className="hover:text-accent flex items-center">
              <User className="h-4 w-4 mr-2" /> Admin Panel
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}