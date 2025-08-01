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
