export function decodeCiphertext(encodedText: string, rows: number): string {
  const cols = Math.floor(encodedText.length / rows);
  const out: string[] = [];
  // Every original character sits on a diagonal that starts in row 0.
  for (let start = 0; start < cols; start++) {
    for (let r = 0, c = start; r < rows && c < cols; r++, c++) {
      out.push(encodedText[r * cols + c]);
    }
  }
  return out.join("").replace(/ +$/, "");
}
