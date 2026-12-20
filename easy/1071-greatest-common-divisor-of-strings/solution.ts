export function gcdOfStrings(str1: string, str2: string): string {
  // Both strings are repeats of one common block exactly when the two
  // concatenation orders agree; that block then has length gcd(len1, len2).
  if (str1 + str2 !== str2 + str1) return "";
  let a = str1.length;
  let b = str2.length;
  while (b) [a, b] = [b, a % b];
  return str1.slice(0, a);
}
