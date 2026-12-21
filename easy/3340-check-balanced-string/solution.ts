export function isBalanced(num: string): boolean {
  let diff = 0;
  for (let i = 0; i < num.length; i++) {
    const d = num.charCodeAt(i) - 48;
    diff += i % 2 === 0 ? d : -d;
  }
  return diff === 0;
}
