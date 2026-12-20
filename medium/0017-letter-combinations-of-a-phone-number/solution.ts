const KEYS: Record<string, string> = {
  "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
  "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
};

export function letterCombinations(digits: string): string[] {
  if (digits.length === 0) return [];
  const result: string[] = [];
  const path: string[] = [];
  const backtrack = (i: number): void => {
    if (i === digits.length) {
      result.push(path.join(""));
      return;
    }
    for (const ch of KEYS[digits[i]]) {
      path.push(ch); // choose
      backtrack(i + 1); // explore
      path.pop(); // undo
    }
  };
  backtrack(0);
  return result;
}
