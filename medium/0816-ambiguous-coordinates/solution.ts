// Every way to write the digit string `part` as a valid number.
function numbers(part: string): string[] {
  if (part.length === 1) return [part];
  if (part[0] === "0" && part[part.length - 1] === "0") return []; // "00", "010"
  if (part[0] === "0") return ["0." + part.slice(1)]; // only "0.xyz" works
  if (part[part.length - 1] === "0") return [part]; // a decimal would end in 0
  const out = [part];
  for (let i = 1; i < part.length; i++) out.push(part.slice(0, i) + "." + part.slice(i));
  return out;
}

export function ambiguousCoordinates(s: string): string[] {
  const digits = s.slice(1, -1);
  const result: string[] = [];
  for (let cut = 1; cut < digits.length; cut++) {
    const lefts = numbers(digits.slice(0, cut));
    const rights = numbers(digits.slice(cut));
    for (const x of lefts) for (const y of rights) result.push(`(${x}, ${y})`);
  }
  return result;
}
