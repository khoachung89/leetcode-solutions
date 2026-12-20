export function xorQueries(arr: number[], queries: number[][]): number[] {
  // prefix[i] = arr[0] ^ ... ^ arr[i-1]; XOR cancels the common prefix.
  const prefix: number[] = new Array<number>(arr.length + 1).fill(0);
  for (let i = 0; i < arr.length; i++) prefix[i + 1] = prefix[i] ^ arr[i];
  return queries.map(([l, r]) => prefix[r + 1] ^ prefix[l]);
}
