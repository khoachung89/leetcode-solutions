const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3014, Minimum Number of Pushes to Type Word I. All letters are different, so each is typed once. Fill the eight first places at one press each, then the eight second places at two presses, and so on. Viewers play, pause, step or scrub, switch language, change speed and try random words of 6 to 12 different letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["background"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcde"] },
    ex1: { name: ["Đủ 26 chữ cái", "All 26 letters"], input: ["abcdefghijklmnopqrstuvwxyz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = [..."abcdefghijklmnopqrstuvwxyz"]; return [arr(r(6, 12), () => P.splice(r(0, P.length - 1), 1)[0]).join("")];
  },
  code: [
    "total = 0",
    "for i in range(len(word)):",
    "    total += i // 8 + 1",
    "return total",
  ],

  record([w]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = w.length, OLD = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"], old = [...w].reduce((a, c) => a + 1 + Math.max(...OLD.map((k) => k.indexOf(c))), 0);
    let plain = 0; { let left = n, t = 1; while (left > 0) { plain += t * Math.min(8, left); left -= 8; t++; } }
    push(0, ["Tự xếp chữ lên 8 phím", "Place the letters on 8 keys yourself"], [`Chữ thứ nhất trên phím bấm 1 lần, chữ thứ hai bấm 2 lần… Các chữ của <b>${w}</b> đều khác nhau.`, `The first letter on a key takes 1 press, the second takes 2, and so on. The letters of <b>${w}</b> are all different.`], { k: 0 });
    push(0, [`Ít nhất ${plain} lần bấm`, `At least ${plain} press${plain === 1 ? "" : "es"}`], ["Đó là tổng nhỏ nhất trong mọi cách xếp.", "That is the smallest total over all layouts."], { k: 0 });
    push(1, ["Dùng bàn phím có sẵn?", "Keep the usual phone layout?"], old > plain ? [`Tốn <b>${old}</b> lần, hơn ${old - plain}. Nhiều chữ phải nằm thứ hai, thứ ba, trong khi có thể đứng đầu phím khác.`, `That takes <b>${old}</b> presses, ${old - plain} too many. Letters sit second or third when they could come first on some other key.`] : [`Cũng tốn ${old} lần, vì các chữ của từ này đã nằm sẵn ở chỗ rẻ nhất. Từ khác thì <b>chưa chắc</b>.`, `It also takes ${old}, because these letters already sit in the cheapest places. <b>Other words may not</b>.`], { k: 0, old: true });
    push(1, ["Chỗ rẻ dùng trước", "Use the cheap places first"], ["Mỗi chữ chỉ gõ một lần nên <b>chữ nào cũng như nhau</b>. Có 8 chỗ giá 1, rồi 8 chỗ giá 2, cứ thế.", "Each letter is typed once, so <b>they are all alike</b>. There are 8 places at 1 press, then 8 at 2, and so on."], { k: 0, grid: true });
    push(2, ["Tổng bắt đầu từ 0", "The total starts at 0"], ["Lấp từ hàng trên xuống, trái sang phải.", "Fill from the top row down, left to right."], { k: 0, grid: true, tot: 0, lines: [0] });
    let tot = 0;
    if (n <= 12) [...w].forEach((c, i) => { const p = Math.floor(i / 8) + 1; tot += p; push(2, i === 8 ? [`Hết chỗ giá 1: ${c} tốn 2`, `No 1-press place left: ${c} costs 2`] : [`${c} vào phím ${i % 8 + 2}: ${p} lần`, `${c} goes on key ${i % 8 + 2}: ${p} press${p === 1 ? "" : "es"}`], [`${i} chia 8 được ${p - 1}, cộng 1 là ${p}. Tổng <b>${tot}</b>.`, `${i} divided by 8 gives ${p - 1}, plus 1 is ${p}. Total <b>${tot}</b>.`], { k: i + 1, now: i, grid: true, tot, lines: [1, 2] }); });
    else for (let i = 0; i < n; i += 8) { const m = Math.min(8, n - i), p = i / 8 + 1; tot += m * p; push(2, [`${m} chữ, mỗi chữ ${p} lần`, `${m} letter${es(m)} at ${p} press${p === 1 ? "" : "es"} each`], [`Cộng ${m} × ${p} = ${m * p}. Tổng <b>${tot}</b>.`, `Add ${m} × ${p} = ${m * p}. Total <b>${tot}</b>.`], { k: i + m, now: i, row: true, grid: true, tot, lines: [1, 2] }); }
    const answer = tot; if (answer !== plain || old < answer) throw new Error("wrong total");
    end([`Ít nhất <b>${answer}</b> lần bấm.`, `At least <b>${answer}</b> press${answer === 1 ? "" : "es"}.`], ["Mỗi chữ tính một phép chia: <b>O(n)</b>, mà n tối đa 26.", "One division per letter: <b>O(n)</b>, and n is at most 26."], ["Các món như nhau, các chỗ khác giá? <b>Lấp chỗ rẻ trước</b>. Bài 3016 cho chữ lặp lại: xếp chữ hay gặp nhất trước.", "Equal items, places of different cost? <b>Fill the cheap ones first</b>. In problem 3016 letters repeat: place the most frequent first."], { k: n, grid: true, lines: [3] });
    return { answer, steps, w, n, OLD };
  },

  draw(st, g, { w, n, OLD, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = [...w];
    if (n <= 12) cells("w", L, (v, i) => (st.now === i ? "g1#" : i < st.k ? "g2" : "g0"), { idx: false, max: 40, h: 32 }); else note("w", w, { size: 15, bold: true });
    if (st.old || st.grid) { y += 4; note("h", ["phím", "key"], { size: 13.5 }); const T = st.old ? 4 : Math.max(2, Math.ceil(n / 8)), rows = arrOf(T), sd = rows.map((_, i) => [`${i + 1} lần`, i ? `${i + 1} presses` : "1 press"]);
    if (st.old) table("o", rows.map((_, i) => OLD.map((k) => k[i] || null)), (v) => (L.includes(v) ? "g1#" : "line"), { top: [2, 3, 4, 5, 6, 7, 8, 9], side: sd, sw: 66, max: 44 });
    else table("t", rows.map((_, i) => OLD.map((_, j) => (i * 8 + j < st.k ? L[i * 8 + j] : ""))), (v, i, j) => { const k = i * 8 + j; return k >= st.k ? "line" : st.row ? (k >= st.now ? "g1#" : "g2") : k === st.now ? "g1#" : "g2"; }, { top: [2, 3, 4, 5, 6, 7, 8, 9], side: sd, sw: 66, max: 44 }); }
    if (st.old) note("k", ["cam: chữ có trong từ", "orange: letters of the word"], { size: 13.5 });
    if (st.tot !== undefined) note("s", [`tổng = ${st.tot}`, `total = ${st.tot}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    function arrOf(k) { return Array.from({ length: k }, () => 0); }
    g.text("floor", 0, y, "");
  },
};
