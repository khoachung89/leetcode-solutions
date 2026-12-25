const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2981, Find Longest Special Substring That Occurs Thrice I. A run of length L holds L − k + 1 copies of the block of length k. Add that up over the runs of each letter, and take the largest k that reaches three. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of a few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbbaabbbbaaab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaa"] },
    ex1: { name: ["Không có gì gặp ba lần", "Nothing appears three times"], input: ["abcdef"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < r(5, 11)) s += "ab"[r(0, 1)].repeat(r(1, 5)); return [s.slice(0, 14)];
  },
  code: [
    ["chia chuỗi thành các đoạn cùng chữ", "split the string into runs of one letter"],
    ["với mỗi chữ và mỗi độ dài k:", "for each letter and each length k:"],
    ["    một đoạn dài L chứa L − k + 1 bản của khối dài k", "    a run of length L holds L − k + 1 copies of the block of length k"],
    ["    số bản = tổng trên các đoạn của chữ đó", "    copies = sum over the runs of that letter"],
    ["    số bản ≥ 3:   k là một ứng viên", "    copies ≥ 3:   k is a candidate"],
    ["trả về k lớn nhất,     hoặc −1          (chỉ cần ba đoạn dài nhất: max(a − 2,  min(a − 1, b),  c))", "return the largest k,     or −1          (three longest runs suffice: max(a − 2,  min(a − 1, b),  c))"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 16, RN = []; for (let i = 0; i < n; ) { let j = i; while (j < n && s[j] === s[i]) j++; RN.push([s[i], i, j - i]); i = j; } const U = [...new Set(s)].sort(), T = [], MX = RN.reduce((m, q) => Math.max(m, q[2]), 0); let best = 0, W1 = null; const C = {}; for (const c of U) { const L = RN.filter((q) => q[0] === c), K = []; let v = 0; for (let k = 1; k <= MX; k++) { const m = L.reduce((t, q) => t + Math.max(0, q[2] - k + 1), 0); K.push(m); if (m >= 3) v = k; } const at = []; if (v) for (const q of L) for (let p = q[1]; p + v <= q[1] + q[2]; p++) at.push(p); if (v > best) { best = v; W1 = { ch: c, v, at: at.slice(0, 5), all: at.length }; } C[c] = K; T.push({ ch: c, L: L.map((q) => q[2]), v, W1: v ? { ch: c, v, at: at.slice(0, 5), all: at.length } : null, m: best, C: Object.fromEntries(Object.entries(C)) }); } const answer = best || -1;
    push(0, ["Khối một chữ gặp ít nhất ba lần", "A one-letter block met three times"], ["Tìm khối <b>dài nhất</b>. Các lần gặp được phép chồng nhau.", "Find the <b>longest</b> one. Its copies may overlap."], {});
    push(0, answer > 0 ? [`Dài nhất là ${answer}`, `The longest has length ${answer}`] : ["Không có khối nào", "There is none"], answer > 0 ? [`Khối <b>${W1.ch.repeat(answer)}</b> gặp <b>${W1.all}</b> lần.`, `The block <b>${W1.ch.repeat(answer)}</b> appears <b>${W1.all}</b> times.`] : ["Đáp án là <b>−1</b>.", "The answer is <b>−1</b>."], { W1 });
    push(1, ["Liệt kê mọi chuỗi con rồi đếm?", "List all substrings and count?"], ["Được với 50 chữ, nhưng phần lớn chuỗi con <b>lẫn nhiều chữ</b>, phí công.", "Fine for 50 letters, but most substrings <b>mix letters</b> and are wasted work."], {});
    push(2, ["Chia thành các đoạn cùng chữ", "Split into runs of one letter"], [`Có <b>${RN.length}</b> đoạn. Khối dài k trượt trong đoạn dài L được <b>L − k + 1</b> chỗ.`, `There ${RN.length === 1 ? "is" : "are"} <b>${RN.length}</b> run${es(RN.length)}. A block of length k fits a run of length L in <b>L − k + 1</b> places.`], { rn: true, C: {}, lines: [0, 1, 2] });
    const TT = T.length > 7 ? [...T.slice(0, 5), T.at(-1)] : T;
    TT.forEach((t) => push(2, [`Chữ ${t.ch}: đoạn dài ${t.L.length > 6 ? t.L.slice(0, 6).join(", ") + ", …" : t.L.join(", ")}`, `Letter ${t.ch}: runs of ${t.L.length > 6 ? t.L.slice(0, 6).join(", ") + ", …" : t.L.join(", ")}`], t.v ? [`Dài <b>${t.v}</b> có ${t.L.filter((l) => l >= t.v).map((l) => l - t.v + 1).join(" + ")} = <b>${t.W1.all}</b> bản, dài hơn thì không đủ ba.`, `Length <b>${t.v}</b> has ${t.L.filter((l) => l >= t.v).map((l) => l - t.v + 1).join(" + ")} = <b>${t.W1.all}</b> copies; anything longer has fewer than three.`] : ["Chưa đủ ba bản ở độ dài nào.", "No length reaches three copies."], { ...t, lines: [1, 2, 3, 4] }));
    end(answer > 0 ? [`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`] : ["Không có khối nào gặp ba lần: <b>−1</b>.", "No block appears three times: <b>−1</b>."], ["Đếm theo đoạn, hoặc dùng công thức ba đoạn dài nhất: <b>O(n)</b>.", "Count by runs, or use the formula on the three longest: <b>O(n)</b>."], ["Đếm khối giống nhau? Đi theo <b>từng đoạn</b>, đừng đi theo từng chuỗi con.", "Counting equal blocks? Go <b>run by run</b>, not substring by substring."], { W1, C: T.at(-1).C, fin: true, lines: [5] });
    return { answer, steps, s, sm, n, U: U.slice(0, 7), MX, answer };
  },

  draw(st, g, { s, sm, n, U, MX, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const co = ["g0", "g1", "g3", "g4"], cl = (c) => co[U.indexOf(c) % 4], w = st.W1; if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { cells("a", [...s], (c) => (st.ch ? (c === st.ch ? cl(c) : "-") : st.rn ? cl(c) : ""), { max: 38 }); if (w) { note("wn", w.all > 5 ? ["năm bản đầu:", "the first five copies:"] : ["các bản:", "the copies:"], { size: 13 }); table("w", w.at.map((p) => Array.from({ length: n }, (_, i) => (i >= p && i < p + w.v ? w.ch : ""))), (v) => (v ? "g2!" : "-"), { max: Math.min(38, (W - 14) / n), h: 22, size: 13 }); } if (st.C && MX <= 14 && U.some((c) => st.C[c])) { const R = U.filter((c) => st.C[c]); note("cn", ["số bản của mỗi độ dài k:", "copies for each length k:"], { size: 13 }); if (R.length) table("c", R.map((c) => st.C[c]), (v, i, j) => (v >= 3 ? (R[i] === st.ch && j + 1 === st.v ? "g2!" : st.fin && j + 1 === answer ? "g2!" : "g2") : v ? "red" : "-"), { top: Array.from({ length: MX }, (_, i) => i + 1), side: R, sw: 20, max: 36, h: 26, size: 14 }); } }
    if (st.done) ans(answer > 0 ? String(answer) : "−1");
    g.text("floor", 0, y, "");
  },
};
