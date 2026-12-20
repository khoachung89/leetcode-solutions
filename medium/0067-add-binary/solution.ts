export function addBinary(a: string, b: string): string {
  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;
  const out: string[] = [];
  while (i >= 0 || j >= 0 || carry) {
    let total = carry;
    if (i >= 0) total += a.charCodeAt(i--) - 48;
    if (j >= 0) total += b.charCodeAt(j--) - 48;
    out.push(total & 1 ? "1" : "0"); // bit for this column
    carry = total >> 1; // 2 or 3 carries one
  }
  return out.reverse().join("");
}
