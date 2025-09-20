'use client';

import PokemonSearch from '@/components/PokemonSearch';
import Link from 'next/link';
import { Suspense } from 'react';

function HomePage() {
  return (
    <div className="max-w-6xl xl:max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
      <header className="text-center py-8">
        <h1 className="text-4xl md:text-5xl 2xl:text-6xl font-bold text-gray-900 mb-2 text-shadow">
          Pokemon Search
        </h1>
        <p className="text-xl 2xl:text-2xl text-gray-600">
          Discover Pokemon using GraphQL API
        </p>
      </header>

      <main>
        <Suspense fallback={
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        }>
          <PokemonSearch />
        </Suspense>
        
        <div className="bg-white rounded-xl p-8 mt-8 shadow-lg">
          <h2 className="text-2xl 2xl:text-3xl font-bold text-gray-700 mb-6 text-center">
            Popular Pokemon to try:
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            {['pikachu', 'charizard', 'bulbasaur', 'squirtle', 'charmander', 'eevee'].map((pokemon) => (
              <Link
                key={pokemon}
                href={`/pokemon/${pokemon}`}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold capitalize transition-colors duration-200 transform hover:scale-105 shadow-md 2xl:text-lg"
              >
                {pokemon}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="text-center py-8 border-t border-gray-200 mt-16 2xl:text-lg">
        <p className="text-gray-600">Built with Next.js, TypeScript, and GraphQL</p>
        <p className="text-gray-500 text-sm 2xl:text-base mt-2">
          Search for any Pokemon or click the examples above
        </p>
      </footer>
    </div>
  );
}

export default HomePage;