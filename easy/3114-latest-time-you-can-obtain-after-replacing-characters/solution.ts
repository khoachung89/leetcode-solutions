export function findLatestTime(s: string): string {
  const pad = (v: number): string => String(v).padStart(2, "0");
  for (let h = 11; h >= 0; h--) {
    for (let m = 59; m >= 0; m--) {
      const t = `${pad(h)}:${pad(m)}`;
      let ok = true;
      for (let i = 0; i < 5 && ok; i++) if (s[i] !== "?" && s[i] !== t[i]) ok = false;
      if (ok) return t;
    }
  }
  return "";
}
