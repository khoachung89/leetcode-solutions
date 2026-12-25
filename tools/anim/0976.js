const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 976, Largest Perimeter Triangle. Sort the sticks and test three neighbours at a time from the longest. Viewers play, pause, step or scrub, switch language, change speed and try random sticks. It reads like a greedy sorting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 2, 3, 12]] },
    none: { name: ["Không ghép được", "Impossible"], input: [[1, 2, 1, 10]] },
    long: { name: ["Bỏ cây dài nhất", "Drop the longest"], input: [[100, 1, 2, 3, 4, 50, 49]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(3) }, () => 1 + f(f(2) ? 10 : 30))]; },
  code: [
    "a = sorted(nums, reverse=True)",
    "for i in range(len(a) - 2):",
    "    if a[i + 1] + a[i + 2] > a[i]:",
    "        return a[i] + a[i + 1] + a[i + 2]",
    "return 0",
  ],

  record([nums]) {
    const a = [...nums].sort((x, y) => y - x), n = a.length, steps = [];
    // Reference answer: try every three sticks.
    let plain = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) { const [x, y, z] = [nums[i], nums[j], nums[k]]; if (x + y > z && x + z > y && y + z > x) plain = Math.max(plain, x + y + z); }
    const best = [...Array(Math.max(0, n - 2)).keys()].find((i) => a[i + 1] + a[i + 2] > a[i]);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Tam giác có chu vi lớn nhất", "The triangle with the largest perimeter"], ["Chọn <b>ba cây que</b> để ghép thành tam giác. Chu vi lớn nhất là bao nhiêu? Không ghép được thì trả về 0.", "Pick <b>three sticks</b> to form a triangle. What is the largest perimeter? Return 0 if it cannot be done."], { raw: true });
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], plain ? [`${a[best]} + ${a[best + 1]} + ${a[best + 2]}.`, `${a[best]} + ${a[best + 1]} + ${a[best + 2]}.`] : ["Bộ ba nào cũng không khép lại được.", "No three sticks close up."], { win: plain ? best : undefined });
    push(1, ["Thử mọi bộ ba?", "Try every three?"], [`Có ${n * (n - 1) * (n - 2) / 6} bộ ba: <b>O(n³)</b>.`, `There are ${n * (n - 1) * (n - 2) / 6} of them: <b>O(n³)</b>.`], { raw: true });
    push(1, ["Hai cạnh ngắn phải dài hơn cạnh dài", "The two short sides must beat the long one"], ["Với cạnh dài nhất cố định, <b>hai cây ngay sau nó</b> là hy vọng tốt nhất. Hai cây đó còn không đủ thì <b>bỏ cây dài nhất</b>.", "For a fixed longest side, <b>the next two sticks</b> are the best hope. If even they are too short, <b>drop the longest</b>."], { raw: true });

    push(2, ["Sắp xếp từ dài tới ngắn", "Sort from long to short"], [`<b>${a.join(", ")}</b>`, `<b>${a.join(", ")}</b>`], { lines: [0] });
    let answer = 0;
    for (let i = 0; i + 2 < n; i++) {
      const [x, y, z] = [a[i], a[i + 1], a[i + 2]], ok = y + z > x;
      push(2, ok ? [`${y} + ${z} &gt; ${x}: ghép được`, `${y} + ${z} &gt; ${x}: it closes`] : [`${y} + ${z} ≤ ${x}: không khép`, `${y} + ${z} ≤ ${x}: a gap`], ok ? [`Các bộ sau chỉ ngắn hơn, nên đây là <b>lớn nhất</b>: ${x + y + z}.`, `Later threes are only shorter, so this is <b>the largest</b>: ${x + y + z}.`] : [`Không hai cây nào còn lại đủ cho ${x}. <b>Bỏ nó.</b>`, `No two sticks left can serve ${x}. <b>Drop it.</b>`], { i, ok, lines: ok ? [1, 2, 3] : [1, 2] });
      if (ok) { answer = x + y + z; break; }
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every three");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { win: plain ? best : undefined, lines: [answer ? 3 : 4] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp <b>O(n log n)</b>, sau đó một lượt O(n).", "Sorting is <b>O(n log n)</b>, then one O(n) pass."], { win: plain ? best : undefined });
    push(3, ["Điều nên nhớ", "What to remember"], ["Sau khi sắp xếp chỉ cần kiểm tra <b>một bất đẳng thức</b> thay vì ba. Bài 611 đếm mọi tam giác cũng dựa vào đó.", "Once sorted, <b>one inequality</b> replaces three. 611 counts all triangles on the same basis."], { win: plain ? best : undefined });
    return { nums, a, answer, steps };
  },

  draw(st, g, { nums, a }) {
    const { W } = g, n = a.length, room = Math.min(W - 70, 620), max = Math.max(a[0], ...a.slice(1).map((v, i) => v + (a[i + 2] ?? 0))), len = (v) => Math.max(6, v / max * room), rh = Math.min(34, 220 / n), x0 = W / 2 - room / 2 + 20, C = ["g0", "g1", "g2"], used = {}, src = st.raw ? nums : a;
    src.forEach((v, r) => { const k = used[v] = (used[v] ?? -1) + 1, i = a.indexOf(v) + k, q = st.i ?? st.win, role = q !== undefined && i >= q && i < q + 3 ? i - q : -1, gone = q !== undefined && i < q, y = 6 + rh / 2 + r * rh; g.box("b" + i, x0 + len(v) / 2, y, len(v), rh - 9, { t: "", c: role >= 0 ? C[role] : "soft", fill: role >= 0 ? "solid" : "tint", r: 5, dim: (gone || q !== undefined && role < 0) && .35 }); g.text("v" + i, x0 - 24, y, String(v), { size: Math.min(17, 40 / String(v).length * 1.6), bold: role >= 0, c: role >= 0 ? C[role] : "ink", dim: gone && .5 }); });
    const y2 = 6 + n * rh + 30;
    if (st.i !== undefined) {
      const [x, y, z] = [a[st.i], a[st.i + 1], a[st.i + 2]];
      g.box("A", x0 + len(x) / 2, y2, len(x), 20, { t: "", c: "g0", fill: "solid", r: 4 });
      g.box("B", x0 + len(y) / 2, y2 + 28, len(y), 20, { t: "", c: "g1", fill: "solid", r: 4 });
      g.box("C", x0 + len(y) + len(z) / 2, y2 + 28, len(z), 20, { t: "", c: "g2", fill: "solid", r: 4 });
      g.line("end", x0 + len(x), y2 - 16, x0 + len(x), y2 + 44, { c: st.ok ? "g2" : "red", w: 3, dash: true, layer: 2 });
    }
    g.text("floor", 0, y2 + 54, "");
  },
};
