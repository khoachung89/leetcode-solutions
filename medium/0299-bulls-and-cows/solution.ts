export function getHint(secret: string, guess: string): string {
  let bulls = 0;
  let cows = 0;
  // balance[d] > 0: secret has unmatched d's; < 0: guess has unmatched d's.
  const balance = new Array<number>(10).fill(0);
  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      bulls++;
      continue;
    }
    const a = secret.charCodeAt(i) - 48;
    const b = guess.charCodeAt(i) - 48;
    if (balance[a] < 0) cows++; // guess offered this digit earlier
    if (balance[b] > 0) cows++; // secret offered this digit earlier
    balance[a]++;
    balance[b]--;
  }
  return `${bulls}A${cows}B`;
}
