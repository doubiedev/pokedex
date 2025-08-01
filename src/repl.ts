import { createInterface } from "node:readline";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
});

export function startREPL() {
    rl.prompt();
    rl.on("line", (input) => {
        if (input === "") {
            rl.prompt();
            return;
        }
        const cleanedInput = cleanInput(input)

        console.log(`Your command was: ${cleanedInput[0]}`)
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
