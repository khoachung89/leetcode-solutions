const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3587, Minimum Adjacent Swaps to Alternate Parity. Only parity matters, and an alternating row has just two shapes. Even numbers never need to pass each other, so the i-th even goes to the i-th even slot, and the distances add up to the swaps. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of distinct numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 3, 8, 5, 7, 1, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 4, 6, 5, 7]] },
    ex1: { name: ["Không thể xen kẽ", "Cannot alternate"], input: [[4, 5, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 9), c = Math.floor(n / 2) + (n % 2 ? r(0, 1) : 0) + (r(0, 9) === 0 ? 1 : 0), a = Array.from({ length: n }, (_, i) => (i < c ? 2 * i + 2 : 2 * (i - c) + 1)); for (let i = n - 1; i > 0; i--) { const j = r(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return [a];
  },
  code: [
    ["chẵn = vị trí các số chẵn, từ trái sang", "evens = positions of the even numbers, left to right"],
    ["với đầu = 0,   rồi đầu = 1:      (số chẵn ở các ô đầu, đầu + 2, …)", "for start = 0,   then start = 1:      (evens at start, start + 2, …)"],
    ["    nếu số lượng số chẵn không vừa kiểu này:   bỏ qua", "    if the number of evens does not fit this shape:   skip"],
    ["    giá = tổng |chẵn[i] − (đầu + 2i)|", "    cost = sum of |evens[i] − (start + 2i)|"],
    ["    tốt nhất = min(tốt nhất,   giá)", "    best = min(best,   cost)"],
    ["return tốt nhất,   hoặc −1 nếu không kiểu nào vừa", "return best,   or −1 if neither shape fits"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ev = []; A.forEach((v, i) => { if (v % 2 === 0) ev.push(i); }); const O = [0, 1].map((s) => { const need = Math.floor((n - s + 1) / 2), ok = ev.length === need; return { s, need, ok, c: ok ? ev.reduce((a, p, i) => a + Math.abs(p - s - 2 * i), 0) : null }; }), fit = O.filter((o) => o.ok), answer = fit.length ? Math.min(...fit.map((o) => o.c)) : -1, w = O.findIndex((o) => o.ok && o.c === answer);
    push(0, ["Xếp cho chẵn lẻ xen kẽ", "Make odd and even alternate"], ["Mỗi lần chỉ được đổi chỗ <b>hai số kề nhau</b>. Hỏi ít nhất mấy lần.", "Each move swaps <b>two neighbors</b>. How few moves are enough?"], {});
    push(0, answer < 0 ? ["Ở đây không thể", "Here it is impossible"] : [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], answer < 0 ? [`Có ${ev.length} số chẵn trong ${n} số, <b>lệch quá nhiều</b>.`, `There are ${ev.length} evens among ${n} numbers, <b>too unbalanced</b>.`] : ["Mỗi đường nối là quãng đường một số chẵn phải đi.", "Each line is how far an even number has to travel."], answer < 0 ? {} : { s: w, t: ev.length });
    push(1, ["Thử mọi thứ tự đổi?", "Try every order of swaps?"], ["Có tới <b>n!</b> cách sắp xếp mảng.", "There are up to <b>n!</b> arrangements."], {});
    push(1, ["Các số cụ thể có quan trọng không?", "Do the actual values matter?"], ["Không, chỉ <b>chẵn hay lẻ</b>. Và chỉ có hai kiểu xen kẽ: bắt đầu bằng chẵn hoặc bằng lẻ.", "No, only <b>odd or even</b>. And there are just two shapes: starting with even, or with odd."], {});
    push(2, ["Hai số chẵn không bao giờ cần vượt nhau", "Evens never need to pass each other"], ["Đổi chỗ hai số chẵn không làm thay đổi gì. Vậy số chẵn thứ i đi tới <b>ô chẵn thứ i</b>.", "Swapping two evens changes nothing. So the i-th even goes to the <b>i-th even slot</b>."], { lines: [0] });
    O.forEach((o) => { const nm = o.s ? ["lẻ", "odd"] : ["chẵn", "even"]; if (!o.ok) { push(2, [`Kiểu bắt đầu bằng số ${nm[0]}`, `The shape starting with ${nm[1]}`], [`Cần ${o.need} số chẵn mà có ${ev.length}: <b>không vừa</b>.`, `It needs ${o.need} even${es(o.need)} but there ${ev.length === 1 ? "is" : "are"} ${ev.length}: <b>no fit</b>.`], { s: o.s, t: 0, no: true, lines: [1, 2] }); return; } push(2, [`Kiểu bắt đầu bằng số ${nm[0]}`, `The shape starting with ${nm[1]}`], [`Ô chẵn là các vị trí ${o.s}, ${o.s + 2}, …`, `The even slots are ${o.s}, ${o.s + 2}, …`], { s: o.s, t: 0, c: 0, lines: [1, 2] }); let c = 0; if (n <= 14) ev.forEach((p, i) => { const q = o.s + 2 * i, d = Math.abs(p - q); c += d; push(2, [`Số ${num(A[p])}: từ ${p} tới ${q}`, `${numE(A[p])}: from ${p} to ${q}`], [`Đi ${d} bước. Tổng: <b>${c}</b>.`, `${d} step${es(d)}. Total: <b>${c}</b>.`], { s: o.s, t: i + 1, c, cur: i, lines: [3] }); }); });
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Hai lượt cộng: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Đổi chỗ kề nhau? <b>Ghép theo thứ tự</b> rồi cộng quãng đường.", "Adjacent swaps? <b>Match in order</b> and add up the distances."], answer < 0 ? { lines: [5] } : { s: w, t: ev.length, c: answer, lines: [5] });
    return { answer, steps, A, n, ev, O };
  },

  draw(st, g, { A, n, ev, O, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(mảng quá dài để vẽ)", "(too long to draw)"]); else { const mc = Math.min(46, (W - 10) / n), big = Math.max(...A) > 999, isE = (v) => v % 2 === 0, q = cells("a", A, (v, i) => (isE(v) ? "g0" : "g1") + (st.cur != null && ev[st.cur] === i ? "!" : ""), { max: mc, h: 40, size: big ? 9 : 18 }); if (st.s == null) note("n", ["xanh: chẵn; cam: lẻ", "blue: even; orange: odd"], { size: 13 }); else { const ya = y - 4; y += 56; const od = A.filter((v) => !isE(v)), slot = (i) => i % 2 === st.s, res = (i) => { const k = Math.floor((i - (slot(i) ? st.s : 1 - st.s)) / 2); return slot(i) ? (k < st.t ? A[ev[k]] : "") : st.t === ev.length && ev.length ? od[k] ?? "" : ""; }; const b = cells("t", A.map((_, i) => res(i)), (v, i) => (st.no ? "-" : "") + (slot(i) ? "g0" : "g1") + (st.cur != null && i === st.s + 2 * st.cur ? "!" : v === "" ? "~" : ""), { max: mc, h: 40, size: big ? 9 : 18 }); for (let i = 0; i < st.t; i++) { const x1 = q.X(ev[i]), x2 = b.X(st.s + 2 * i); g.line("m" + i, x1, ya, x2, b.y - 22, { c: "g0", w: i === st.cur ? 4 : 2, arrow: true }); const d = Math.abs(ev[i] - st.s - 2 * i); if (d) g.box("d" + i, (x1 + x2) / 2, (ya + b.y - 22) / 2, 20, 18, { t: d, size: 13, bold: true, r: 5, edge: 0, layer: 2, ink: "g0" }); } if (st.c != null && !st.done) chips("z", [[`tổng: ${st.c}`, `total: ${st.c}`]], () => "g4"); else if (st.no) chips("z", [["không vừa", "no fit"]], () => "red"); } }
    if (st.done) ans(answer < 0 ? "−1" : [`${answer} lần đổi`, `${answer} swap${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
