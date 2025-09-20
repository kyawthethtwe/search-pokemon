import { GET_POKEMON } from "@/lib/queries";
import { GetPokemonResponse, GetPokemonVariables } from "@/types/pokemon";
import { useQuery } from "@apollo/client/react";
import ErrorComponent from "./ErrorComponent";
import LoadingComponent from "./LoadingComponent";
import NotFoundComponent from "./NotFoundComponent";
import { PokemonCard } from "./PokemonCard";
export default function PokemonResult({searchTerm}: {searchTerm: string}) {
    const { loading, error, data } = useQuery<GetPokemonResponse, GetPokemonVariables>(GET_POKEMON, {
        variables: { name: searchTerm },
        skip: !searchTerm,
        errorPolicy: 'all',
        notifyOnNetworkStatusChange: true,
    });

    if (!searchTerm) {
        return <p className="text-center text-gray-500">Please enter a Pokémon name to search.</p>;
    }

    if (loading) {
        return <LoadingComponent />;
    }
    
    if (error) {
        return <ErrorComponent message={error.message} />;
    }

    if(!data?.pokemon){
        return <NotFoundComponent searchTerm={searchTerm} />;
    }

    return <PokemonCard pokemon={data.pokemon} />;

}