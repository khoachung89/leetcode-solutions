const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3844, Longest Almost-Palindromic Substring. Grow palindromes from every centre. At the first mismatch only two letters can be the one to delete, so branch twice, skip it, and keep growing. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["xabcbda"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abca"] },
    ex1: { name: ["Đã đối xứng sẵn", "Already a palindrome"], input: ["abba"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["với mỗi tâm (một chữ, hoặc giữa hai chữ):", "for each centre (a letter, or between two letters):"],
    ["    mở rộng khi s[l] = s[r],   dừng ở cặp lệch đầu tiên (l, r)", "    grow while s[l] = s[r],   stop at the first mismatch (l, r)"],
    ["    chạm cả hai đầu chuỗi:   return n", "    both ends reached:   return n"],
    ["    bỏ s[l],  mở rộng tiếp từ (l − 1, r)", "    skip s[l],  keep growing from (l − 1, r)"],
    ["    bỏ s[r],  mở rộng tiếp từ (l, r + 1)", "    skip s[r],  keep growing from (l, r + 1)"],
    ["    tốt nhất = độ dài lớn nhất đã phủ", "    best = longest span covered"],
    ["return tốt nhất", "return best"],
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, ex = (l, q) => { while (l >= 0 && q < n && S[l] === S[q]) { l--; q++; } return [l, q]; }; let best = 0, w = null; const log = [];
    for (let c = 0; c < 2 * n - 1; c++) { const a0 = c >> 1, b0 = (c + 1) >> 1, [l, q] = ex(a0, b0); const o = { a0, b0, l, q, L: null, R: null }; let m = 0, bw = null; if (l < 0 && q >= n) { m = n; bw = { a: 0, b: n - 1, x: a0 }; } if (l >= 0) { const [u, v] = ex(l - 1, q); o.L = { a: u + 1, b: v - 1, x: l, len: v - u - 1 }; if (o.L.len > m) { m = o.L.len; bw = o.L; } } if (q < n) { const [u, v] = ex(l, q + 1); o.R = { a: u + 1, b: v - 1, x: q, len: v - u - 1 }; if (o.R.len > m) { m = o.R.len; bw = o.R; } } if (m > best) { best = m; w = { ...o, ...bw, m, full: l < 0 && q >= n }; log.push(w); } }
    const answer = best, sub = (z) => S.slice(z.a, z.b + 1), del = (z) => S.slice(z.a, z.x) + S.slice(z.x + 1, z.b + 1);
    push(0, ["Xóa đúng một chữ là đối xứng", "Delete exactly one letter to mirror"], ["Một đoạn liền nhau là gần đối xứng nếu xóa <b>đúng một chữ</b> thì đọc xuôi ngược như nhau.", "A contiguous part is almost a palindrome if deleting <b>exactly one letter</b> makes it read the same both ways."], {});
    push(0, [`Dài nhất là ${answer}`, `The longest is ${answer}`], [`Đoạn <b>${sub(w)}</b>, xóa ${S[w.x]} còn ${del(w)}.`, `The part <b>${sub(w)}</b>: delete ${S[w.x]} to get ${del(w)}.`], { w });
    push(1, ["Thử mọi đoạn, mọi chữ để xóa?", "Try every part and every deletion?"], ["Chuỗi dài 2500 sẽ cần cỡ <b>10¹³</b> bước.", "A string of 2500 letters would need about <b>10¹³</b> steps."], {});
    push(1, ["Gặp lệch thì dừng luôn?", "Stop at the first mismatch?"], ["Đó là bài đối xứng thường. Ở đây còn <b>một lần được bỏ qua</b>, phải dùng nó.", "That is the plain palindrome problem. Here we still have <b>one free skip</b>, so use it."], {});
    push(2, ["Mở rộng từ mỗi tâm", "Grow from every centre"], [`Có ${2 * n - 1} tâm: ${n} chữ và ${n - 1} khe giữa hai chữ.`, `There are ${2 * n - 1} centres: ${n} letters and ${n - 1} gaps between letters.`], { lines: [0] });
    log.slice(0, -1).slice(-2).forEach((z) => push(2, [`Tâm ${z.a0 === z.b0 ? `ở ${z.a0}` : `giữa ${z.a0} và ${z.b0}`}: dài ${z.m}`, `Centre ${z.a0 === z.b0 ? `at ${z.a0}` : `between ${z.a0} and ${z.b0}`}: length ${z.m}`], [`Bỏ ${S[z.x]}, phủ được <b>${sub(z)}</b>.`, `Skip ${S[z.x]} and cover <b>${sub(z)}</b>.`], { w: z, best: z.m, lines: [1, 3, 4, 5] }));
    const where = w.a0 === w.b0 ? [`ở ${w.a0}`, `at ${w.a0}`] : [`giữa ${w.a0} và ${w.b0}`, `between ${w.a0} and ${w.b0}`];
    push(2, [`Tâm ${where[0]}: mở rộng`, `Centre ${where[1]}: grow`], w.full ? ["Chạm cả hai đầu, chuỗi vốn đã đối xứng. Xóa <b>chữ ở giữa</b> vẫn đối xứng.", "Both ends reached: a palindrome already. Deleting <b>a middle letter</b> keeps it one."] : w.q - w.l - 1 > 0 ? [`Khớp được <b>${S.slice(w.l + 1, w.q)}</b>${w.l >= 0 && w.q < n ? `, rồi lệch: ${S[w.l]} và ${S[w.q]}` : ", rồi chạm một đầu chuỗi"}.`, `<b>${S.slice(w.l + 1, w.q)}</b> matches${w.l >= 0 && w.q < n ? `, then a mismatch: ${S[w.l]} and ${S[w.q]}` : ", then one end is reached"}.`] : [`Lệch ngay từ đầu: ${S[w.l]} và ${S[w.q]}.`, `A mismatch at once: ${S[w.l]} and ${S[w.q]}.`], { g: [w.l, w.q], best: log.at(-2)?.m || 0, lines: w.full ? [1, 2] : [1] });
    if (!w.full) [["L", 3], ["R", 4]].forEach(([k, ln]) => { const z = w[k]; if (z) push(2, [`Bỏ ${S[z.x]} ở vị trí ${z.x}: dài ${z.len}`, `Skip ${S[z.x]} at place ${z.x}: length ${z.len}`], [`Mở rộng tiếp, phủ được <b>${sub(z)}</b>.`, `Keep growing and cover <b>${sub(z)}</b>.`], { w: z, best: Math.max(log.at(-2)?.m || 0, k === "R" && w.L ? w.L.len : 0, z.len), lines: [ln, 5] }); });
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Khoảng 2n tâm, mỗi tâm mở rộng ba lần: <b>O(n²)</b>.", "About 2n centres, three growths each: <b>O(n²)</b>."], ["Được bỏ qua một lần? Đi bình thường tới <b>chỗ lệch đầu tiên</b> rồi mới rẽ nhánh.", "One skip allowed? Go on normally to <b>the first mismatch</b>, then branch."], { w, best: answer, lines: [6] });
    return { answer, steps, S, n };
  },

  draw(st, g, { S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w = st.w, gg = st.g; note("sn", ["chuỗi s", "the string s"], { size: 13 }); const c = cells("s", [...S], (v, i) => (w ? (i === w.x ? "g1!" : i >= w.a && i <= w.b ? "g2" : "") : gg ? (i > gg[0] && i < gg[1] ? "g2!" : i === gg[0] || i === gg[1] ? "red!" : "") : ""), { max: 48, h: 40 });
    if (w) { const L = []; for (let i = w.a; i <= w.b; i++) if (i !== w.x) L.push(i); const y1 = c.y + 40, dp = Math.floor(L.length / 2); for (let q = 0; q < dp; q++) { const a = c.X(L[q]), b = c.X(L[L.length - 1 - q]), d = 6 + 13 * (dp - 1 - q); g.line("u" + q, a, y1, a, y1 + d, { c: "g2", w: 1.8 }); g.line("v" + q, b, y1, b, y1 + d, { c: "g2", w: 1.8 }); g.line("h" + q, a, y1 + d, b, y1 + d, { c: "g2", w: 1.8 }); } y = y1 + 6 + 13 * dp + 6; note("wn", ["cam: chữ bị xóa; vạch nối: hai chữ giống nhau", "orange: the deleted letter; links: equal letters"], { size: 13 }); cells("d", L.map((i) => S[i]), () => "g2", { max: 48, h: 36, idx: false }); }
    if (st.best) chips("b", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
