const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2260, Minimum Consecutive Cards to Pick Up. The shortest stretch starts and ends with the two equal cards. For every card only the nearest equal card before it can help, so remember where each value was seen last. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 4, 9, 7, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 4, 2, 3, 4, 7]] },
    ex1: { name: ["Không lá nào lặp lại", "No card repeats"], input: [[1, 0, 5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 6))];
  },
  code: [
    ["cuối = bảng rỗng,     ngắn = vô cùng          (cuối[v] = vị trí gần nhất của lá v)", "last = empty table,     best = infinity          (last[v] = latest position of card v)"],
    ["với mỗi vị trí i, lá v:", "for each position i, card v:"],
    ["    đã có cuối[v]:     ngắn = min(ngắn,   i − cuối[v] + 1)", "    last[v] exists:     best = min(best,   i − last[v] + 1)"],
    ["    cuối[v] = i", "    last[v] = i"],
    ["trả về ngắn          (vẫn vô cùng thì −1)", "return best          (−1 if still infinity)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M1 = new Map(), T = [], sm = n <= 11 && Math.max(...A) < 1000; let b = Infinity, bp = null, f1 = null; A.forEach((v, i) => { const p = M1.get(v); let up = false; if (p !== undefined) { const L = i - p + 1; if (f1 === null) f1 = L; if (L < b) { b = L; bp = [p, i]; up = true; } } M1.set(v, i); if (sm) T.push({ i, v, p: p ?? null, up, b: b === Infinity ? null : b, bp, M: [...M1] }); }); const answer = b === Infinity ? -1 : b;
    push(0, ["Nhặt đoạn bài ngắn nhất có một đôi", "Pick the shortest stretch with a pair"], ["Các lá phải <b>liền nhau</b>, và trong đó có <b>hai lá giống nhau</b>.", "The cards must be <b>consecutive</b> and include <b>two equal ones</b>."], {});
    push(0, answer < 0 ? ["Không có đôi nào: −1", "No pair at all: −1"] : [`Ngắn nhất: ${num(answer)} lá`, `The shortest: ${numE(answer)} cards`], bp ? [`Từ vị trí ${num(bp[0])} tới ${num(bp[1])}.`, `From position ${numE(bp[0])} to ${numE(bp[1])}.`] : ["Mọi lá đều khác nhau.", "All cards differ."], { bp });
    push(1, ["Gặp đôi đầu tiên là dừng?", "Stop at the first pair?"], bp && f1 > answer ? [`Đôi đầu tiên dài <b>${num(f1)}</b>, nhưng về sau có đôi chỉ ${num(answer)}. Phải xem hết.`, `The first pair needs <b>${numE(f1)}</b>, but a later one only ${numE(answer)}. Look at all of them.`] : ["Đôi về sau có thể <b>ngắn hơn</b>, nên phải xem hết.", "A later pair may be <b>shorter</b>, so look at all of them."], {});
    push(2, ["Chỉ cần nhớ lần gặp gần nhất", "Remember only the latest position"], ["Với mỗi lá, lá giống nó <b>gần nhất phía trước</b> cho đoạn ngắn nhất kết thúc ở đây.", "For each card, the <b>nearest equal card before it</b> gives the shortest stretch ending here."], { M: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.p === null ? [`Lá ${t.v}: gặp lần đầu`, `Card ${t.v}: first time`] : [`Lá ${t.v}: gần nhất ở vị trí ${t.p}`, `Card ${t.v}: last at position ${t.p}`], t.p === null ? [`Ghi lại vị trí ${t.i}.`, `Write down position ${t.i}.`] : [`${t.i} − ${t.p} + 1 = <b>${t.i - t.p + 1}</b>. ${t.up ? "Kỷ lục mới." : `Kỷ lục vẫn là ${t.b}.`}`, `${t.i} − ${t.p} + 1 = <b>${t.i - t.p + 1}</b>. ${t.up ? "A new record." : `The record stays ${t.b}.`}`], { i: t.i, p: t.p, M: t.M, v: t.v, b: t.b, up: t.up, lines: t.p === null ? [1, 3] : [1, 2, 3] })); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Mỗi lá tra bảng một lần.", "One lookup per card."], { lines: [1, 2, 3] });
    end(answer < 0 ? ["Không có đôi nào: <b>−1</b>.", "There is no pair: <b>−1</b>."] : [`Ngắn nhất <b>${num(answer)}</b> lá.`, `The shortest has <b>${numE(answer)}</b> cards.`], ["Mỗi lá xử lý một lần: <b>O(n)</b>.", "Each card is handled once: <b>O(n)</b>."], ["Tìm hai thứ giống nhau gần nhất? Nhớ <b>lần cuối gặp</b>.", "Closest equal things? Remember <b>where it was last seen</b>."], { bp, lines: [4] });
    return { answer, steps, A: sm ? A : [], sm, out: answer < 0 ? "−1" : num(answer), outE: answer < 0 ? "−1" : numE(answer), answer };
  },

  draw(st, g, { A, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lá để vẽ)", "(too many cards to draw)"]); else { const n = A.length, cw = Math.min(42, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, yc = y + 66, bp = st.bp; A.forEach((v, i) => { const inb = bp && i >= bp[0] && i <= bp[1], en = bp && (i === bp[0] || i === bp[1]), cur = st.i === i, pr = st.p === i, mid = st.p != null && i > st.p && i < st.i; g.box("a" + i, X(i), yc, cw - 6, 44, { t: String(v), size: v > 99 ? 13 : 18, bold: true, r: 6, c: en || (inb && st.done) ? "g2" : inb ? "g2" : cur || pr ? "g1" : mid ? "g0" : "", fill: inb || cur || pr || mid ? "tint" : "pane", on: !!en || cur || pr }); g.text("x" + i, X(i), yc + 32, String(i), { size: 12, c: cur || pr ? "g1" : "soft" }); }); const q = bp || (st.p != null ? [st.p, st.i] : null); if (q) { const c = bp ? "g2" : "g1", b = Math.min(30, 12 + (q[1] - q[0]) * 5); g.line("ar", X(q[0]), yc - 24, X(q[1]), yc - 24, { c, w: 2.8, bend: b }); g.box("al", (X(q[0]) + X(q[1])) / 2, yc - 24 - b * 0.98, 26, 20, { t: String(q[1] - q[0] + 1), size: 14, bold: true, r: 5, c, fill: "solid", layer: 2 }); } y = yc + 46; if (st.M) { note("l", ["bảng lá: vị trí gần nhất", "table card: latest position"], { size: 13, c: "soft" }); chips("m", st.M.length ? st.M.map(([v, i]) => `${v}: ${i}`) : [["trống", "empty"]], (_, z) => (!st.M.length ? "-" : "g3" + (st.M[z][0] === st.v ? "!" : "")), { size: 13.5, h: 26 }); if (st.b != null) chips("b", [[`kỷ lục: ${st.b}`, `record: ${st.b}`]], () => "g2" + (st.up ? "!" : ""), { size: 13.5, h: 26 }); } }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${out} lá`, `${outE} cards`]);
    g.text("floor", 0, y, "");
  },
};
