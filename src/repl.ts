import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
});

export function startREPL() {
    console.log("Welcome to the Pokedex!");
    rl.prompt();
    rl.on("line", (input) => {
        if (input === "") {
            rl.prompt();
            return;
        };
        const cleanedInput = cleanInput(input);
        const commands = getCommands()
        const command = cleanedInput[0];

        if (commands[command] === undefined) {
            console.log("Unknown command");
        } else {
            commands[command].callback(commands);
        }

        console.log("")
        rl.prompt()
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
