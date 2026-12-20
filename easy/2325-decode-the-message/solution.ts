export function decodeMessage(key: string, message: string): string {
  const table = new Map<string, string>([[" ", " "]]);
  for (const ch of key) {
    if (ch !== " " && !table.has(ch)) {
      table.set(ch, String.fromCharCode(97 + table.size - 1));
    }
  }
  let out = "";
  for (const ch of message) out += table.get(ch);
  return out;
}
