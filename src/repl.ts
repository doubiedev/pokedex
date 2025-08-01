import type { State } from "./state.js";

export function startREPL(state: State) {
    console.log("Welcome to the Pokedex!");
    state.rl.prompt();
    state.rl.on("line", (input) => {
        if (input === "") {
            state.rl.prompt();
            return;
        };
        const cleanedInput = cleanInput(input);
        const commands = state.commands;
        const userCommand = cleanedInput[0];

        if (commands[userCommand] === undefined) {
            console.log("Unknown command");
        } else {
            commands[userCommand].callback(state);
        }

        state.rl.prompt()
    });
}

export function cleanInput(input: string): string[] {
    const strings = input.toLowerCase().split(" ")
    const out = [];
    for (let i = 0; i < strings.length; ++i) {
        if (strings[i].replaceAll(" ", "") !== "") {
            out.push(strings[i])
        }
    }

    return out;
}
