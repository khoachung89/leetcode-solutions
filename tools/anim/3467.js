const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3467, Transform Array by Parity. The result holds only zeros and ones in order, so counting the even numbers is enough to write it down without sorting. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 3, 8, 2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 2, 1]] },
    ex1: { name: ["Toàn số lẻ", "All odd"], input: [[7, 9, 11, 13]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 30))];
  },
  code: [
    "evens = 0",
    "for x in nums:",
    "    if x % 2 == 0:",
    "        evens += 1",
    "return [0] * evens + [1] * (n - evens)",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = []; let e = 0; A.forEach((x, i) => { if (x % 2 === 0) e++; S.push({ x, i, e }); }); const answer = [...Array(e).fill(0), ...Array(n - e).fill(1)], raw = A.map((x) => x % 2), plain = [...raw].sort((a, b) => a - b); if (String(plain) !== String(answer)) throw new Error("recorded run differs from sorting");
    const o = n - e, bad = String(raw) !== String(answer), blank = Array(n).fill(null);
    push(0, ["Chẵn thành 0, lẻ thành 1, rồi sắp xếp", "Even to 0, odd to 1, then sort"], ["Thay mỗi số bằng <b>0</b> nếu chẵn, <b>1</b> nếu lẻ. Trả về mảng đã xếp <b>tăng dần</b>.", "Replace each number by <b>0</b> if even and <b>1</b> if odd. Return the array in <b>increasing</b> order."], { i: -1, out: blank });
    push(0, [`Kết quả: ${num(e)} số 0, rồi ${num(o)} số 1`, `Result: ${numE(e)} zero${es(e)}, then ${numE(o)} one${es(o)}`], ["Các số 0 đứng trước, các số 1 đứng sau.", "All the zeros come first, then the ones."], { i: n, out: answer });
    push(1, ["Thay từng số rồi sắp xếp?", "Replace each one, then sort?"], bad ? ["Thay xong mảng <b>vẫn lộn xộn</b>, phải sắp xếp thêm: O(n log n). Mà chỉ có hai loại giá trị thôi!", "After replacing, the array is <b>still out of order</b> and needs a sort: O(n log n). And there are only two kinds of values!"] : ["Ở đây thay xong đã đúng thứ tự, nhưng nói chung vẫn phải sắp xếp thêm: O(n log n).", "Here it happens to come out in order, but in general a sort is still needed: O(n log n)."], { i: n, out: raw, bad });
    push(1, ["Chỉ cần biết có mấy số chẵn", "Just count the even numbers"], ["Đáp án luôn là <b>một dãy 0 rồi một dãy 1</b>. Biết số lượng số chẵn là viết ra được ngay.", "The answer is always <b>a run of 0s, then a run of 1s</b>. Knowing how many are even is enough to write it."], { i: -1, out: blank });
    push(2, ["Bắt đầu đếm từ 0", "Start counting at 0"], ["Đi qua từng số từ trái sang.", "Go through the numbers from left to right."], { i: -1, e: 0, out: blank, lines: [0] });
    S.forEach((q) => push(2, q.x % 2 ? [`${num(q.x)} lẻ: bỏ qua`, `${numE(q.x)} is odd: skip`] : [`${num(q.x)} chẵn: đếm thêm một`, `${numE(q.x)} is even: count one more`], q.x % 2 ? [`Số chẵn vẫn là ${num(q.e)}.`, `Still ${numE(q.e)} even.`] : [`Đã có <b>${num(q.e)}</b> số chẵn.`, `That makes <b>${numE(q.e)}</b> even.`], { i: q.i, e: q.e, out: blank, lines: q.x % 2 ? [1, 2] : [1, 2, 3] }));
    push(2, [`Viết ${num(e)} số 0`, `Write ${numE(e)} zero${es(e)}`], [e ? "Mỗi số chẵn cho một số 0, đặt ở đầu." : "Không có số chẵn nên không có số 0.", e ? "One 0 for each even number, at the front." : "No even numbers, so no zeros."], { i: n, e, out: answer.map((v) => (v ? null : 0)), lines: [4] });
    push(2, [`Còn lại ${num(o)} số 1`, `The other ${numE(o)} ${o === 1 ? "is a one" : "are ones"}`], [`${num(n)} − ${num(e)} = <b>${num(o)}</b> số lẻ, điền vào phần còn lại.`, `${numE(n)} − ${numE(e)} = <b>${numE(o)}</b> odd number${es(o)}, filling the rest.`], { i: n, e, out: answer, lines: [4] });
    end([`<b>[${answer.join(", ")}]</b>`, `<b>[${answer.join(", ")}]</b>`], ["Một lượt đếm, một lượt viết: <b>O(n)</b>, không cần sắp xếp.", "One pass to count, one to write: <b>O(n)</b>, no sorting."], ["Chỉ có <b>vài giá trị khác nhau</b>? Đếm từng loại rồi viết lại, tức là sắp xếp đếm. Bài 75 cũng vậy, với ba màu.", "Only <b>a few different values</b>? Count each and write them out: counting sort. Problem 75 does it with three colours."], { i: n, e, out: answer });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; note("h1", ["mảng đã cho", "given array"], { size: 13.5, c: "soft" });
    const R = cells("a", A, (v, i) => (i > st.i ? "line" : (v % 2 ? "g3" : "g0") + (i === st.i ? "!" : "")), { max: 50, idx: false });
    chips("l", [["chẵn → 0", "even → 0"], ["lẻ → 1", "odd → 1"]], (v, i) => (i ? "g3" : "g0"), { h: 24, size: 13.5, min: 80 }); y += 4;
    note("h2", st.bad ? ["thay xong, chưa sắp xếp", "replaced, not yet sorted"] : ["kết quả", "result"], { size: 13.5, c: st.bad ? "red" : "soft" });
    cells("o", st.out.map((v) => v ?? " "), (v, i) => (st.out[i] === null ? "line~" : st.out[i] ? "g3#" : "g0#"), { max: 50, idx: false });
    if (st.e !== undefined) note("e", [`số chẵn: ${st.e}`, `even numbers: ${st.e}`], { size: 15.5, bold: true, c: "g0" });
    if (st.done) ans(st.out.length > 12 ? "[" + st.out.slice(0, 10).join(", ") + ", …]" : "[" + st.out.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
