const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3034, Number of Subarrays That Match a Pattern I. Turn the array into its steps: up, flat or down. A matching block is then just the pattern appearing among the steps, so slide the pattern along and compare. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and patterns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 5, 3, 4, 4, 1, 6], [1, 0, -1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6], [1, 1]] },
    ex1: { name: ["Không khớp chỗ nào", "No place matches"], input: [[3, 2, 1], [1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9); return [arr(n, () => r(1, 5)), arr(r(1, 2), () => r(-1, 1))];
  },
  code: [
    ["bước[i] = dấu của nums[i + 1] − nums[i]          (▲ lên,   = đứng yên,   ▼ xuống)", "step[i] = sign of nums[i + 1] − nums[i]          (▲ up,   = flat,   ▼ down)"],
    ["với mỗi chỗ bắt đầu s:", "for each start s:"],
    ["    so mẫu với bước[s],  bước[s + 1], ...          (sai một chỗ là dừng)", "    compare the pattern with step[s],  step[s + 1], ...          (stop at the first mismatch)"],
    ["    khớp hết:   đếm += 1", "    all equal:   count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([A, P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = P.length, S = [], sm = n <= 12, sg = (v) => (v > 0 ? "▲" : v < 0 ? "▼" : "="); for (let i = 0; i + 1 < n; i++) S.push(Math.sign(A[i + 1] - A[i])); const M = [], T = []; for (let s = 0; s + m < n; s++) { let q = 0; while (q < m && S[s + q] === P[q]) q++; if (q === m) M.push(s); if (sm) T.push({ s, q, ok: q === m, M: [...M] }); } const answer = M.length, pt = P.map(sg).join(" ");
    const wv = { 1: "lên", 0: "đứng yên", "-1": "xuống" }, we = { 1: "up", 0: "flat", "-1": "down" };
    push(0, ["Đếm đoạn có các bước đúng mẫu", "Count blocks whose steps fit a pattern"], m <= 6 ? [`Mẫu: <b>${P.map((v) => wv[v]).join(", ")}</b>. Đoạn dài hơn mẫu một số.`, `The pattern: <b>${P.map((v) => we[v]).join(", ")}</b>. A block has one more number than it.`] : ["Mẫu gồm các bước lên, đứng yên, xuống.", "The pattern lists steps up, flat and down."], {});
    push(0, [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], answer ? [`Bắt đầu ở vị trí <b>${M.length > 8 ? M.slice(0, 8).join(", ") + ", …" : M.join(", ")}</b>.`, `Starting at <b>${M.length > 8 ? M.slice(0, 8).join(", ") + ", …" : M.join(", ")}</b>.`] : ["Không đoạn nào khớp.", "No block fits."], { SS: true, M });
    push(1, ["So các con số với nhau?", "Compare the numbers themselves?"], ["Độ lớn không quan trọng, chỉ cần biết <b>lên, bằng hay xuống</b>.", "The values do not matter, only <b>up, flat or down</b>."], {});
    push(2, ["Đổi dãy số thành dãy bước", "Turn numbers into steps"], [`${num(n)} số cho <b>${num(n - 1)}</b> bước. Giờ chỉ cần tìm mẫu trong dãy bước.`, `${numE(n)} numbers give <b>${numE(n - 1)}</b> step${es(n - 1)}. Now look for the pattern among them.`], { SS: true, M: [], lines: [0] });
    T.forEach((t) => push(2, [`Đặt mẫu ở vị trí ${t.s}: ${t.ok ? "khớp" : "không khớp"}`, `Pattern at ${t.s}: ${t.ok ? "it fits" : "no fit"}`], t.ok ? ["Mọi bước đều đúng: <b>đếm thêm 1</b>.", "Every step agrees: <b>count one more</b>."] : [`Bước thứ ${t.q + 1} cần <b>${sg(P[t.q])}</b> nhưng gặp <b>${sg(S[t.s + t.q])}</b>.`, `Step ${t.q + 1} should be <b>${sg(P[t.q])}</b> but is <b>${sg(S[t.s + t.q])}</b>.`], { SS: true, ...t, lines: t.ok ? [1, 2, 3] : [1, 2] })); if (!sm) push(2, ["Trượt mẫu dọc theo dãy bước", "Slide the pattern along the steps"], ["Sai một chỗ là bỏ, sang chỗ tiếp theo.", "Drop a start at its first mismatch."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> đoạn khớp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> fitting block${es(answer)}.`], ["Mỗi chỗ so nhiều nhất m bước: <b>O(n · m)</b>.", "At most m comparisons per start: <b>O(n · m)</b>."], ["Đổi dãy sang dạng khác, bài thành <b>tìm chuỗi con</b>. Khi n lớn thì dùng KMP.", "Rewrite the data and it becomes <b>substring search</b>. For large n use KMP."], { SS: true, M, lines: [4] });
    return { answer, steps, A, P, S, n, m, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, P, S, n, m, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = (v) => (v > 0 ? "▲" : v < 0 ? "▼" : "="), cs = (v) => (v > 0 ? "g2" : v < 0 ? "g1" : "g0"); if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const on = st.s != null, inM = (i) => st.M && !on && st.M.some((s) => i >= s && i <= s + m), big = Math.max(...A) > 9999; const c0 = Math.min(44, (W - 14) / n); if (big) cells("a", A.map((v, i) => i), (v, i) => (on ? (i >= st.s && i <= st.s + m ? "g3" : "-") : inM(i) ? "g3" : ""), { max: 44, idx: false }); else bars("a", A, 84, (v, i) => (on ? (i >= st.s && i <= st.s + m ? "g3" : "-") : inM(i) ? "g3" : ""), { max: 44, idx: true }); if (st.SS) { note("sn", ["các bước:", "steps:"], { size: 13 }); const C = cells("s", S.map(sg), (v, i) => (on && (i < st.s || i >= st.s + m) ? "-" : cs(S[i])), { max: c0, h: 28, size: 15, idx: false }); if (on) { P.forEach((v, q) => g.box("p" + q, C.X(st.s + q), y + 16, C.c - (C.c > 24 ? 5 : 3), 28, { t: sg(v), size: 15, bold: true, r: 6, ...look(q < st.q ? "g2!" : q === st.q ? "red#" : "soft") })); y += 38; } } } 
    if (st.s == null && sm) chips("p", [[`mẫu: ${P.map(sg).join(" ")}`, `pattern: ${P.map(sg).join(" ")}`]], () => "soft", { size: 14 }); if (st.M && sm && !st.done) chips("z", [[`đếm: ${st.M.length}`, `count: ${st.M.length}`]], () => "g4", { size: 13 });
    if (st.done) ans([`${out} đoạn`, `${outE} ${one ? "block" : "blocks"}`]);
    g.text("floor", 0, y, "");
  },
};
