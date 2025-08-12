import type { State } from "./state.js";

export async function commandPokedex(state: State) {
    const pokemon = Object.keys(state.pokedex);
    if (pokemon.length === 0) {
        console.log("no pokemon found");
        return;
    }

    console.log("Your Pokedex:");
    pokemon.forEach((entry) => { console.log(`  - ${entry}`) });
};
