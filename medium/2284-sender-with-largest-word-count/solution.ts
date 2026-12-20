export function largestWordCount(messages: string[], senders: string[]): string {
  const words = new Map<string, number>();
  for (let i = 0; i < messages.length; i++) {
    let spaces = 0;
    for (const c of messages[i]) if (c === " ") spaces++;
    // words are separated by single spaces: count = spaces + 1
    words.set(senders[i], (words.get(senders[i]) ?? 0) + spaces + 1);
  }
  let best = "";
  for (const [who, cnt] of words) {
    const top = words.get(best) ?? 0;
    // more words wins; on a tie the lexicographically larger name wins
    if (best === "" || cnt > top || (cnt === top && who > best)) best = who;
  }
  return best;
}
