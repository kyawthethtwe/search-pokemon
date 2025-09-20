interface NotFoundComponentProps {
  searchTerm?: string;
}

export default function NotFoundComponent({ searchTerm }: NotFoundComponentProps) {
  return (
    <div className="bg-white rounded-xl p-8 mt-8 shadow-lg">
      <div className="text-center py-16">
        <div className="text-3xl font-bold text-gray-900 mb-4">Pokemon Not Found</div>
        <div className="text-gray-600 mb-8 max-w-md mx-auto">
          {searchTerm 
            ? `No Pokemon found with the name "${searchTerm}". Please check the spelling and try again.`
            : "The Pokemon you're looking for doesn't exist or the name might be misspelled."
          }
        </div>
        <div className="text-gray-500">
            Try searching for: <span className="font-semibold">Pikachu, Charizard, Bulbasaur, Squirtle</span>
        </div>
      </div>
    </div>
  );
}