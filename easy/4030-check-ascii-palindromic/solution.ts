export function isPalindromic(s: string): boolean {
  const reverse8 = (x: number): number => {
    let r = 0;
    for (let b = 0; b < 8; b++) {
      r = (r << 1) | (x & 1);
      x >>= 1;
    }
    return r;
  };
  // Mirroring the bit string maps the byte of s[i] to the reversed byte of s[n-1-i].
  for (let i = 0, j = s.length - 1; i <= j; i++, j--) {
    if (s.charCodeAt(i) !== reverse8(s.charCodeAt(j))) return false;
  }
  return true;
}
