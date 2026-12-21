export function reportSpam(message: string[], bannedWords: string[]): boolean {
  const banned = new Set(bannedWords);
  let hits = 0;
  for (const w of message) {
    if (banned.has(w) && ++hits === 2) return true;
  }
  return false;
}
