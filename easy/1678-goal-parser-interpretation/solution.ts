export function interpret(command: string): string {
  const out: string[] = [];
  let i = 0;
  while (i < command.length) {
    if (command[i] === "G") {
      out.push("G");
      i += 1;
    } else if (command[i + 1] === ")") {
      out.push("o"); // "()"
      i += 2;
    } else {
      out.push("al"); // "(al)"
      i += 4;
    }
  }
  return out.join("");
}
