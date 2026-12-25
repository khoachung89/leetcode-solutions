const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3811, Number of Alternating XOR Partitions. A block's XOR is the XOR of two prefixes, so a block ending here with XOR t needs an earlier prefix equal to P XOR t. Two hash maps hold how many ways reach each prefix value, by the kind of the last block. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 0, 3], 3, 0] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0], 1, 0] },
    ex1: { name: ["Không chia được", "Cannot be split"], input: [[7], 1, 7] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(0, 3); let b = r(0, 3); if (b === a) b = (b + 1) % 4; return [arr(r(1, 7), () => r(0, 3)), a, b];
  },
  code: [
    ["P = 0,   A = rỗng (khối cuối là t1),   B = {0: 1} (khối cuối là t2, hoặc chưa có khối)", "P = 0,   A = empty (last block t1),   B = {0: 1} (last block t2, or no block yet)"],
    ["với mỗi x:   P = P XOR x", "for each x:   P = P XOR x"],
    ["    a = B[P XOR t1]          (khối t1 nối sau khối t2)", "    a = B[P XOR t1]          (a t1 block after a t2 block)"],
    ["    b = A[P XOR t2]          (khối t2 nối sau khối t1)", "    b = A[P XOR t2]          (a t2 block after a t1 block)"],
    ["    A[P] += a,   B[P] += b", "    A[P] += a,   B[P] += b"],
    ["return a + b ở phần tử cuối,  mod 1.000.000.007", "return a + b at the last element,  mod 1,000,000,007"],
  ],

  record([X, t1, t2]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007, n = X.length, A = new Map(), B = new Map([[0, 1]]), P = [0], a = [0], b = [1]; for (const x of X) { const p = P.at(-1) ^ x, u = B.get(p ^ t1) || 0, v = A.get(p ^ t2) || 0; A.set(p, ((A.get(p) || 0) + u) % MD); B.set(p, ((B.get(p) || 0) + v) % MD); P.push(p); a.push(u); b.push(v); } const answer = (a[n] + b[n]) % MD; let ex = null; if (answer && n < 16) { const go = (i, k, c) => { if (i === n) return c; let z = 0; for (let j = i; j < n; j++) { z ^= X[j]; if (z === (k ? t2 : t1)) { const q = go(j + 1, 1 - k, [...c, j]); if (q) return q; } } return null; }; ex = go(0, 0, []); }
    const bl = ex ? ex.map((e, i) => X.slice(i ? ex[i - 1] + 1 : 0, e + 1).join(" ")).slice(0, 6).map((q) => `[${q}]`).join(" ") : "";
    push(0, [`XOR các khối lần lượt là ${t1}, ${t2}, ${t1}, …`, `Block XORs must go ${t1}, ${t2}, ${t1}, …`], ["Cắt mảng thành các khối liền nhau. Khối đầu phải có XOR bằng <b>t1</b>, khối sau bằng <b>t2</b>, cứ thế xen kẽ.", "Cut the array into contiguous blocks. The first must have XOR <b>t1</b>, the next <b>t2</b>, and so on."], { ex });
    push(0, [`Có ${num(answer)} cách cắt`, `${numE(answer)} way${es(answer)} to cut`], ex ? [`Một cách: <b>${bl}</b>.`, `One of them: <b>${bl}</b>.`] : ["Không cách nào thỏa.", "No cut works."], { ex });
    push(1, ["Thử mọi cách đặt vách?", "Try every set of cuts?"], ["Có 2ⁿ⁻¹ cách. Với 100.000 phần tử thì <b>không thể</b>.", "There are 2ⁿ⁻¹ ways. For 100,000 elements that is <b>impossible</b>."], {});
    push(1, ["Với mỗi điểm cuối, thử mọi điểm đầu?", "Try every start for each end?"], ["Vẫn là <b>O(n²)</b>. Hãy gộp các điểm đầu theo giá trị tiền tố XOR.", "Still <b>O(n²)</b>. Group the starts by their prefix XOR instead."], {});
    push(2, ["Tiền tố XOR", "Prefix XOR"], [`XOR của một khối = tiền tố ở cuối XOR tiền tố ở đầu. Trước phần tử nào: P = 0, tính là <b>1 cách</b>.`, `A block's XOR = prefix at its end XOR prefix at its start. Before any element P = 0, counted as <b>1 way</b>.`], { k: 0, lines: [0] });
    for (let j = 1; j <= Math.min(n, 8); j++) { const f1 = [], f2 = []; for (let i = 0; i < j; i++) { if (P[i] === (P[j] ^ t1) && b[i]) f1.push(i); if (P[i] === (P[j] ^ t2) && a[i]) f2.push(i); } push(2, [`Tới số ${X[j - 1]}: P = ${P[j]}`, `At ${X[j - 1]}: P = ${P[j]}`], [`Khối t1 cần tiền tố ${P[j] ^ t1}: <b>${a[j]}</b> cách. Khối t2 cần tiền tố ${P[j] ^ t2}: <b>${b[j]}</b> cách.`, `A t1 block needs prefix ${P[j] ^ t1}: <b>${a[j]}</b> way${es(a[j])}. A t2 block needs prefix ${P[j] ^ t2}: <b>${b[j]}</b>.`], { k: j, f1, f2, lines: [1, 2, 3, 4] }); }
    end([`${num(a[n])} + ${num(b[n])} = <b>${num(answer)}</b> cách.`, `${numE(a[n])} + ${numE(b[n])} = <b>${numE(answer)}</b> way${es(answer)}.`], ["Mỗi phần tử vài lần tra bảng băm: <b>thời gian tuyến tính</b>.", "A few hash lookups per element: <b>linear time</b>."], ["Điều kiện chỉ phụ thuộc <b>giá trị tiền tố</b>? Gộp các vị trí theo giá trị đó.", "A condition depending only on <b>the prefix value</b>? Group positions by it."], { k: n, last: true, lines: [5] });
    return { answer, steps, X, t1, t2, P, a, b, n };
  },

  draw(st, g, { X, t1, t2, P, a, b, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("t", [`t1 = ${t1}`, `t2 = ${t2}`], (v, i) => (i ? "g3" : "g0")); const e = st.ex, blk = (i) => e.findIndex((q) => i <= q); note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", X, (v, i) => (e ? (blk(i) % 2 ? "g3" : "g0") : st.k && i === st.k - 1 ? "g1!" : st.k > i ? "" : ""), { max: 48, h: 36, idx: false });
    if (e) note("en", ["xanh: khối t1; tím: khối t2", "blue: t1 blocks; purple: t2 blocks"], { size: 13 });
    if (st.k != null) { const sh = (L) => L.map((v, i) => (i <= st.k ? v : "")); note("pn", ["cột 0 là lúc chưa lấy phần tử nào", "column 0: before any element"], { size: 13 }); table("p", [sh(P), sh(a), sh(b)], (v, i, j) => (v === "" ? "" : j === st.k ? (i === 0 ? "g1!" : i === 1 ? "g0!" : "g3!") : i === 2 && st.f1 && st.f1.includes(j) ? "g0#" : i === 1 && st.f2 && st.f2.includes(j) ? "g3#" : i === 0 && ((st.f1 && st.f1.includes(j)) || (st.f2 && st.f2.includes(j))) ? "g1" : ""), { side: ["P", ["cuối là t1", "ends in t1"], ["cuối là t2", "ends in t2"]], sw: 62, max: 44, h: 32, top: P.map((_, i) => i) }); if (st.f1) note("qn", ["ô đậm: các cách được cộng vào", "solid cells: the ways being added"], { size: 13 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
