export function canConstruct(ransomNote: string, magazine: string): boolean {
  if (ransomNote.length > magazine.length) return false;
  const count: number[] = new Array(26).fill(0); // letters still available from the magazine
  for (let i = 0; i < magazine.length; i++) count[magazine.charCodeAt(i) - 97]++;
  for (let i = 0; i < ransomNote.length; i++) {
    const c = ransomNote.charCodeAt(i) - 97;
    if (--count[c] < 0) return false;
  }
  return true;
}
