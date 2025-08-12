import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    cache: Cache;

    constructor() {
        this.cache = new Cache(120000);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
        const cachedLocations = this.cache.get<ShallowLocations>(url);

        if (cachedLocations !== undefined) {
            console.log("INFO: Using cached locations");
            return cachedLocations;
        }

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const locations: ShallowLocations = await res.json();
            this.cache.add<ShallowLocations>(url, locations);

            return locations;
        } catch (e) {
            throw new Error(`Error fetching locations: ${(e as Error).message}`);
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`
        const cachedLocation = this.cache.get<Location>(url);

        if (cachedLocation !== undefined) {
            console.log("INFO: Using cached location");
            return cachedLocation;
        }

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const location: Location = await res.json();
            this.cache.add<Location>(url, location);

            return location;
        } catch (e) {
            throw new Error(
                `Error fetching location '${locationName}': ${(e as Error).message}`,
            );
        }
    }

    async fetchPokemon(pokemon: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemon}`
        const cachedPokemon = this.cache.get<Pokemon>(url);

        if (cachedPokemon !== undefined) {
            console.log("INFO: Using cached pokemon data");
            return cachedPokemon;
        }

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const pokemon: Pokemon = await res.json();
            this.cache.add<Pokemon>(url, pokemon);

            return pokemon;
        } catch (e) {
            throw new Error(
                `Error fetching pokemon '${pokemon}': ${(e as Error).message}`,
            );
        }
    }
}


export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: NamedAPIResource[];
};

type NamedAPIResource = {
    name: string;
    url: string;
};

export type Location = {
    id: number;
    name: string;
    game_index: number;
    encounter_method_rates: {
        encounter_method: NamedAPIResource;
        version_details: {
            rate: number;
            version: NamedAPIResource;
        }[];
    }[];
    location: NamedAPIResource;
    names: {
        name: string;
        language: NamedAPIResource;
    }[];
    pokemon_encounters: {
        pokemon: NamedAPIResource;
        version_details: {
            version: NamedAPIResource;
            max_chance: number;
            encounter_details: {
                min_level: number;
                max_level: number;
                condition_values: [];
                chance: number;
                method: NamedAPIResource;
            }[];
        }[];
    }[];
};

// Pokemon types
export type Pokemon = {
    abilities: Array<{
        ability: {
            name: string
            url: string
        }
        is_hidden: boolean
        slot: number
    }>
    base_experience: number
    cries: {
        latest: string
        legacy: string
    }
    forms: Array<{
        name: string
        url: string
    }>
    game_indices: Array<{
        game_index: number
        version: {
            name: string
            url: string
        }
    }>
    height: number
    held_items: Array<{
        item: {
            name: string
            url: string
        }
        version_details: Array<{
            rarity: number
            version: {
                name: string
                url: string
            }
        }>
    }>
    id: number
    is_default: boolean
    location_area_encounters: string
    moves: Array<{
        move: {
            name: string
            url: string
        }
        version_group_details: Array<{
            level_learned_at: number
            move_learn_method: {
                name: string
                url: string
            }
            order?: number
            version_group: {
                name: string
                url: string
            }
        }>
    }>
    name: string
    order: number
    past_abilities: Array<{
        abilities: Array<{
            ability: any
            is_hidden: boolean
            slot: number
        }>
        generation: {
            name: string
            url: string
        }
    }>
    past_types: Array<any>
    species: {
        name: string
        url: string
    }
    sprites: {
        back_default: string
        back_female: string
        back_shiny: string
        back_shiny_female: string
        front_default: string
        front_female: string
        front_shiny: string
        front_shiny_female: string
        other: {
            dream_world: {
                front_default: string
                front_female: any
            }
            home: {
                front_default: string
                front_female: string
                front_shiny: string
                front_shiny_female: string
            }
            "official-artwork": {
                front_default: string
                front_shiny: string
            }
            showdown: {
                back_default: string
                back_female: string
                back_shiny: string
                back_shiny_female: any
                front_default: string
                front_female: string
                front_shiny: string
                front_shiny_female: string
            }
        }
        versions: {
            "generation-i": {
                "red-blue": {
                    back_default: string
                    back_gray: string
                    back_transparent: string
                    front_default: string
                    front_gray: string
                    front_transparent: string
                }
                yellow: {
                    back_default: string
                    back_gray: string
                    back_transparent: string
                    front_default: string
                    front_gray: string
                    front_transparent: string
                }
            }
            "generation-ii": {
                crystal: {
                    back_default: string
                    back_shiny: string
                    back_shiny_transparent: string
                    back_transparent: string
                    front_default: string
                    front_shiny: string
                    front_shiny_transparent: string
                    front_transparent: string
                }
                gold: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                    front_transparent: string
                }
                silver: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                    front_transparent: string
                }
            }
            "generation-iii": {
                emerald: {
                    front_default: string
                    front_shiny: string
                }
                "firered-leafgreen": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
                "ruby-sapphire": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
            }
            "generation-iv": {
                "diamond-pearl": {
                    back_default: string
                    back_female: string
                    back_shiny: string
                    back_shiny_female: string
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
                "heartgold-soulsilver": {
                    back_default: string
                    back_female: string
                    back_shiny: string
                    back_shiny_female: string
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
                platinum: {
                    back_default: string
                    back_female: string
                    back_shiny: string
                    back_shiny_female: string
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
            }
            "generation-v": {
                "black-white": {
                    animated: {
                        back_default: string
                        back_female: string
                        back_shiny: string
                        back_shiny_female: string
                        front_default: string
                        front_female: string
                        front_shiny: string
                        front_shiny_female: string
                    }
                    back_default: string
                    back_female: string
                    back_shiny: string
                    back_shiny_female: string
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
            }
            "generation-vi": {
                "omegaruby-alphasapphire": {
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
                "x-y": {
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
            }
            "generation-vii": {
                icons: {
                    front_default: string
                    front_female: any
                }
                "ultra-sun-ultra-moon": {
                    front_default: string
                    front_female: string
                    front_shiny: string
                    front_shiny_female: string
                }
            }
            "generation-viii": {
                icons: {
                    front_default: string
                    front_female: string
                }
            }
        }
    }
    stats: Array<{
        base_stat: number
        effort: number
        stat: {
            name: string
            url: string
        }
    }>
    types: Array<{
        slot: number
        type: {
            name: string
            url: string
        }
    }>
    weight: number
}

