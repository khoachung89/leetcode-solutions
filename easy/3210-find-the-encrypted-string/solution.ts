export function getEncryptedString(s: string, k: number): string {
  k %= s.length; // shifting by n changes nothing
  // position i takes the character k steps further on, wrapping around: a left rotation by k
  return s.slice(k) + s.slice(0, k);
}
