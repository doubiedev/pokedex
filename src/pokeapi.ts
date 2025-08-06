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
}

type NamedAPIResource = {
    name: string;
    url: string;
};

export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: NamedAPIResource[];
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
