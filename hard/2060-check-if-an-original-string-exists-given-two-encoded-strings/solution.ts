export function possiblyEquals(s1: string, s2: string): boolean {
  const n1 = s1.length;
  const n2 = s2.length;
  const isDigit = (ch: string): boolean => ch >= "0" && ch <= "9";
  const memo = new Map<number, boolean>();

  // diff = characters produced by s1[:i] minus characters produced by s2[:j]
  const dfs = (i: number, j: number, diff: number): boolean => {
    if (i === n1 && j === n2) return diff === 0;
    const key = (i * 41 + j) * 4000 + diff + 2000;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;
    let result = false;
    if (i < n1 && isDigit(s1[i])) {
      let value = 0;
      for (let k = i; k < n1 && isDigit(s1[k]) && !result; k++) {
        value = value * 10 + Number(s1[k]);
        result = dfs(k + 1, j, diff + value);
      }
    } else if (j < n2 && isDigit(s2[j])) {
      let value = 0;
      for (let k = j; k < n2 && isDigit(s2[k]) && !result; k++) {
        value = value * 10 + Number(s2[k]);
        result = dfs(i, k + 1, diff - value);
      }
    } else if (diff > 0) {
      result = j < n2 && dfs(i, j + 1, diff - 1);
    } else if (diff < 0) {
      result = i < n1 && dfs(i + 1, j, diff + 1);
    } else {
      result = i < n1 && j < n2 && s1[i] === s2[j] && dfs(i + 1, j + 1, 0);
    }
    memo.set(key, result);
    return result;
  };

  return dfs(0, 0, 0);
}
