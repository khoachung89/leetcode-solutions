const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1177, Can Make Palindrome from Substring. Order does not matter, only which letters occur an odd number of times. Store that odd/even pattern at every gap; two gaps XORed give the pattern of any piece at once. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and questions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdac", [[3, 3, 0], [0, 3, 1], [0, 3, 2], [1, 5, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcda", [[3, 3, 0], [1, 2, 0], [0, 3, 1], [0, 3, 2], [0, 4, 1]]] },
    ex1: { name: ["Chữ lặp nhiều", "Many repeats"], input: ["aabbcc", [[0, 5, 0], [1, 4, 0], [1, 3, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), s = Array.from({ length: n }, () => "abcd"[r(0, 3)]).join(""); return [s, arr(r(1, 5), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(0, 2)]; })];
  },
  code: [
    ["mẫu[0] = toàn 0", "pattern[0] = all 0"],
    ["với mỗi vị trí i:     mẫu[i + 1] = mẫu[i] XOR bit của s[i]          (lật chẵn thành lẻ và ngược lại)", "for each position i:     pattern[i + 1] = pattern[i] XOR bit of s[i]          (flips even to odd and back)"],
    ["với mỗi câu hỏi (trái, phải, k):", "for each question (left, right, k):"],
    ["    lẻ = số bit 1 của mẫu[phải + 1] XOR mẫu[trái]", "    odd = number of 1 bits in pattern[right + 1] XOR pattern[left]"],
    ["    trả lời: lẻ / 2 (bỏ phần dư) ≤ k", "    answer: odd / 2 (rounded down) ≤ k"],
  ],

  record([s, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, L = [...new Set(s)].sort(), P = [0]; for (const c of s) P.push(P[P.length - 1] ^ (1 << (c.charCodeAt(0) - 97))); const od = (l, r) => { const x = P[r + 1] ^ P[l]; return L.filter((c) => (x >> (c.charCodeAt(0) - 97)) & 1); }, answer = Q.map(([l, r, k]) => od(l, r).length >> 1 <= k), sm = n <= 10 && L.length <= 6, bt = P.map((p) => L.map((c) => (p >> (c.charCodeAt(0) - 97)) & 1)), Y = answer.filter(Boolean).length;
    push(0, ["Đoạn này có thành palindrome được không?", "Can this piece become a palindrome?"], ["Với mỗi câu hỏi (trái, phải, k): được <b>xếp lại tuỳ ý</b> các chữ trong đoạn và thay tối đa <b>k chữ</b>.", "For each question (left, right, k): the letters of the piece may be <b>rearranged freely</b> and up to <b>k of them</b> replaced."], { u: 0 });
    push(0, Q.length <= 5 ? [answer.map((x) => (x ? "được" : "không")).join(", "), answer.map((x) => (x ? "yes" : "no")).join(", ")] : [`${num(Y)} trong ${num(Q.length)} câu trả lời là được`, `${numE(Y)} of ${numE(Q.length)} answers are yes`], ["Mỗi câu hỏi tính riêng, chuỗi gốc không đổi.", "Each question stands alone; the string never changes."], { u: 0 });
    push(1, ["Mỗi câu hỏi lại đếm chữ trong đoạn?", "Count the piece's letters every time?"], ["100.000 câu hỏi, đoạn dài tới 100.000 chữ: <b>10 tỉ</b> bước.", "100,000 questions on pieces up to 100,000 letters: <b>10 billion</b> steps."], { u: 0 });
    push(2, ["Chỉ cần biết chữ nào có số lần lẻ", "Only the odd-count letters matter"], ["Palindrome chỉ chịu được <b>một chữ lẻ</b> ở giữa. Mỗi lần thay sửa được <b>hai chữ lẻ</b>. Vậy cần lẻ / 2 lần thay.", "A palindrome tolerates <b>one odd letter</b>, in the middle. Each replacement fixes <b>two odd letters</b>. So odd / 2 replacements are needed."], { u: 0, lines: [4] });
    if (sm) { push(2, ["Ghi mẫu chẵn lẻ ở mỗi khe", "Note the odd/even pattern at every gap"], ["1 là lẻ, 0 là chẵn. Ở khe đầu tiên chưa có chữ nào nên toàn 0.", "1 means odd, 0 even. Before the first letter all are 0."], { u: 1, k: 1, lines: [0] }); push(2, ["Mỗi chữ chỉ lật một ô", "Each letter flips just one cell"], [`Chữ ${s[0]} lật hàng ${s[0]}, các hàng khác giữ nguyên. Cứ thế tới cuối chuỗi.`, `Letter ${s[0]} flips row ${s[0]}, the others stay. And so on to the end.`], { u: 1, k: n + 1, lines: [1] }); Q.slice(0, 7).forEach(([l, r, k], z) => { const o = od(l, r), nd = o.length >> 1; push(2, [`${s.slice(l, r + 1)}, k = ${k}: ${o.length} chữ lẻ, cần thay ${nd}`, `${s.slice(l, r + 1)}, k = ${k}: ${o.length} odd, needs ${nd}`], [`So khe ${l} với khe ${r + 1}: ${o.length ? `khác ở hàng ${o.join(", ")}` : "giống hệt"}. ${nd} ${nd <= k ? "≤" : ">"} ${k}: <b>${nd <= k ? "được" : "không được"}</b>.`, `Compare gaps ${l} and ${r + 1}: ${o.length ? `they differ in ${o.join(", ")}` : "identical"}. ${nd} ${nd <= k ? "≤" : ">"} ${k}: <b>${nd <= k ? "yes" : "no"}</b>.`], { u: 1, k: n + 1, l, r, ok: nd <= k, q: z, lines: [2, 3, 4] }); }); } else push(2, ["Ghi mẫu ở mỗi khe, rồi XOR hai khe", "Store the pattern at each gap, XOR two gaps"], ["Mỗi câu hỏi chỉ một phép XOR và một lần đếm bit.", "Each question is one XOR and one bit count."], { u: 0, lines: [0, 1, 2, 3, 4] });
    end([`<b>${num(Y)}</b> trong ${num(Q.length)} câu là được.`, `<b>${numE(Y)}</b> of ${numE(Q.length)} are possible.`], ["Chuẩn bị một lượt, mỗi câu hỏi O(1): <b>O(n + q)</b>.", "One pass to prepare, O(1) per question: <b>O(n + q)</b>."], ["Chỉ cần <b>chẵn hay lẻ</b> trên một đoạn? Dùng tổng dồn bằng XOR thay cho phép cộng.", "Need just <b>odd or even</b> over a piece? Use running XOR instead of running sums."], { u: sm ? 1 : 0, k: n + 1 });
    return { answer, steps, s: sm ? s : "", L: sm ? L : [], bt: sm ? bt : [], n, sm, tx: Q.length <= 4 ? answer.join(", ") : `${Y} true`, answer };
  },

  draw(st, g, { s, L, bt, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const has = st.l != null, sw = 24, rx = 44, u = Math.min(42, (W - sw - rx - 12) / (n + 1)), x0 = sw + (W - sw - rx - (n + 1) * u) / 2 + 4, G = (j) => x0 + (j + 0.5) * u, y0 = y + 16, h = 29, y1 = y0 + 46, nr = L.length; [...s].forEach((c, i) => { const on = has && i >= st.l && i <= st.r; g.box("c" + i, (G(i) + G(i + 1)) / 2, y0, u - 5, 30, { t: c, size: 16, bold: on, r: 6, c: on ? "g1" : "g0", fill: has && !on ? "pane" : "tint", on }); }); if (st.u) { for (let j = 0; j <= n; j++) g.text("g" + j, G(j), y1 - 17, String(j), { size: 12, c: has && (j === st.l || j === st.r + 1) ? "g1" : "soft", bold: has && (j === st.l || j === st.r + 1) }); L.forEach((c, a) => { const cy = y1 + 6 + a * h; g.text("r" + a, x0 - 10, cy, c, { size: 14.5, bold: true, c: "soft" }); for (let j = 0; j <= n; j++) { const sh = j < st.k, v = bt[j][a], hot = has && (j === st.l || j === st.r + 1); g.box("b" + a + "_" + j, G(j), cy, u - 6, h - 5, { t: sh ? String(v) : "", size: 14, bold: !!v, r: 5, c: !sh ? "line" : v ? "g3" : "line", fill: sh && v ? "tint" : "pane", on: hot, dim: has && !hot }); } if (has) { const d = bt[st.l][a] ^ bt[st.r + 1][a]; g.box("x" + a, x0 + (n + 1) * u + 24, cy, 30, h - 5, { t: String(d), size: 14.5, bold: true, r: 5, c: d ? "red" : "g2", fill: d ? "solid" : "tint" }); } }); if (has) g.text("xo", x0 + (n + 1) * u + 24, y1 - 17, "XOR", { size: 12, bold: true, c: "soft" }); y = y1 + 6 + nr * h + 2; } else y = y0 + 24; if (has) chips("an", [st.ok ? g.t(["được ✓", "yes ✓"]) : g.t(["không ✗", "no ✗"])], () => (st.ok ? "g2" : "red"), { size: 14, h: 27 }); }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
