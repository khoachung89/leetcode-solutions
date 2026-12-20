export function braceExpansionII(expression: string): string[] {
  const s = expression;
  let pos = 0;

  // union := concat (',' concat)*
  const parseUnion = (): Set<string> => {
    const result = new Set<string>();
    for (;;) {
      for (const w of parseConcat()) result.add(w);
      if (pos < s.length && s[pos] === ",") pos++;
      else return result;
    }
  };

  // concat := (letter | '{' union '}')+, a product of the parts
  const parseConcat = (): Set<string> => {
    let result = new Set<string>([""]);
    while (pos < s.length && s[pos] !== "," && s[pos] !== "}") {
      let part: Set<string>;
      if (s[pos] === "{") {
        pos++;
        part = parseUnion();
        pos++; // skip the matching '}'
      } else {
        part = new Set<string>([s[pos]]);
        pos++;
      }
      const next = new Set<string>();
      for (const a of result) for (const b of part) next.add(a + b);
      result = next;
    }
    return result;
  };

  return [...parseUnion()].sort();
}
