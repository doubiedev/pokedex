import type { State } from "./state.js";
import type { Location } from "./pokeapi.js";

export async function commandExplore(state: State, ...args: string[]) {
    if (args.length <= 1) {
        console.log("Please indicate which area to explore");
        return;
    } else if (args.length >= 3) {
        console.log("Error: too many arguments. Explore one location at a time.");
        return;
    }

    console.log(`Exploring ${args[1]}...`);
    const location: Location = await state.pokeAPI.fetchLocation(args[1]);
    console.log("Found Pokemon:");

    location.pokemon_encounters.forEach((encounter) => {
        console.log(` - ${encounter.pokemon.name}`);
    });
};
