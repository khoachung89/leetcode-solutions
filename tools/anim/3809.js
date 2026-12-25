const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3809, Best Reachable Tower. One pass: skip towers outside the diamond, keep the one with the higher quality, and on equal quality the smaller coordinates, x first and then y. Viewers play, pause, step or scrub, switch language, change speed and try random towers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[4, 5, 6], [5, 1, 8], [2, 4, 6], [1, 2, 3], [7, 6, 9]], [3, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 5], [2, 1, 7], [3, 1, 9]], [1, 1], 2] },
    ex1: { name: ["Không tháp nào đủ gần", "None close enough"], input: [[[5, 6, 8], [0, 3, 5]], [1, 2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 6), P = []; while (P.length < n) { const x = r(0, 7), y = r(0, 7); if (!P.some((p) => p[0] === x && p[1] === y)) P.push([x, y, r(1, 5)]); } return [P, [r(1, 6), r(1, 6)], r(1, 5)];
  },
  code: [
    ["tốt = chưa có", "best = none"],
    ["với mỗi tháp (x, y, q):", "for each tower (x, y, q):"],
    ["    nếu |x − cx| + |y − cy| > bán kính:   bỏ qua", "    if |x − cx| + |y − cy| > radius:   skip"],
    ["    nếu q lớn hơn,  hoặc q bằng nhau và (x, y) nhỏ hơn:   tốt = tháp này", "    if q is larger,  or q is equal and (x, y) is smaller:   best = this tower"],
    ["return tọa độ của tốt,  hoặc [−1, −1]", "return best's coordinates,  or [−1, −1]"],
  ],

  record([T, c, R]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let b = -1; const log = [], pt = (t) => `(${t[0]}, ${t[1]})`; T.forEach((t, i) => { const d = Math.abs(t[0] - c[0]) + Math.abs(t[1] - c[1]), o = b < 0 ? null : T[b]; let w = "far"; if (d <= R) { const tie = o && t[2] === o[2], win = !o || t[2] > o[2] || (tie && (t[0] < o[0] || (t[0] === o[0] && t[1] < o[1]))); w = win ? (o ? (tie ? "tie" : "up") : "first") : tie ? "losetie" : "low"; if (win) b = i; } if (i < 10) log.push({ i, d, w, b, o }); }); const answer = b < 0 ? [-1, -1] : [T[b][0], T[b][1]], nr = T.filter((t) => Math.abs(t[0] - c[0]) + Math.abs(t[1] - c[1]) <= R).length;
    push(0, ["Tháp nào tới được?", "Which towers can be reached?"], [`Tâm ở ${pt(c)}, bán kính ${R}. Khoảng cách là số bước <b>ngang cộng dọc</b>, nên vùng tới được là hình thoi.`, `The centre is ${pt(c)}, the radius ${R}. Distance is <b>horizontal plus vertical</b> steps, so the reach is a diamond.`], {});
    push(0, b < 0 ? ["Không tháp nào đủ gần", "No tower is close enough"] : [`Tốt nhất là tháp ${pt(T[b])}`, `The best is tower ${pt(T[b])}`], b < 0 ? ["Trả về <b>[−1, −1]</b>.", "Return <b>[−1, −1]</b>."] : [`Trong ${nr} tháp tới được, nó có chất lượng cao nhất: <b>${T[b][2]}</b>.`, `Of ${nr} reachable tower${es(nr)} it has the highest quality: <b>${T[b][2]}</b>.`], { b });
    push(1, ["Sắp xếp các tháp rồi chọn?", "Sort the towers and choose?"], ["Thừa. Chỉ cần tháp <b>tốt nhất</b>, một lượt quét là đủ.", "More than needed. We only want <b>the best</b>, so one pass is enough."], {});
    push(1, ["Hòa thì chọn tháp gần hơn?", "On a tie, the nearer one?"], ["Không. Hòa chất lượng thì so <b>x nhỏ hơn, rồi y nhỏ hơn</b>. Khoảng cách không còn quan trọng.", "No. On equal quality compare <b>smaller x, then smaller y</b>. Distance no longer matters."], {});
    push(2, ["Chưa có tháp nào", "No tower yet"], ["Xét lần lượt từng tháp, luôn giữ tháp tốt nhất tới lúc đó.", "Look at the towers one by one, always keeping the best so far."], { b: -1, k: 0, lines: [0] });
    log.forEach((l) => { const t = T[l.i], q = t[2]; push(2, l.w === "far" ? [`${pt(t)}: cách ${l.d} > ${R}`, `${pt(t)}: distance ${l.d} > ${R}`] : [`${pt(t)}: cách ${l.d}, chất lượng ${q}`, `${pt(t)}: distance ${l.d}, quality ${q}`], { far: ["Ngoài hình thoi, <b>bỏ qua</b> dù chất lượng thế nào.", "Outside the diamond: <b>skip</b>, whatever its quality."], first: ["Tháp tới được đầu tiên: <b>giữ lại</b>.", "The first reachable tower: <b>keep it</b>."], up: [`${q} > ${l.o && l.o[2]}: <b>thay tháp tốt nhất</b>.`, `${q} > ${l.o && l.o[2]}: <b>the new best</b>.`], tie: [`Cùng chất lượng, nhưng ${pt(t)} đứng trước ${l.o && pt(l.o)}: <b>thay</b>.`, `Equal quality, but ${pt(t)} comes before ${l.o && pt(l.o)}: <b>replace</b>.`], losetie: [`Cùng chất lượng, nhưng ${l.o && pt(l.o)} đứng trước: <b>giữ nguyên</b>.`, `Equal quality, but ${l.o && pt(l.o)} comes first: <b>no change</b>.`], low: [`${q} < ${l.o && l.o[2]}: <b>giữ nguyên</b>.`, `${q} < ${l.o && l.o[2]}: <b>no change</b>.`] }[l.w], { b: l.b, at: l.i, k: l.i + 1, far: l.w === "far", lines: l.w === "far" ? [2] : [2, 3] }); });
    end(b < 0 ? ["Không có tháp nào: <b>[−1, −1]</b>.", "None: <b>[−1, −1]</b>."] : [`Đáp án: <b>[${answer.join(", ")}]</b>.`, `The answer: <b>[${answer.join(", ")}]</b>.`], ["Một lượt quét, <b>không cần sắp xếp</b>.", "One pass, <b>no sorting</b>."], ["So nhiều tiêu chí: viết rõ <b>thứ tự ưu tiên</b>, tiêu chí sau chỉ dùng khi tiêu chí trước hòa.", "Several criteria: spell out <b>their order</b>; a later one counts only on a tie."], { b, k: T.length, lines: [4] });
    return { answer, steps, T, c, R, S: Math.min(12, Math.max(6, ...T.map((t) => Math.max(t[0], t[1]) + 1), Math.max(...c) + 1)) };
  },

  draw(st, g, { T, c, R, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const q = Math.min(30, (W - 40) / S, 250 / S), x0 = W / 2 - S * q / 2 + 8, y0 = y + 6, X = (i) => x0 + (i + .5) * q, Y = (j) => y0 + (S - 1 - j + .5) * q;
    for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) { const inn = Math.abs(i - c[0]) + Math.abs(j - c[1]) <= R; g.box(`c${i}_${j}`, X(i), Y(j), q - 1, q - 1, { r: 2, c: inn ? "g0" : "line", fill: inn ? "tint" : "pane" }); }
    for (let i = 0; i < S; i++) { g.text("x" + i, X(i), y0 + S * q + 11, i, { size: 12.5 }); g.text("y" + i, x0 - 11, Y(i), i, { size: 12.5 }); }
    g.box("ct", X(c[0]), Y(c[1]), 9, 9, { r: 5, c: "ink", fill: "solid", layer: 2 }); T.forEach((t, i) => { const best = i === st.b, now = i === st.at; g.box("t" + i, X(t[0]), Y(t[1]), Math.min(24, q - 3), Math.min(24, q - 3), { t: t[2], size: 13.5, bold: true, r: 13, layer: 2, ...look(best ? "g2#" : now ? (st.far ? "red!" : "g1!") : "g1") }); });
    y = y0 + S * q + 28; note("n", ["số: chất lượng; chấm đen: tâm; vùng xanh: tới được", "number: quality; black dot: centre; blue: reachable"], { size: 13 }); if (st.k != null) chips("b", [st.b < 0 ? ["tốt nhất: chưa có", "best: none"] : [`tốt nhất: (${T[st.b][0]}, ${T[st.b][1]})`, `best: (${T[st.b][0]}, ${T[st.b][1]})`]], () => (st.b < 0 ? "" : "g2")); if (st.done) { const a = `[${answer.join(", ")}]`.replace(/-/g, "−"); ans([`đáp án ${a}`, `answer ${a}`]); }
    g.text("floor", 0, y, "");
  },
};
