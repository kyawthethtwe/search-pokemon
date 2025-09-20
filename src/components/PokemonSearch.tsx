'use client';
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
interface PokemonSearchProps {
    initialValue?: string;
    compact?: boolean; 
}

export default function PokemonSearch({ initialValue = "", compact = false }: PokemonSearchProps) {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState(initialValue);

    
    useEffect(() => {
        setSearchTerm(initialValue);
    }, [initialValue]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/pokemon/${encodeURIComponent(searchTerm.toLowerCase().trim())}`);
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch(e);
        }
    }

    const handleClear = () => {
        setSearchTerm("");
    }

    if (compact) {
        return (
            <div className="bg-white rounded-lg p-4 mb-6 shadow-sm border border-gray-100">
                <form onSubmit={handleSearch} className="flex gap-3">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            className="w-full px-3 py-2 pr-10 text-base border-2 border-gray-200 rounded-lg outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            placeholder="Search for another Pokemon..."
                            value={searchTerm}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyDown}
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                aria-label="Clear search"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!searchTerm.trim()}
                    >
                        Search
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl p-8 my-8 shadow-lg border border-gray-100">
            <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                    <input
                        type="text"
                        className="w-full px-4 py-3 pr-12 text-lg border-2 border-gray-200 rounded-lg outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                        placeholder="Search for a Pokemon (e.g., Pikachu, Charizard)..."
                        value={searchTerm}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                            aria-label="Clear search"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
                <button
                type="submit"
                className="w-full py-3 px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors duration-200 transform hover:scale-[1.02] shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!searchTerm.trim()}
                >
                    Search
                </button>
                <p className="text-center text-gray-500 mt-4">
                    Type a Pokemon name and press Enter or click Search
                </p>
            </form>
        </div>
    )
}
