import { Pokemon } from '@/types/pokemon';

export const bulbasaurMock: Pokemon = {
  id: "UG9rZW1vbjowMDE=",
  number: "001",
  name: "Bulbasaur",
  weight: {
    minimum: "6.04kg",
    maximum: "7.76kg"
  },
  height: {
    minimum: "0.61m",
    maximum: "0.79m"
  },
  classification: "Seed Pokémon",
  types: ["Grass", "Poison"],
  resistant: ["Water", "Electric", "Grass", "Fighting", "Fairy"],
  attacks: {
    fast: [
      {
        name: "Tackle",
        type: "Normal",
        damage: 12
      },
      {
        name: "Vine Whip",
        type: "Grass",
        damage: 7
      }
    ],
    special: [
      {
        name: "Power Whip",
        type: "Grass",
        damage: 70
      },
      {
        name: "Seed Bomb",
        type: "Grass",
        damage: 40
      },
      {
        name: "Sludge Bomb",
        type: "Poison",
        damage: 55
      }
    ]
  },
  weaknesses: ["Fire", "Ice", "Flying", "Psychic"],
  fleeRate: 0.1,
  maxCP: 1115,
  evolutions: [],
  evolutionRequirements: {
    amount: 25,
    name: "Bulbasaur candies"
  },
  maxHP: 1071,
  image: "https://img.pokemondb.net/artwork/bulbasaur.jpg"
};

export const charmanderMock: Pokemon = {
  id: "UG9rZW1vbjowMDQ=",
  number: "004",
  name: "Charmander",
  weight: {
    minimum: "7.48kg",
    maximum: "9.62kg"
  },
  height: {
    minimum: "0.53m",
    maximum: "0.68m"
  },
  classification: "Lizard Pokémon",
  types: ["Fire"],
  resistant: ["Fire", "Grass", "Ice", "Bug", "Steel", "Fairy"],
  attacks: {
    fast: [
      {
        name: "Scratch",
        type: "Normal",
        damage: 6
      },
      {
        name: "Ember",
        type: "Fire",
        damage: 10
      }
    ],
    special: [
      {
        name: "Flame Charge",
        type: "Fire",
        damage: 25
      },
      {
        name: "Flame Burst",
        type: "Fire",
        damage: 30
      },
      {
        name: "Flamethrower",
        type: "Fire",
        damage: 55
      }
    ]
  },
  weaknesses: ["Water", "Ground", "Rock"],
  fleeRate: 0.1,
  maxCP: 955,
  evolutions: [],
  evolutionRequirements: {
    amount: 25,
    name: "Charmander candies"
  },
  maxHP: 955,
  image: "https://img.pokemondb.net/artwork/charmander.jpg"
};

export const squirtleMock: Pokemon = {
  id: "UG9rZW1vbjowMDc=",
  number: "007",
  name: "Squirtle",
  weight: {
    minimum: "7.88kg",
    maximum: "10.13kg"
  },
  height: {
    minimum: "0.44m",
    maximum: "0.56m"
  },
  classification: "Tiny Turtle Pokémon",
  types: ["Water"],
  resistant: ["Fire", "Water", "Ice", "Steel"],
  attacks: {
    fast: [
      {
        name: "Tackle",
        type: "Normal",
        damage: 12
      },
      {
        name: "Bubble",
        type: "Water",
        damage: 25
      }
    ],
    special: [
      {
        name: "Aqua Jet",
        type: "Water",
        damage: 25
      },
      {
        name: "Aqua Tail",
        type: "Water",
        damage: 45
      },
      {
        name: "Water Pulse",
        type: "Water",
        damage: 35
      }
    ]
  },
  weaknesses: ["Electric", "Grass"],
  fleeRate: 0.1,
  maxCP: 946,
  evolutions: [],
  evolutionRequirements: {
    amount: 25,
    name: "Squirtle candies"
  },
  maxHP: 1008,
  image: "https://img.pokemondb.net/artwork/squirtle.jpg"
};