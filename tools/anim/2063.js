const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2063, Vowels of All Substrings. Turn the sum around. Instead of counting vowels in every substring, count for every vowel the substrings that contain it, which is the starts up to it times the ends from it on. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["omelet"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aba"] },
    ex1: { name: ["Không có nguyên âm", "No vowels"], input: ["ltcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => (r(0, 1) ? "aeiou"[r(0, 4)] : "bcdgklmnprst"[r(0, 11)])).join("")];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    nếu word[i] là a, e, i, o, u:     tổng += (i + 1) × (n − i)", "    if word[i] is a, e, i, o, u:     total += (i + 1) × (n − i)"],
    ["trả về tổng          (cần số 64 bit)", "return total          (needs 64 bits)"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, V = [...S].map((c) => "aeiou".includes(c)), K = V.map((v, i) => (v ? (i + 1) * (n - i) : 0)), answer = K.reduce((a, b) => a + b, 0), sm = n <= 9, m = V.filter(Boolean).length, sub = n * (n + 1) / 2;
    push(0, ["Đếm nguyên âm trong mọi chuỗi con", "Count vowels in every substring"], [`Có ${num(sub)} chuỗi con liền nhau. Đếm số nguyên âm (a, e, i, o, u) trong từng cái rồi <b>cộng hết lại</b>.`, `There ${sub === 1 ? "is 1 substring" : `are ${numE(sub)} substrings`}. Count the vowels (a, e, i, o, u) in each and <b>add everything up</b>.`], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], ["Một chữ được đếm lại trong mỗi chuỗi con chứa nó.", "A letter counts again in every substring that holds it."], { k: n });
    push(1, ["Liệt kê mọi chuỗi con?", "List every substring?"], [`Với n = ${num(100000)}, riêng số chuỗi con đã là <b>5 × 10⁹</b>.`, `With n = ${numE(100000)} there are already <b>5 × 10⁹</b> substrings.`], {});
    push(2, ["Hỏi ngược lại từng nguyên âm", "Ask each vowel instead"], ["Mỗi nguyên âm nằm trong <b>bao nhiêu chuỗi con</b>? Cộng các số đó lại ra đúng tổng cần tìm.", "In <b>how many substrings</b> does each vowel lie? Adding those numbers gives the same total."], { k: 0, c: 0, lines: [0] });
    if (sm) { let t = 0; V.forEach((v, i) => { if (!v) return; t += K[i]; push(2, [`“${S[i]}” ở vị trí ${i}: ${i + 1} × ${n - i} = ${K[i]}`, `“${S[i]}” at place ${i}: ${i + 1} × ${n - i} = ${K[i]}`], [`Bắt đầu ở 0 … ${i}: ${i + 1} cách. Kết thúc ở ${i} … ${n - 1}: ${n - i} cách. Mỗi ô là một chuỗi con.`, `Starts at 0 … ${i}: ${i + 1} way${es(i + 1)}. Ends at ${i} … ${n - 1}: ${n - i} way${es(n - i)}. Each square is one substring.`], { i, k: i + 1, c: t, lines: [1, 2] }); }); if (!m) push(2, ["Không có nguyên âm nào", "There is no vowel"], ["Không cộng gì cả.", "Nothing is added."], { k: n, c: 0, lines: [1, 2] }); } else push(2, ["Một phép nhân mỗi nguyên âm", "One product per vowel"], [`Có ${num(m)} nguyên âm.`, `There are ${numE(m)} vowels.`], { lines: [1, 2] });
    end([`Tổng là <b>${num(answer)}</b>.`, `The total is <b>${numE(answer)}</b>.`], ["Mỗi chữ xét một lần: <b>O(n)</b>. Tổng tới cỡ 10¹⁴, cần 64 bit.", "Each letter once: <b>O(n)</b>. The total may reach about 10¹⁴, so use 64 bits."], ["Tổng trên mọi đoạn con? Tính <b>phần góp của từng vị trí</b>.", "A sum over all substrings? Take <b>each position's share</b>."], { k: n, lines: [3] });
    return { answer, steps, X: sm ? S : "", V, K, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { X, V, K, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const s = Math.min(42, (W - 10) / n), Xc = (i) => W / 2 + (i - (n - 1) / 2) * s, y1 = y + 24, i0 = st.i; [...X].forEach((ch, i) => { g.box("a" + i, Xc(i), y1, s - 5, 36, { t: ch, size: 18, bold: true, r: 6, c: V[i] ? (i === i0 ? "g2" : "g3") : "line", fill: i === i0 ? "solid" : V[i] ? "tint" : "pane" }); g.text("i" + i, Xc(i), y1 + 27, String(i), { size: 11.5, c: "soft" }); }); let yy = y1 + 44; if (i0 != null) { const br = (key, a, b, c, t, dy) => { const x1 = Xc(a) - s / 2 + 5, x2 = Xc(b) + s / 2 - 5; g.line(key, x1, yy + dy, x2, yy + dy, { c, w: 4 }); }; br("ls", 0, i0, "g0", "", 0); br("le", i0, n - 1, "g1", "", 7); } yy += 18; if (st.k != null) { X.split("").forEach((_, i) => { if (V[i]) { const on = i < st.k; g.box("k" + i, Xc(i), yy + 12, s - 5, 26, { t: on ? String(K[i]) : "", size: 14, bold: true, r: 5, c: on ? "g2" : "line", fill: on ? "tint" : "none", dash: !on, on: i === i0 }); } }); } y = yy + 36; const u = 21, mr = Math.max(...V.map((v, i) => (v ? i + 1 : 0)), 0); if (i0 != null) { const a = i0 + 1, b = n - i0, x0 = W / 2 - (b * u) / 2 + 10; for (let q = 0; q < a; q++) { g.text("r" + q, x0 - 14, y + 28 + q * u, String(q), { size: 12, bold: true, c: "g0" }); for (let p = 0; p < b; p++) g.box(`q${q}_${p}`, x0 + (p + 0.5) * u, y + 28 + q * u, u - 4, u - 4, { t: "", r: 4, c: "g2", fill: "tint" }); } for (let p = 0; p < b; p++) g.text("hd" + p, x0 + (p + 0.5) * u, y + 9, String(i0 + p), { size: 12, bold: true, c: "g1" }); } if (st.part === 2 && mr) y += 24 + mr * u + 4; if (st.c != null) chips("c", [[`tổng: ${st.c}`, `total: ${st.c}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
