import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays next page of locations",
            callback: commandMapForward,
        },
        mapb: {
            name: "mapb",
            description: "Displays previous page of locations",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Lists pokemon from specified location",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Attempt to catch specified pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect details of known (caught) pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists all caught pokemon",
            callback: commandPokedex,
        },
    };
}

