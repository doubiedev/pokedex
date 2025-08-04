import type { State } from "./state.js";

export async function commandMapForward(state: State) {
    if (state.nextLocationsURL === null) {
        console.log("you're on the last page");
        return;
    }

    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);

    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    for (const loc of locations.results) {
        console.log(loc.name);
    }
};

export async function commandMapBack(state: State) {
    if (state.prevLocationsURL === null || state.prevLocationsURL === "") {
        console.log("you're on the first page");
        return;
    }

    const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);

    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    for (const loc of locations.results) {
        console.log(loc.name);
    }
};
