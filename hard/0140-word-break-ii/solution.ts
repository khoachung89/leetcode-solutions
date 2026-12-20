export function wordBreak(s: string, wordDict: string[]): string[] {
  const words = new Set(wordDict);
  const n = s.length;
  const memo = new Map<number, string[]>();

  // All ways to split the suffix s[start..] into words.
  const sentencesFrom = (start: number): string[] => {
    if (start === n) return [""];
    const cached = memo.get(start);
    if (cached) return cached;
    const result: string[] = [];
    for (let end = start + 1; end <= n; end++) {
      const word = s.slice(start, end);
      if (!words.has(word)) continue;
      for (const rest of sentencesFrom(end)) result.push(rest ? word + " " + rest : word);
    }
    memo.set(start, result);
    return result;
  };

  return sentencesFrom(0);
}
