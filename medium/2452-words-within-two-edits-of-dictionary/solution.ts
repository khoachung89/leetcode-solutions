export function twoEditWords(queries: string[], dictionary: string[]): string[] {
  const close = (a: string, b: string): boolean => {
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i] && ++diff > 2) return false;
    }
    return true;
  };
  return queries.filter((q) => dictionary.some((w) => close(q, w)));
}
