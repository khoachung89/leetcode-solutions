const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1525, Number of Good Ways to Split a String. Slide the cut one letter at a time. The left side gains a kind only when a letter is new there, the right side loses one only when its last copy leaves. Viewers play, pause, step or scrub, switch language, change speed and try random lowercase words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbacca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aacaba"] },
    ex1: { name: ["Mọi chữ đều khác", "All letters differ"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["phải = đếm từng chữ của cả chuỗi,     trái = rỗng", "right = letter counts of the whole string,     left = empty"],
    ["đưa từng chữ c sang trái          (chừa lại chữ cuối):", "move each letter c to the left          (except the last one):"],
    ["    trái chưa có c:     số loại bên trái + 1", "    c is new on the left:     left kinds + 1"],
    ["    phải[c] − 1;     về 0 thì số loại bên phải − 1", "    right[c] − 1;     if it hits 0, right kinds − 1"],
    ["    số loại hai bên bằng nhau:     đếm + 1", "    both sides have as many kinds:     count + 1"],
    ["trả về đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, K = [...new Set(s)].sort(), rt = {}, lf = {}, T = [], sm = n <= 10 && K.length <= 6; for (const c of s) rt[c] = (rt[c] || 0) + 1; const R0 = K.map((c) => rt[c]); let l = 0, q = K.length, answer = 0; for (let i = 0; i < n - 1; i++) { const c = s[i], nw = !lf[c]; lf[c] = (lf[c] || 0) + 1; if (nw) l++; rt[c]--; const out = !rt[c]; if (out) q--; const ok = l === q; if (ok) answer++; if (sm) T.push({ cut: i + 1, c, nw, out, l, q, ok, L: K.map((x) => lf[x] || 0), R: K.map((x) => rt[x]), got: answer }); } const good = T.filter((t) => t.ok).map((t) => t.cut), Z = K.map(() => 0), mid = T.find((t) => t.cut === Math.floor(n / 2));
    push(0, ["Cắt sao cho hai bên phong phú như nhau", "Cut so both sides are equally varied"], ["Cắt chuỗi thành hai phần có chữ. Có mấy chỗ cắt mà hai phần có <b>số loại chữ khác nhau bằng nhau</b>?", "Cut the string into two parts that both hold letters. How many cuts give both parts the <b>same number of different letters</b>?"], { cut: 0 });
    push(0, [`Có ${num(answer)} chỗ cắt`, `${numE(answer)} cut${es(answer)}`], n === 1 ? ["Chỉ có một chữ nên không cắt được.", "A single letter cannot be cut."] : answer ? [sm ? `Cắt sau ${good.join(", ")} chữ.` : "Đếm được trong một lượt.", sm ? `Cut after ${good.join(", ")} letter${answer === 1 && good[0] === 1 ? "" : "s"}.` : "Counted in one pass."] : ["Không chỗ nào cân.", "No cut is balanced."], { cut: 0, good });
    push(1, ["Mỗi chỗ cắt đếm lại từ đầu?", "Recount for every cut?"], ["Mỗi lần phải đọc lại <b>cả chuỗi</b>. Với 100.000 chữ là <b>10 tỉ</b> lần đọc.", "Each recount reads the <b>whole string</b>. With 100,000 letters that is <b>10 billion</b> reads."], { cut: 0 });
    push(2, ["Dời vết cắt từng chữ một", "Slide the cut letter by letter"], ["Dời một bước thì chỉ <b>một chữ</b> sang bên trái. Đếm số lượng từng chữ ở mỗi bên là đủ.", "One step moves just <b>one letter</b> to the left. Counts of each letter on both sides are all you need."], { cut: 0, L: Z, R: R0, l: 0, q: K.length, got: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ok ? [`Chữ ${t.c} sang trái: ${t.l} = ${t.q}, đếm`, `Move ${t.c}: ${t.l} = ${t.q}, count it`] : [`Chữ ${t.c} sang trái: ${t.l} và ${t.q}`, `Move ${t.c}: ${t.l} against ${t.q}`], [`${t.nw ? `Trái <b>có thêm loại ${t.c}</b>` : `Trái đã có ${t.c}`}. ${t.out ? `Phải <b>hết ${t.c}</b>.` : `Phải vẫn còn ${t.c}.`}`, `${t.nw ? `${t.c} is <b>new on the left</b>` : `The left already has ${t.c}`}. ${t.out ? `The right has <b>no ${t.c} left</b>.` : `The right still has ${t.c}.`}`], { cut: t.cut, L: t.L, R: t.R, l: t.l, q: t.q, ok: t.ok, h: K.indexOf(t.c), got: t.got, lines: t.ok ? [1, 2, 3, 4] : [1, 2, 3] })); else push(2, ["Quét vết cắt một lượt", "Slide the cut across once"], ["Mỗi bước chỉ sửa hai con số.", "Each step changes only two numbers."], { cut: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> chỗ cắt.`, `<b>${numE(answer)}</b> cut${es(answer)}.`], ["Một lượt, hai bảng 26 chữ: <b>O(n)</b>.", "One pass, two tables of 26 letters: <b>O(n)</b>."], ["Thử mọi chỗ cắt? <b>Dời</b> vết cắt và chỉ sửa phần vừa đổi.", "Trying every cut? <b>Slide</b> it and update only what changed."], { cut: 0, good, lines: [5] });
    return { answer, steps, s: sm ? s : "", K, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, K, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const gp = st.cut ? 18 : 0, u = Math.min(42, (W - 34) / n), x0 = W / 2 - (n * u + gp) / 2, X = (i) => x0 + (i + 0.5) * u + (i >= st.cut ? gp : 0), y0 = y + 24; [...s].forEach((c, i) => { const cur = st.cut && i === st.cut - 1; g.box("a" + i, X(i), y0, u - 6, 38, { t: c, size: 18, bold: true, r: 7, c: !st.cut ? "g0" : i < st.cut ? "g0" : "g1", fill: "tint", on: !!cur }); }); if (st.cut) { const xc = x0 + st.cut * u + gp / 2; g.line("cu", xc, y0 - 23, xc, y0 + 23, { c: st.ok ? "g2" : "red", w: 3, layer: 2, dash: !st.ok }); } if (st.good) st.good.forEach((q) => g.line("go" + q, x0 + q * u, y0 - 24, x0 + q * u, y0 + 24, { c: "g2", w: 4, layer: 2 })); y = y0 + 34; if (st.L) { const sw = 74, v = Math.min(44, (W - 2 * sw - 8) / K.length), xs = W / 2 - (K.length * v) / 2, rows = [["L", ["bên trái", "left"], "g0", st.l], ["R", ["bên phải", "right"], "g1", st.q]]; rows.forEach(([k, nm, c, m], z) => { const yy = y + 18 + z * 40; g.text("n" + k, xs - 10, yy + 5, nm, { size: 14, c: "soft", a: "end" }); K.forEach((ch, i) => { const cnt = st[k][i]; g.box(k + i, xs + (i + 0.5) * v, yy, v - 5, 31, { t: cnt ? (cnt > 1 ? ch + "×" + cnt : ch) : "", size: v < 36 ? 12.5 : 15, bold: true, r: 7, c: cnt ? c : "line", fill: cnt ? "tint" : "pane", dash: !cnt, on: st.h === i }); }); g.box("m" + k, xs + K.length * v + 26, yy, 32, 31, { t: String(m), size: 16.5, bold: true, r: 15.5, c: st.ok ? "g2" : c, fill: "solid" }); }); y += 84; if (st.got != null) chips("sc", [g.t(["đã đếm: ", "count: "]) + st.got], () => "g2", { size: 15.5, h: 32 }); } }
    if (st.done) ans([`${out} chỗ cắt`, outE]);
    g.text("floor", 0, y, "");
  },
};
