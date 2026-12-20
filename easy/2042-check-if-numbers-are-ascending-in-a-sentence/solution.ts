export function areNumbersAscending(s: string): boolean {
  let prev = -1;
  for (const token of s.split(" ")) {
    if (token[0] >= "0" && token[0] <= "9") {
      const value = Number(token);
      if (value <= prev) return false;
      prev = value;
    }
  }
  return true;
}
