export function findReplaceString(s: string, indices: number[], sources: string[], targets: string[]): string {
  // match[i] = the operation that replaces at position i (or -1).
  // All checks look at the original string, so they are done first.
  const match: number[] = new Array(s.length).fill(-1);
  for (let op = 0; op < indices.length; op++) {
    if (s.startsWith(sources[op], indices[op])) match[indices[op]] = op;
  }
  const parts: string[] = [];
  let i = 0;
  while (i < s.length) {
    const op = match[i];
    if (op >= 0) {
      parts.push(targets[op]);
      i += sources[op].length;
    } else {
      parts.push(s[i]);
      i++;
    }
  }
  return parts.join("");
}
