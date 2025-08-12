import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length <= 1) {
        console.log("Please indicate a pokemon to inspect");
        return;
    } else if (args.length >= 3) {
        console.log("Error: too many arguments. You can only inspect one pokemon at a time.");
        return;
    }

    const pokemon = state.pokedex[args[1]];

    if (pokemon === undefined) {
        console.log("you have not caught that pokemon");
        return;
    } else {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        pokemon.stats.forEach((stat) => { console.log(`  -${stat.stat.name}: ${stat.base_stat}`) })
        console.log(`Types:`);
        pokemon.types.forEach((type) => { console.log(`  - ${type.type.name}`) })
    }
};
