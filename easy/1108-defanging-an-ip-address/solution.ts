export function defangIPaddr(address: string): string {
  const parts: string[] = [];
  for (const ch of address) parts.push(ch === "." ? "[.]" : ch);
  return parts.join("");
}
