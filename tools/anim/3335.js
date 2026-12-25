const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3335, Total Characters in String After Transformations I. Only the length is asked, so where a letter stands does not matter. Keep 26 counters: one round slides every counter to the next letter, and the count of z lands on both a and b. Viewers play, pause, step or scrub, switch language, change speed and try random short words and round counts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["wxyyz", 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcyy", 2] },
    ex1: { name: ["Một chữ z đi một vòng", "One z going around"], input: ["z", 27] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => "abmvwxyz"[r(0, 7)]).join(""), r(2, 7)];
  },
  code: [
    ["đếm số chữ mỗi loại trong s", "count each letter in s"],
    ["lặp t lần:", "repeat t times:"],
    ["    mới[chữ kế tiếp của c] = cũ[c]          (c từ a tới y)", "    new[letter after c] = old[c]          (c from a to y)"],
    ["    mới[a] += cũ[z],     mới[b] += cũ[z]", "    new[a] += old[z],     new[b] += old[z]"],
    ["trả về tổng 26 số   (mod 10⁹ + 7)", "return the sum of the 26 counters   (mod 10⁹ + 7)"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007; let C = Array(26).fill(0); for (const c of s) C[c.charCodeAt(0) - 97]++; const C0 = [...C], T = [], big = t > 40, st1 = Math.ceil(t / 12), sum = (v) => v.reduce((a, b) => (a + b) % M, 0); let w = s.length <= 16 ? s : null; const w0 = w; for (let q = 1; q <= t; q++) { const z = C[25], N = Array(26).fill(0); for (let i = 0; i < 25; i++) N[i + 1] = C[i]; N[0] = z; N[1] = (N[1] + z) % M; C = N; if (w != null) { w = [...w].map((c) => (c === "z" ? "ab" : String.fromCharCode(c.charCodeAt(0) + 1))).join(""); if (w.length > 16) w = null; } if (!big && (q % st1 === 0 || q === t)) T.push({ q, C: [...C], z, w, len: sum(C) }); } const answer = sum(C);
    push(0, [`Sau ${num(t)} lượt, chuỗi dài bao nhiêu?`, `How long is the word after ${numE(t)} round${es(t)}?`], ["Mỗi lượt, mọi chữ đổi thành <b>chữ kế tiếp</b>. Riêng z biến thành <b>hai chữ ab</b>.", "Each round, every letter becomes <b>the next one</b>. Only z turns into <b>the two letters ab</b>."], { w: w0 });
    push(0, [`Dài ${num(answer)} chữ`, `It has ${numE(answer)} letter${es(answer)}`], [`Ban đầu dài ${num(s.length)}. Chuỗi dài thêm mỗi khi có chữ z biến đổi.`, `It started with ${numE(s.length)}. It grows whenever a z is changed.`], { w });
    push(1, ["Viết lại cả chuỗi sau mỗi lượt?", "Rewrite the whole word each round?"], ["Chuỗi dài theo <b>cấp số mũ</b>, không viết nổi.", "It grows <b>exponentially</b> and cannot be written out."], { w: w0 });
    push(2, ["Chỉ đếm mỗi chữ có mấy lần", "Just count each letter"], ["Chữ đứng ở đâu cũng biến đổi như nhau, nên <b>26 con số</b> là đủ.", "A letter changes the same way wherever it stands, so <b>26 numbers</b> suffice."], { C: C0, w: w0, len: s.length, lines: [0] });
    T.forEach((o) => push(2, st1 === 1 ? [`Lượt ${num(o.q)}: dài ${num(o.len)}`, `Round ${numE(o.q)}: length ${numE(o.len)}`] : [`Tới lượt ${num(o.q)}: dài ${num(o.len)}`, `Up to round ${numE(o.q)}: length ${numE(o.len)}`], [`Mọi số dịch sang phải một ô. ${o.z ? `<b>${num(o.z)}</b> chữ z thành ${num(o.z)} chữ a và ${num(o.z)} chữ b.` : "Lượt này không có chữ z."}`, `Every number slides one cell right. ${o.z ? `<b>${numE(o.z)}</b> z${es(o.z)} became ${numE(o.z)} a${es(o.z)} and ${numE(o.z)} b${es(o.z)}.` : "No z this time."}`], { ...o, hz: o.z > 0, lines: o.z ? [1, 2, 3] : [1, 2] })); if (big) push(2, [`Lặp ${num(t)} lượt`, `Repeat ${numE(t)} rounds`], ["Mỗi lượt chỉ dời 26 con số.", "Each round just moves 26 numbers."], { lines: [1, 2, 3] });
    end([`Chuỗi dài <b>${num(answer)}</b> chữ.`, `The word has <b>${numE(answer)}</b> letter${es(answer)}.`], ["Mỗi lượt 26 phép: <b>O(n + 26·t)</b>.", "26 steps a round: <b>O(n + 26·t)</b>."], ["Chỉ hỏi tổng số? <b>Gộp những thứ giống nhau</b> và đếm theo loại.", "Only the total asked? <b>Group equal things</b> and count by kind."], { C: big ? null : [...C], w, lines: [4] });
    return { answer, steps, big };
  },

  draw(st, g, { big, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.w != null) { note("wn", ["chuỗi lúc này:", "the word now:"], { size: 13 }); const f = st.w; cells("w", [...f], (ch) => (ch === "z" ? "red" : "g0"), { idx: false, max: 32, h: 28 }); } else note("wl", ["(chuỗi đã quá dài để viết ra)", "(the word is too long to write out)"], { size: 13 });
    if (st.C) { note("cn", ["26 bộ đếm:", "the 26 counters:"], { size: 13 }); const u = Math.min(38, (W - 8) / 13), y0 = y; for (let i = 0; i < 26; i++) { const x = W / 2 + (i % 13 - 6) * u, yy = y0 + 22 + Math.floor(i / 13) * 48, v = st.C[i]; g.box("c" + i, x, yy, u - 3, 42, { t: "", r: 5, ...look(st.hz && i < 2 ? "g2!" : v ? (i === 25 ? "red" : "g1") : "-") }); g.text("l" + i, x, yy - 11, String.fromCharCode(97 + i), { size: 13 }); g.text("v" + i, x, yy + 8, v || "", { size: String(v).length > 2 ? 11 : 15, bold: true }); } y = y0 + 96; note("n", ["đỏ: z sắp thành ab; xanh lá: vừa nhận từ z", "red: z, about to be ab; green: just came from z"], { size: 13 }); if (st.len != null && !st.done) chips("z", [[`tổng: ${st.len}`, `sum: ${st.len}`]], () => "g4"); }
    if (st.done) ans([`${answer} chữ`, `${answer} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
