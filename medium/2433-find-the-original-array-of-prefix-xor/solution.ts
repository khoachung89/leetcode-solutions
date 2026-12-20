export function findArray(pref: number[]): number[] {
  const arr: number[] = new Array(pref.length);
  arr[0] = pref[0];
  for (let i = 1; i < pref.length; i++) arr[i] = pref[i - 1] ^ pref[i];
  return arr;
}
