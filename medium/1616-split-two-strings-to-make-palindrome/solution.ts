function isPal(s: string, i: number, j: number): boolean {
  while (i < j && s[i] === s[j]) {
    i++;
    j--;
  }
  return i >= j;
}

function works(x: string, y: string): boolean {
  // Try x's prefix + y's suffix: match x from the left against y from the right.
  let i = 0;
  let j = x.length - 1;
  while (i < j && x[i] === y[j]) {
    i++;
    j--;
  }
  // The unmatched middle x[i..j] or y[i..j] must itself be a palindrome.
  return isPal(x, i, j) || isPal(y, i, j);
}

export function checkPalindromeFormation(a: string, b: string): boolean {
  return works(a, b) || works(b, a);
}
