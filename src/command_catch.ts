import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length <= 1) {
        console.log("Please indicate a pokemon to catch");
        return;
    } else if (args.length >= 3) {
        console.log("Error: too many arguments. You can only catch one pokemon at a time.");
        return;
    }
    const pokemonArg = args[1];

    console.log(`Throwing a Pokeball at ${pokemonArg}...`);
    const pokemon: Pokemon = await state.pokeAPI.fetchPokemon(pokemonArg);

    const catchRoll = Math.random() * 300 + 50;
    // console.log("you rolled: ", catchRoll);
    // console.log("pokemon base xp: ", pokemon.base_experience);

    if (catchRoll - pokemon.base_experience > 0) {
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${pokemon.name} was caught!`);
    } else {
        console.log(`${pokemon.name} escaped!`);
    }
};
