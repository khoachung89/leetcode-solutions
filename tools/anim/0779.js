const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 779, K-th Symbol in Grammar. The rows form a binary tree. A left child copies its parent and a right child flips it. The binary digits of k − 1 tell where to turn, so only the number of ones matters. Viewers play, pause, step or scrub, switch language, change speed and try random rows from 1 to 12 and any position.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 2] },
    ex1: { name: ["Hàng 12", "Row 12"], input: [12, 1500] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 12); return [n, r(1, 2 ** (n - 1))];
  },
  code: [
    ["p = k − 1,     viết ra dạng nhị phân", "p = k − 1,     written in binary"],
    ["ký hiệu = 0", "symbol = 0"],
    ["với mỗi chữ số của p, từ trái sang:", "for each digit of p, from the left:"],
    ["    0: rẽ trái, giữ nguyên ký hiệu", "    0: go left, keep the symbol"],
    ["    1: rẽ phải, đảo ký hiệu", "    1: go right, flip the symbol"],
    ["trả về ký hiệu", "return symbol"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const b = n > 1 ? (k - 1).toString(2).padStart(n - 1, "0") : "", sy = [0]; [...b].forEach((c, i) => sy.push(sy[i] ^ +c)); const answer = sy.at(-1), one = [...b].filter((c) => c === "1").length, tr = n <= 5, sm = n <= 14;
    push(0, ["Mỗi ký hiệu sinh ra hai", "Every symbol makes two"], [`Hàng 1 là 0. Xuống mỗi hàng, 0 thành <b>01</b> và 1 thành <b>10</b>. Ký hiệu thứ <b>${num(k)}</b> của hàng <b>${n}</b> là gì?`, `Row 1 is 0. Going down, 0 becomes <b>01</b> and 1 becomes <b>10</b>. What is symbol number <b>${numE(k)}</b> of row <b>${n}</b>?`], { d: -1, fl: 1 });
    push(0, [`Đó là ${answer}`, `It is ${answer}`], [tr ? "Ô được tô ở hàng cuối." : `Hàng ${n} dài ${num(2 ** (n - 1))} ký hiệu.`, tr ? "The filled place in the last row." : `Row ${n} has ${numE(2 ** (n - 1))} symbols.`], { d: -1, fl: 1, a: 1 });
    push(1, ["Viết ra từng hàng?", "Write out the rows?"], ["Mỗi hàng dài <b>gấp đôi</b> hàng trên. Hàng 30 có hơn <b>500 triệu</b> ký hiệu, mà ta chỉ cần <b>một</b>.", "Every row is <b>twice</b> as long as the one above. Row 30 has over <b>500 million</b> symbols, and we need just <b>one</b>."], { d: -1, fl: 1 });
    push(2, ["Chỉ đi đúng một đường từ gốc", "Walk a single path from the root"], [`Con <b>trái giữ nguyên</b> cha, con <b>phải đảo ngược</b> cha. Đi đường nào? Viết k − 1 = ${num(k - 1)} ra nhị phân${b ? `: <b>${b}</b>` : ""}. <b>0 là rẽ trái, 1 là rẽ phải</b>.`, `A <b>left child copies</b> its parent, a <b>right child flips</b> it. Which way? Write k − 1 = ${numE(k - 1)} in binary${b ? `: <b>${b}</b>` : ""}. <b>0 means left, 1 means right</b>.`], { d: 0, lines: [0, 1] });
    if (sm) [...b].forEach((c, i) => push(2, c === "1" ? [`Số 1: rẽ phải, đảo thành ${sy[i + 1]}`, `A 1: go right, flip to ${sy[i + 1]}`] : [`Số 0: rẽ trái, vẫn là ${sy[i + 1]}`, `A 0: go left, still ${sy[i + 1]}`], [`Tới hàng ${i + 2}.`, `Now in row ${i + 2}.`], { d: i + 1, lines: c === "1" ? [2, 4] : [2, 3] })); else push(2, ["Đảo một lần cho mỗi số 1", "One flip per 1"], [`${one} lần đảo.`, `${one} flips.`], { d: b.length, lines: [2, 3, 4] });
    push(2, [`${one} số 1, đảo ${one} lần`, `${one} one${es(one)}, ${one} flip${es(one)}`], [`${one % 2 ? "Số lần <b>lẻ</b> thì ra 1" : "Số lần <b>chẵn</b> thì về lại 0"}. Vậy chỉ cần đếm số 1 trong k − 1.`, `${one % 2 ? "An <b>odd</b> number of flips gives 1" : "An <b>even</b> number of flips leads back to 0"}. So just count the ones in k − 1.`], { d: b.length, on: 1, lines: [5] });
    end([`Ký hiệu là <b>${answer}</b>.`, `The symbol is <b>${answer}</b>.`], ["Đọc các chữ số nhị phân của k − 1: <b>O(log k)</b>.", "Read the binary digits of k − 1: <b>O(log k)</b>."], ["Trong cây nhị phân đầy đủ, <b>số thứ tự viết ở dạng nhị phân chính là đường đi</b> từ gốc.", "In a full binary tree <b>the position written in binary is the path</b> from the root."], { d: b.length, on: 1, a: 1 });
    return { answer, steps, n, k, b, sy, tr, sm, one, answer };
  },

  draw(st, g, { n, k, b, sy, tr, sm, one, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pc = (x) => { let c = 0; while (x) { c ^= x & 1; x >>= 1; } return c; }; if (tr) { const dy = 44, t0 = y + 16, X = (d, i) => { const m = 1 << d; return ((i + 0.5) / m) * (W - 8) + 4; }, D = Math.min(28, (W - 8) / (1 << (n - 1)) - 2), pt = Array.from({ length: n }, (_, d) => (k - 1) >> (n - 1 - d)); for (let d = 0; d < n; d++) for (let i = 0; i < 1 << d; i++) { const x = X(d, i), cy = t0 + d * dy, onp = pt[d] === i && (st.d >= d || (st.a && d === n - 1)), sh = st.fl || onp, v = pc(i), z = d === n - 1 ? D : 28, tg = d === n - 1 && i === k - 1; if (d) { const par = st.d >= d && pt[d] === i; g.line("e" + d + "_" + i, X(d - 1, i >> 1), cy - dy + 14, x, cy - z / 2, { c: par ? (i % 2 ? "g1" : "g0") : "line", w: par ? 4 : 1.6, layer: 0 }); } g.box("n" + d + "_" + i, x, cy, z, z, { t: sh ? String(v) : "", size: Math.min(15, z * 0.62), bold: true, r: z / 2, c: onp ? (v ? "g3" : "g2") : tg ? "red" : "line", fill: onp ? "solid" : "pane", on: tg || (st.d === d && onp), layer: 1 }); } y = t0 + (n - 1) * dy + 26; } else note("rw", [`hàng ${n}, vị trí ${k}`, `row ${n}, position ${k}`], { size: 14, bold: true });
    if (!sm) note("bb", [b, b], { size: 13, bold: true }); else if (n > 1 && (st.d >= 0 || !tr)) { note("kb", [`k − 1 = ${k - 1}, dạng nhị phân`, `k − 1 = ${k - 1}, in binary`], { size: 12.5, c: "soft" }); cells("b", st.d >= 0 ? [...b] : [...b].map(() => ""), (v, i) => (st.on ? (v === "1" ? "g1!" : "") : i === st.d - 1 ? (v === "1" ? "g1!" : "g0!") : i < st.d ? (v === "1" ? "g1" : "g0") : ""), { idx: false, max: 34, h: 30, size: 16 }); y += 4; note("sk", ["ký hiệu, bắt đầu từ 0", "the symbol, starting from 0"], { size: 12.5, c: "soft" }); cells("s", sy.map((v, i) => (i <= st.d ? String(v) : "")), (v, i) => (v === "" ? "~" : (v === "1" ? "g3" : "g2") + (i === st.d ? "!" : "")), { idx: false, max: 34, h: 30, size: 16 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
