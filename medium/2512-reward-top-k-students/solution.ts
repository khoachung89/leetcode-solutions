export function topStudents(
  positive_feedback: string[],
  negative_feedback: string[],
  report: string[],
  student_id: number[],
  k: number,
): number[] {
  const weight = new Map<string, number>();
  for (const w of positive_feedback) weight.set(w, 3);
  for (const w of negative_feedback) weight.set(w, -1);
  const scored: [number, number][] = report.map((text, i) => {
    let points = 0;
    for (const word of text.split(" ")) points += weight.get(word) ?? 0;
    return [points, student_id[i]];
  });
  scored.sort((x, y) => y[0] - x[0] || x[1] - y[1]); // higher points first, then smaller id
  return scored.slice(0, k).map((s) => s[1]);
}
