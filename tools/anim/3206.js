const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3206, Alternating Groups I. Each group of three is fixed by its middle tile, so count the tiles that differ from both neighbours on the circle, wrapping around at the two ends. Viewers play, pause, step or scrub, switch language, change speed and try random circles of 4 to 9 tiles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1]] },
    ex1: { name: ["Xen kẽ hoàn toàn", "Fully alternating"], input: [[0, 1, 0, 1, 0, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(0, 1))];
  },
  code: [
    "n = len(colors)",
    "count = 0",
    "for i in range(n):",
    "    if colors[i] != colors[i - 1] and colors[i] != colors[(i + 1) % n]:",
    "        count += 1",
    "return count",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = [...A, ...A]; let plain = 0; for (let i = 0; i < n; i++) if (D[i] !== D[i + 1] && D[i + 1] !== D[i + 2]) plain++;
    let answer = 0; const mk = Array(n).fill(null); let lin = 0; for (let i = 1; i + 1 < n; i++) if (A[i] !== A[i - 1] && A[i] !== A[i + 1]) lin++;
    const all = A.map((v, i) => v !== A[(i + n - 1) % n] && v !== A[(i + 1) % n]), none = [...mk], m = A.map((_, i) => (i === 0 || i === n - 1 ? null : all[i]));
    push(0, [`${n} viên gạch xếp thành vòng tròn`, `${n} tiles in a circle`], ["Đếm các bộ <b>ba viên liền nhau</b> mà viên giữa khác màu với cả hai viên bên cạnh. Viên cuối nằm cạnh viên đầu.", "Count the groups of <b>three in a row</b> whose middle tile differs from both sides. The last tile sits next to the first."], { i: -1, mk: none });
    push(0, [`Có ${plain} bộ`, `There ${plain === 1 ? "is 1 group" : `are ${plain} groups`}`], [plain ? "Dấu ✓ nằm ở <b>viên giữa</b> của mỗi bộ." : "Không viên nào khác màu với cả hai bên.", plain ? "Each ✓ marks the <b>middle tile</b> of a group." : "No tile differs from both of its sides."], { i: -1, mk: all.map((v) => v || null), c: plain });
    push(1, [`Duyệt thẳng như mảng thường: ${lin}`, `Scan it like a plain array: ${lin}`], [`Viên 0 và viên ${n - 1} không bao giờ được làm viên giữa. ${lin === plain ? "Lần này may mà vẫn đúng." : `Đếm thiếu <b>${plain - lin}</b> bộ.`}`, `Tiles 0 and ${n - 1} never get to be the middle. ${lin === plain ? "It happens to be right this time." : `That misses <b>${plain - lin}</b>.`}`], { i: -1, mk: m, c: lin, gap: 1 });
    push(1, ["Mỗi bộ có đúng một viên giữa", "Each group has exactly one middle"], ["Vậy chỉ cần hỏi từng viên: có <b>khác cả hai bên</b> không? Dùng phép chia lấy dư để nối hai đầu.", "So ask each tile: does it <b>differ from both sides</b>? A remainder joins the two ends."], { i: -1, mk: none });
    for (let i = 0; i < n; i++) { const a = (i + n - 1) % n, b = (i + 1) % n, l = A[a] !== A[i], q = A[b] !== A[i]; mk[i] = l && q; if (mk[i]) answer++;
      const w = i === 0 ? [` Bên trái của viên 0 là viên ${a}.`, ` To the left of tile 0 is tile ${a}.`] : i === n - 1 ? [` Bên phải của viên ${i} là viên 0.`, ` To the right of tile ${i} is tile 0.`] : ["", ""];
      push(2, mk[i] ? [`Viên ${i} khác cả hai bên: ${answer}`, `Tile ${i} differs from both: ${answer}`] : [`Viên ${i} không tính`, `Tile ${i} does not count`], mk[i] ? [`Giữa là ${A[i]}, hai bên đều là ${A[a]}.${w[0]}`, `The middle is ${A[i]}, both sides are ${A[a]}.${w[1]}`] : [`${!l && !q ? "Cả hai viên bên cạnh" : `Viên ${l ? b : a}`} cũng màu ${A[i]}.${w[0]}`, `${!l && !q ? "Both neighbours are" : `Tile ${l ? b : a} is`} also ${A[i]}.${w[1]}`], { i, mk: [...mk], c: answer, lines: mk[i] ? [2, 3, 4] : [2, 3] }); }
    if (answer !== plain) throw new Error("differs from the doubled array");
    end([`Số bộ xen kẽ: <b>${answer}</b>.`, `Alternating groups: <b>${answer}</b>.`], ["Mỗi viên nhìn hai bên một lần: <b>O(n)</b>, không cần nhân đôi mảng.", "Each tile looks at its two sides once: <b>O(n)</b>, with no doubled array."], ["Mảng vòng tròn: dùng <b>(i + 1) % n</b> và <b>(i − 1 + n) % n</b> thay cho xử lý riêng hai đầu.", "On a circular array use <b>(i + 1) % n</b> and <b>(i − 1 + n) % n</b> instead of special cases at the ends."], { i: -1, mk: all, c: answer, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 32; const R0 = n > 40 ? 120 : 84, Q = ring("a", A, (v, i) => (v ? "g3#" : "g3"), { R: R0 });
    const near = (i) => [(i + n - 1) % n, i, (i + 1) % n];
    if (st.i >= 0) near(st.i).forEach((j, q) => { const [a, b] = Q.at(j), s = 2 * Q.r + 7; g.box("f" + q, a, b, s, s, { t: "", r: s / 2, c: "g1", fill: "none", on: q === 1, dash: q !== 1, layer: 0 }); });
    if (st.gap) { const [a, b] = Q.at(-.5, R0 - Q.r - 4), [c, d] = Q.at(-.5, R0 + Q.r + 4); g.line("gap", a, b, c, d, { c: "red", w: 4 }); }
    if (n <= 20) A.forEach((_, i) => { const [a, b] = Q.at(i, R0 + Q.r + 20); if (st.mk[i] !== null) g.text("m" + i, a, b, st.mk[i] ? "✓" : "✗", { size: 18, bold: true, c: st.mk[i] ? "g2" : "red" }); const [c, d] = Q.at(i, R0 - Q.r - 16); g.text("x" + i, c, d, "#" + i, { size: 12.5 }); });
    if (st.c !== undefined) { g.text("c", W / 2, Q.cy - 8, st.c, { size: 28, bold: true, c: st.gap && st.c !== answer ? "red" : "g2" }); g.text("cl", W / 2, Q.cy + 25, ["bộ", "found"], { size: 13 }); }
    y += 28; if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
