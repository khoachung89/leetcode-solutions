export function repeatLimitedString(s: string, repeatLimit: number): string {
  const cnt: number[] = new Array(26).fill(0);
  for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
  const out: string[] = [];
  let i = 25;
  while (i >= 0) {
    if (cnt[i] === 0) {
      i--;
      continue;
    }
    const take = Math.min(cnt[i], repeatLimit);
    out.push(String.fromCharCode(97 + i).repeat(take));
    cnt[i] -= take;
    if (cnt[i] === 0) continue;
    let j = i - 1;
    while (j >= 0 && cnt[j] === 0) j--;
    if (j < 0) break;
    out.push(String.fromCharCode(97 + j));
    cnt[j]--;
  }
  return out.join("");
}
