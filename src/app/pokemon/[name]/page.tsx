"use client";
import PokemonResult from '@/components/PokemonResult';
import PokemonSearch from '@/components/PokemonSearch';
import { ArrowLeft, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';
interface PokemonPageProps {
  params: Promise<{
    name: string;
  }>;
}

export default function PokemonPage({ params }: PokemonPageProps) {
  const resolvedParams = use(params);
  const pokemonName = decodeURIComponent(resolvedParams.name);

  if (!pokemonName || pokemonName.trim() === '') {
    notFound();
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
      <main className="pt-8">
        <div className="mb-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>

        <PokemonSearch initialValue={pokemonName} compact={true} />
        
        <PokemonResult searchTerm={pokemonName} />
      </main>

      <footer className="text-center py-8 border-t border-gray-200 mt-8">
        <button 
          onClick={scrollToTop}
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 group"
        >
          <ChevronUp className="w-4 h-4 mr-2 transition-transform duration-200 group-hover:-translate-y-1" />
          Scroll to Top
        </button>
      </footer>
    </div>
  );
}