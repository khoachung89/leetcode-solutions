export function splitWordsBySeparator(words: string[], separator: string): string[] {
  const result: string[] = [];
  for (const w of words) {
    for (const part of w.split(separator)) {
      if (part.length > 0) result.push(part); // drop the empty pieces
    }
  }
  return result;
}
