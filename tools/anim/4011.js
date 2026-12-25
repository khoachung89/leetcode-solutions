const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4011, Count Subarrays With Even Odd Ratio I. Clear the fraction by weighing even numbers +b and odd numbers −a; a subarray counts when its weight is at most zero, so each running total just asks how many earlier ones are not below it. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 4, 3, 1, 6], 1, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 2], 3, 2] },
    ex1: { name: ["Toàn số chẵn", "Only even numbers"], input: [[2, 2, 2], 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 9)), r(1, 4), r(1, 4)];
  },
  code: [
    ["trọng số: số chẵn +b, số lẻ −a", "weight: even +b, odd −a"],
    ["P[0] = 0,  P[j] = tổng trọng số của j số đầu", "P[0] = 0,  P[j] = total weight of the first j numbers"],
    ["đáp án = 0", "answer = 0"],
    ["với j = 0 … n:", "for j = 0 … n:"],
    ["    đáp án += số i < j có P[i] ≥ P[j]   (cây Fenwick)", "    answer += how many i < j have P[i] ≥ P[j]   (Fenwick tree)"],
    ["    thêm P[j] vào cây", "    add P[j] to the tree"],
    ["return đáp án", "return answer"],
  ],

  record([A, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, w = A.map((v) => (v % 2 ? -a : b)), P = [0]; w.forEach((v, i) => P.push(P[i] + v)); let answer = 0; const log = P.map((p, j) => { const ok = []; for (let i = 0; i < j; i++) if (P[i] >= p) ok.push(i); answer += ok.length; return { j, ok, tot: answer }; });
    const odd = A.findIndex((v) => v % 2), s0 = Math.max(0, odd - 1), sub = odd < 0 ? [0, n] : [s0, Math.min(n, s0 + 3)], L = A.slice(...sub), ev = L.filter((v) => v % 2 === 0).length, od = L.length - ev, val = b * ev - a * od, signed = (v) => (v < 0 ? `−${-v}` : `+${v}`);
    push(0, ["Tỉ lệ chẵn trên lẻ của một đoạn", "Even-to-odd ratio of a block"], od ? [`Đoạn [${L.join(", ")}] có ${ev} số chẵn, ${od} số lẻ: tỉ lệ ${ev}/${od}. Giới hạn là <b>${a}/${b}</b>.`, `The block [${L.join(", ")}] has ${ev} even and ${od} odd: ratio ${ev}/${od}. The limit is <b>${a}/${b}</b>.`] : [`Đoạn phải có ít nhất một số lẻ, và tỉ lệ chẵn trên lẻ không quá <b>${a}/${b}</b>.`, `A block needs at least one odd number, with even over odd at most <b>${a}/${b}</b>.`], { sub });
    push(0, ["Đếm các đoạn đạt yêu cầu", "Count the blocks that qualify"], [`Trong ${n * (n + 1) / 2} đoạn liền nhau, có <b>${answer}</b> đoạn đạt.`, `Out of ${n * (n + 1) / 2} blocks, <b>${answer}</b> qualif${answer === 1 ? "ies" : "y"}.`], {});
    push(1, ["Chia rồi so số thập phân?", "Divide and compare decimals?"], ["Số thập phân bị <b>làm tròn</b>, so 1/3 với 1/3 cũng có thể sai. Đoạn không có số lẻ còn bị chia cho 0.", "Decimals get <b>rounded</b>, so even 1/3 against 1/3 may go wrong. A block with no odd number divides by 0."], {});
    push(1, ["Đếm lại cho từng đoạn?", "Recount for every block?"], ["1.000 số có nửa triệu đoạn: còn chạy được. Nhưng có cách nhìn khác <b>nhanh hơn nhiều</b>, dùng được cả khi có 100.000 số.", "1,000 numbers make half a million blocks, still fine. But another view is <b>much faster</b> and copes with 100,000."], {});
    push(2, ["Bỏ dấu chia", "Get rid of the division"], [`chẵn/lẻ ≤ ${a}/${b} nghĩa là <b>${b} × chẵn − ${a} × lẻ ≤ 0</b>. Vậy mỗi số chẵn nặng +${b}, mỗi số lẻ nặng −${a}.`, `even/odd ≤ ${a}/${b} means <b>${b} × even − ${a} × odd ≤ 0</b>. So each even number weighs +${b} and each odd one −${a}.`], { w: true, lines: [0] });
    push(2, ["Đoạn đạt khi tổng trọng số ≤ 0", "A block counts when its weight is ≤ 0"], [`Đoạn [${L.join(", ")}] nặng <b>${val > 0 ? "+" : ""}${num(val)}</b>: ${val <= 0 ? "đạt" : "không đạt"}. Đoạn toàn số chẵn luôn dương, nên tự bị loại.`, `The block [${L.join(", ")}] weighs <b>${val > 0 ? "+" : ""}${numE(val)}</b>: ${val <= 0 ? "it counts" : "it does not"}. All-even blocks are positive, so they drop out by themselves.`], { w: true, sub, lines: [0] });
    push(2, ["Cộng dồn trọng số", "Running totals"], [`P = ${P.slice(0, 10).map(num).join(", ")}. Đoạn từ i đến j nặng P[j] − P[i], nên cần <b>P[i] ≥ P[j]</b>.`, `P = ${P.slice(0, 10).map(numE).join(", ")}. The block from i to j weighs P[j] − P[i], so we need <b>P[i] ≥ P[j]</b>.`], { w: true, upto: n, lines: [1, 2] });
    log.slice(1, 10).forEach((l) => push(2, [`P[${l.j}] = ${num(P[l.j])}: thêm ${l.ok.length}`, `P[${l.j}] = ${numE(P[l.j])}: add ${l.ok.length}`], l.ok.length ? [`Có <b>${l.ok.length}</b> điểm trước đó không thấp hơn, mỗi điểm cho một đoạn kết thúc ở số ${A[l.j - 1]}. Tổng ${l.tot}.`, `<b>${l.ok.length}</b> earlier point${es(l.ok.length)} not below it, each giving a block that ends at ${A[l.j - 1]}. Total ${l.tot}.`] : [`Mọi điểm trước đều thấp hơn, <b>không có đoạn nào</b>. Tổng ${l.tot}.`, `Every earlier point is lower, so <b>no block</b>. Total ${l.tot}.`], { w: true, upto: l.j, j: l.j, ok: l.ok, tot: l.tot, lines: [3, 4, 5] }));
    end([`Có <b>${answer}</b> đoạn đạt yêu cầu.`, `<b>${answer}</b> block${es(answer)} qualif${answer === 1 ? "ies" : "y"}.`], ["Cây Fenwick trả lời \"bao nhiêu điểm không thấp hơn\" trong khoảng <b>10 bước</b>.", "A Fenwick tree answers \"how many are not lower\" in about <b>10 steps</b>."], ["Điều kiện về tỉ lệ: <b>nhân chéo thành trọng số</b>, rồi dùng tổng cộng dồn.", "For a condition on a ratio, <b>cross-multiply into weights</b>, then use running totals."], { w: true, upto: n, lines: [6] });
    return { answer, steps, A, w, P, n };
  },

  draw(st, g, { A, w, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inS = (i) => (st.sub ? i >= st.sub[0] && i < st.sub[1] : st.ok && st.ok.length ? i >= st.ok[0] && i < st.j : false), f = (v) => (v < 0 ? "−" + -v : "+" + v);
    const c = Math.min(46, (W - 40) / (n + 1)), X = (i) => W / 2 + (i - n / 2) * c;
    A.forEach((v, i) => { const x = X(i + .5); g.box("a" + i, x, y + 18, c - 4, 32, { t: v, size: 17, bold: true, r: 6, c: v % 2 ? "g1" : "g0", fill: "tint", ink: "ink", on: st.sub && inS(i) }); if (st.w) g.text("w" + i, x, y + 46, f(w[i]), { size: 14, bold: true, c: v % 2 ? "g1" : "g0" }); });
    y += st.w ? 60 : 42; note("n", st.w ? ["trọng số ghi dưới mỗi số", "weights under the numbers"] : ["xanh: chẵn, cam: lẻ", "blue: even, orange: odd"], { size: 13 });
    if (st.upto) { const lo = Math.min(...P), hi = Math.max(...P), H = 100, top = y + 14, Y = (v) => top + (hi === lo ? H / 2 : (hi - v) / (hi - lo) * H); if (st.j !== undefined) g.line("lv", X(0) - 14, Y(P[st.j]), X(st.j), Y(P[st.j]), { c: "g1", w: 2, dash: true });
      P.forEach((p, i) => { if (i && i <= st.upto) g.line("s" + i, X(i - 1), Y(P[i - 1]), X(i), Y(p), { c: "soft", w: 1.5 }); }); P.forEach((p, i) => { if (i > st.upto) return; const cur = i === st.j, ok = st.ok && st.ok.includes(i); g.box("p" + i, X(i), Y(p), 27, 24, { t: String(p).replace("-", "−"), size: 13.5, bold: true, r: 12, c: cur ? "g1" : ok ? "g2" : "line", ink: "ink", fill: cur || ok ? "tint" : "pane", on: cur || ok }); }); y = top + H + 20; if (st.j !== undefined) note("pn", ["xanh lá: điểm trước không thấp hơn", "green: earlier points not below"], { size: 13 }); }
    if (st.tot !== undefined) chips("t", [[`+${st.ok.length}, tổng ${st.tot}`, `+${st.ok.length}, total ${st.tot}`]], () => (st.ok.length ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
