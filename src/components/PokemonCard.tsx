import { Pokemon } from "@/types/pokemon";
import Image from "next/image";
import { useRouter } from "next/navigation";
export const PokemonCard = ({ pokemon }: { pokemon: Pokemon }) => {
  const router = useRouter();

  const handleEvolutionClick = (evolutionName: string) => {
    router.push(`/pokemon/${encodeURIComponent(evolutionName.toLowerCase())}`);
  };

  const getTypeClass = (type: string) => `type-${type.toLowerCase()}`;

  return (
    <div className="bg-white rounded-xl p-8 my-8 shadow-lg border border-gray-100">
      {/* Header Section */}
      <div className="text-center mb-8">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          width={200}
          height={200}
          className="w-48 h-48 rounded-full object-cover mx-auto mb-4 shadow-lg"
        />
        <h1 className="text-4xl md:text-5xl 2xl:text-6xl font-bold text-gray-900 mb-2">
          {pokemon.name}
        </h1>
        <p className="text-xl 2xl:text-2xl text-gray-500 mb-4">#{pokemon.number}</p>
        <p className="text-lg 2xl:text-xl text-gray-700 mb-4">{pokemon.classification}</p>
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className={`pokemon-type-badge ${getTypeClass(type)}`}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
      {/* Basic Stats and Physical Attributes */}
      <div className="grid grid-cols-1 lg:grid-cols-2  gap-8 mb-8">
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
            Basic Stats
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3  gap-4">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <div className="text-sm 2xl:text-base text-gray-500 mb-1">Max HP</div>
              <div className="text-lg 2xl:text-xl font-bold text-gray-900">
                {pokemon.maxHP}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <div className="text-sm 2xl:text-base text-gray-500 mb-1">Max CP</div>
              <div className="text-lg 2xl:text-xl font-bold text-gray-900">
                {pokemon.maxCP}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <div className="text-sm 2xl:text-base text-gray-500 mb-1">Flee Rate</div>
              <div className="text-lg 2xl:text-xl font-bold text-gray-900">
                {(pokemon.fleeRate * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
            Physical Attributes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <div className="text-sm 2xl:text-base text-gray-500 mb-1">Height</div>
              <div className="text-lg 2xl:text-xl font-bold text-gray-900">
                {pokemon.height.minimum} - {pokemon.height.maximum}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <div className="text-sm 2xl:text-base text-gray-500 mb-1">Weight</div>
              <div className="text-lg 2xl:text-xl font-bold text-gray-900">
                {pokemon.weight.minimum} - {pokemon.weight.maximum}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resistances and Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2  gap-8 mb-8">
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
            Resistances
          </h2>
          <div className="flex flex-wrap gap-2">
            {pokemon.resistant.map((resistance) => (
              <span key={resistance} className="px-3 py-1 bg-green-500 text-white rounded-full text-sm 2xl:text-base font-bold">
                {resistance}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
            Weaknesses
          </h2>
          <div className="flex flex-wrap gap-2">
            {pokemon.weaknesses.map((weakness) => (
              <span key={weakness} className="px-3 py-1 bg-red-500 text-white rounded-full text-sm 2xl:text-base font-bold">
                {weakness}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Attacks */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-200">
          Attacks
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg 2xl:text-xl font-semibold text-gray-700 mb-4">
              Fast Attacks
            </h3>
            <ul className="space-y-3">
              {pokemon.attacks.fast.map((attack, index) => (
                <li key={index} className="bg-white rounded-lg p-4 border-l-4 border-blue-500 shadow-sm">
                  <div className="font-bold text-gray-900 2xl:text-lg">{attack.name}</div>
                  <div className="text-sm 2xl:text-base text-gray-600 mt-1">
                    Type: {attack.type} • Damage: {attack.damage}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg 2xl:text-xl font-semibold text-gray-700 mb-4">
              Special Attacks
            </h3>
            <ul className="space-y-3">
              {pokemon.attacks.special.map((attack, index) => (
                <li key={index} className="bg-white rounded-lg p-4 border-l-4 border-purple-500 shadow-sm">
                  <div className="font-bold text-gray-900 2xl:text-lg">{attack.name}</div>
                  <div className="text-sm 2xl:text-base text-gray-600 mt-1">
                    Type: {attack.type} • Damage: {attack.damage}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Evolution Requirements */}
      {pokemon.evolutionRequirements && (
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-200">
            Evolution Requirements
          </h2>
          <p className="text-lg font-bold text-gray-900">
            {pokemon.evolutionRequirements.amount} {pokemon.evolutionRequirements.name}
          </p>
        </div>
      )}

      {/* Evolutions */}
      {pokemon.evolutions && pokemon.evolutions.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-200">
            Evolutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            {pokemon.evolutions.map((evolution) => (
              <div
                key={evolution.id}
                className="bg-white rounded-lg p-6 text-center cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-sm border-2 border-transparent hover:border-blue-500"
                onClick={() => handleEvolutionClick(evolution.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleEvolutionClick(evolution.name);
                  }
                }}
              >
                <Image
                  src={evolution.image}
                  alt={evolution.name}
                  width={96}
                  height={96}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 shadow-md"
                  loading="lazy"
                />
                <div className="text-lg 2xl:text-xl font-bold text-gray-900 mb-2">{evolution.name}</div>
                <div className="flex flex-wrap gap-1 justify-center">
                  {evolution.types.map((type) => (
                    <span key={type} className={`px-2 py-1 rounded-full text-xs 2xl:text-sm font-bold ${getTypeClass(type)} text-white`}>
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
