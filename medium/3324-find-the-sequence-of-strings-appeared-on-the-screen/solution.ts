export function stringSequence(target: string): string[] {
  const res: string[] = [];
  let cur = "";
  for (const ch of target) {
    // Key 1 appends 'a'; key 2 then rolls the last letter forward until it matches.
    for (let code = 97; code <= ch.charCodeAt(0); code++) res.push(cur + String.fromCharCode(code));
    cur += ch;
  }
  return res;
}
