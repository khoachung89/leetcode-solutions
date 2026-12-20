export function minimizedStringLength(s: string): number {
  // every repeat of a character can be deleted, one copy of each always stays
  return new Set(s).size;
}
