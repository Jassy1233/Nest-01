
export const pokemonIds = [1,2,3,4,5,6]


interface Pokemon {
    id: number,
    name: string
}

export const pokemon: Pokemon = {
    id: 1,
    name: "Bulbasaur"
}

//Tipo never
export const pokemons: Pokemon[] = [pokemon]

console.log(pokemons.map(p => p.name))