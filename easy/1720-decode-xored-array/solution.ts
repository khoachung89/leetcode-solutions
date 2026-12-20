export function decode(encoded: number[], first: number): number[] {
  const arr: number[] = [first];
  for (const e of encoded) arr.push(arr[arr.length - 1] ^ e); // e = a ^ b, so b = a ^ e
  return arr;
}
