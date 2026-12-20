function isV4Part(p: string): boolean {
  if (p.length < 1 || p.length > 3 || !/^[0-9]+$/.test(p)) return false;
  if (p.length > 1 && p[0] === "0") return false; // leading zero
  return Number(p) <= 255;
}

function isV6Part(p: string): boolean {
  return p.length >= 1 && p.length <= 4 && /^[0-9a-fA-F]+$/.test(p);
}

export function validIPAddress(queryIP: string): string {
  const v4 = queryIP.split(".");
  if (v4.length === 4 && v4.every(isV4Part)) return "IPv4";
  const v6 = queryIP.split(":");
  if (v6.length === 8 && v6.every(isV6Part)) return "IPv6";
  return "Neither";
}
