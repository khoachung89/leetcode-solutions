const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 821, Shortest Distance to a Character. One pass measures from the left, one from the right, and the smaller wins. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a two-pass array visualizer.",
  limit: 40,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["loveleetcode", "e"] },
    end: { name: ["Chỉ có ở cuối", "Only at the end"], input: ["aaab", "b"] },
    both: { name: ["Hai đầu", "At both ends"], input: ["xaaax", "x"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), a = Array.from({ length: 6 + f(5) }, () => "abcdf"[f(5)]); a[f(a.length)] = "e"; if (f(3)) a[f(a.length)] = "e"; return [a.join(""), "e"]; },
  code: [
    "last = -n",
    "for i in range(n):",
    "    if s[i] == c: last = i",
    "    answer[i] = i - last",
    "last = 2 * n",
    "for i in range(n - 1, -1, -1):",
    "    if s[i] == c: last = i",
    "    answer[i] = min(answer[i], last - i)",
    "return answer",
  ],

  record([s, c]) {
    const n = s.length, spots = [...s].map((x, i) => x === c ? i : -1).filter((i) => i >= 0), plain = [...s].map((_, i) => Math.min(...spots.map((j) => Math.abs(i - j)))), L = Array(n).fill(null), R = Array(n).fill(null), A = Array(n).fill(null), steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, L: [...L], R: [...R], A: [...A], ...extra }), span = (a, b) => a === b ? [`Vị trí ${a}`, `Place ${a}`] : [`Vị trí ${a} tới ${b}`, `Places ${a} to ${b}`];

    push(0, [`Mỗi chữ cách chữ ${c} gần nhất bao xa?`, `How far is each letter from an ${c}?`.replace("an " + c, ("aeiou".includes(c) ? "an " : "a ") + c)], [`Với mỗi vị trí, tìm khoảng cách tới chữ <b>${c}</b> gần nhất, ở bên trái hay bên phải đều được.`, `For each place, find the distance to the nearest <b>${c}</b>, on either side.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { A: plain });
    push(1, ["Từ mỗi vị trí dò ra hai bên?", "Search outwards from every place?"], ["Chữ cần tìm có thể ở rất xa: chậm nhất là <b>O(n²)</b>.", "The letter may be far away: at worst <b>O(n²)</b>."]);
    push(1, ["Gần nhất chỉ có thể ở hai phía", "The nearest is on one of two sides"], [`Chữ ${c} gần nhất <b>bên trái</b> và gần nhất <b>bên phải</b>. Mỗi phía một lượt đi, rồi lấy số nhỏ hơn.`, `The nearest ${c} <b>on the left</b> and the nearest <b>on the right</b>. One pass for each, then take the smaller.`]);

    // Left to right, one step for each stretch that shares the same letter behind it.
    if (spots[0] > 0) { for (let i = 0; i < spots[0]; i++) L[i] = "∞"; const [vi, en] = span(0, spots[0] - 1); push(2, [`${vi}: chưa gặp ${c}`, `${en}: no ${c} yet`], ["Coi như <b>rất xa</b>.", "Treat it as <b>very far</b>."], { now: [0, spots[0] - 1], side: "L", lines: [0, 1, 2, 3] }); }
    spots.forEach((p, k) => { const e = (spots[k + 1] ?? n) - 1; for (let i = p; i <= e; i++) L[i] = i - p; const [vi, en] = span(p, e); push(2, [`${vi}: đếm từ ${p}`, `${en}: count from ${p}`], [`Gặp <b>${c}</b> thì về 0, rồi mỗi bước <b>tăng 1</b>.`, `At <b>${c}</b> back to 0, then <b>one more</b> each step.`], { now: [p, e], src: p, side: "L", lines: [1, 2, 3] }); });
    // Right to left.
    const back = [...spots].reverse(), min = (i) => { A[i] = Math.min(L[i] === "∞" ? 1e9 : L[i], R[i] === "∞" ? 1e9 : R[i]); };
    if (back[0] < n - 1) { for (let i = n - 1; i > back[0]; i--) { R[i] = "∞"; min(i); } const [vi, en] = span(back[0] + 1, n - 1); push(2, [`Đi ngược. ${vi}: chưa gặp ${c}`, `Going back. ${en}: no ${c} yet`], ["Bên phải không có, <b>giữ số bên trái</b>.", "Nothing on the right, <b>keep the left number</b>."], { now: [back[0] + 1, n - 1], side: "R", lines: [4, 5, 6, 7] }); }
    back.forEach((p, k) => { const b = (back[k + 1] ?? -1) + 1; for (let i = p; i >= b; i--) { R[i] = p - i; min(i); } const [vi, en] = span(b, p); push(2, [`Đi ngược. ${vi}: đếm từ ${p}`, `Going back. ${en}: count from ${p}`], ["Lấy <b>số nhỏ hơn</b> trong hai hàng.", "Take the <b>smaller</b> of the two rows."], { now: [b, p], src: p, side: "R", lines: [5, 6, 7] }); });
    if (A.join() !== plain.join()) throw new Error("recorded run differs from measuring to every spot");

    push(3, ["Xong", "Done"], [`Trả về <b>[${A.join(", ")}]</b>.`, `Return <b>[${A.join(", ")}]</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt: thời gian <b>O(n)</b>. Ngoài kết quả ra, bộ nhớ <b>O(1)</b>: hai hàng giữa chỉ vẽ cho dễ thấy.", "Two passes: <b>O(n)</b> time. Beyond the result, <b>O(1)</b> memory: the two middle rows are drawn only to be seen."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đáp án phụ thuộc <b>cả hai phía</b>? Đi một lượt xuôi, một lượt ngược. Bài 238 và 135 cũng vậy.", "When the answer depends on <b>both sides</b>, go once forward and once backward. 238 and 135 do the same."]);
    return { s, c, answer: A, steps };
  },

  draw(st, g, { s, c }) {
    const { W } = g, n = s.length, lab = 68, p = Math.min(56, (W - lab - 12) / Math.max(n, 4)), b = p - Math.min(6, p * .16), x0 = W / 2 - (lab + n * p) / 2 + lab, X = (i) => x0 + (i + .5) * p, Y = [8 + p / 2, 0, 0, 0].map((y, r) => 8 + p / 2 + r * (p + 14) + (r ? 14 : 0)), inn = (i) => st.now && i >= st.now[0] && i <= st.now[1], z = b * .52;
    [...s].forEach((ch, i) => g.box("s" + i, X(i), Y[0], b, b, { t: ch, size: z, c: ch === c ? "g1" : "g0", fill: ch === c ? "tint" : "pane", on: st.src === i, dim: st.now && !inn(i) && st.src !== i && .5 }));
    [["L", ["trái", "left"], "g3", 1], ["R", ["phải", "right"], "g4", 2], ["A", ["gần nhất", "nearest"], "g2", 3]].forEach(([k, words, col, r]) => {
      if (st[k].some((v) => v !== null)) g.text("l" + k, x0 - lab / 2 - 2, Y[r], words, { size: 14, c: col });
      st[k].forEach((v, i) => { if (v !== null) { const t = String(v), hot = inn(i) && (st.side === k || k === "A"); g.box(k + i, X(i), Y[r], b, b, { t, size: Math.min(z, (b - 4) / t.length * 1.7), c: col, fill: k === "A" || hot ? "tint" : "pane", on: hot }); } });
    });
    g.text("floor", 0, Y[3] + p / 2 + 8, "");
  },
};
