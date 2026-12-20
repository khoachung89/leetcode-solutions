// Index of the last character at or before i that survives the backspaces, or -1.
function nextKept(text: string, i: number): number {
  let skip = 0;
  while (i >= 0) {
    if (text[i] === "#") skip++;
    else if (skip > 0) skip--;
    else return i;
    i--;
  }
  return -1;
}

export function backspaceCompare(s: string, t: string): boolean {
  let i = s.length - 1;
  let j = t.length - 1;
  while (true) {
    i = nextKept(s, i);
    j = nextKept(t, j);
    if (i < 0 || j < 0) return i < 0 && j < 0;
    if (s[i] !== t[j]) return false;
    i--;
    j--;
  }
}
