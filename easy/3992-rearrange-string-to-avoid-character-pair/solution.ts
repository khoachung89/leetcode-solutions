export function rearrangeString(s: string, x: string, y: string): string {
  // Every y first, then the other letters, then every x.
  let ys = "";
  let middle = "";
  let xs = "";
  for (const c of s) {
    if (c === y) ys += c;
    else if (c === x) xs += c;
    else middle += c;
  }
  return ys + middle + xs;
}
