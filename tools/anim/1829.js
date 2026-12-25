const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1829, Maximum XOR for Each Query. The best result is all ones, reached by flipping every bit of the running XOR. Dropping the last number is one more XOR with it. Viewers play, pause, step or scrub, switch language, change speed and try random sorted arrays and bit widths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 4, 6, 7], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 3], 2] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: [[0, 0, 0], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const b = r(1, 5); return [arr(r(1, 8), () => r(0, 2 ** b - 1)).sort((x, y) => x - y), b];
  },
  code: [
    ["đầy = 2^b − 1          (toàn bit 1)", "full = 2^b − 1          (all ones)"],
    ["t = xor của cả mảng", "t = xor of the whole array"],
    ["với x từ cuối về đầu:", "for x from last to first:"],
    ["    ghi k = t xor đầy          (lật mọi bit của t)", "    write k = t xor full          (flip every bit of t)"],
    ["    t = t xor x          (gỡ x ra)", "    t = t xor x          (take x out)"],
    ["trả về các k", "return all k"],
  ],

  record([A, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, full = 2 ** b - 1, answer = [], T = []; let t = 0; for (const x of A) t ^= x; const t0 = t, sm = n <= 10 && b <= 8, bin = (v) => v.toString(2).padStart(b, "0"); for (let i = n - 1; i >= 0; i--) { const k = t ^ full; answer.push(k); if (sm) T.push({ i, t, k, x: A[i], nt: t ^ A[i] }); t ^= A[i]; }
    push(0, ["Chọn k để xor lớn nhất", "Pick k for the largest xor"], [`Chọn k có tối đa <b>${b} bit</b> sao cho xor của mọi số với k <b>lớn nhất</b>. Rồi bỏ số cuối và làm lại, tới khi hết mảng.`, `Pick k with at most <b>${b} bit${es(b)}</b> so that the xor of all numbers and k is <b>largest</b>. Then drop the last number and repeat until none is left.`], { m: n });
    push(0, ["Các k cần tìm", "The wanted values of k"], sm ? [`Lần lượt: ${answer.join(", ")}.`, `In order: ${answer.join(", ")}.`] : [`Có ${num(n)} giá trị.`, `There are ${numE(n)} values.`], { m: n, got: n });
    push(1, ["Thử mọi k, tính lại từ đầu?", "Try every k, recompute each time?"], [`Có ${num(full + 1)} giá trị k cho <b>mỗi</b> trong ${num(n)} lượt, lại phải xor lại cả mảng. Thừa cả hai việc.`, `There are ${numE(full + 1)} values of k for <b>each</b> of the ${numE(n)} rounds, plus redoing the xor. Both are wasted work.`], { m: n });
    push(2, [`Lớn nhất có thể là ${num(full)}`, `The most possible is ${numE(full)}`], sm ? [`${b} bit toàn 1 là ${bin(full)} = ${full}. Luôn đạt được: <b>k lật ngược từng bit của t</b>.`, `${b} one bit${es(b)}, ${bin(full)} = ${full}. Always reachable: <b>k flips each bit of t</b>.`] : ["Toàn bit 1. Luôn đạt được: <b>k lật ngược từng bit của t</b>.", "All ones. Always reachable: <b>k flips each bit of t</b>."], { m: n, t: t0, lines: [0, 1] });
    if (sm) T.forEach((q, j) => { push(2, [`t = ${q.t}, vậy k = ${q.k}`, `t = ${q.t}, so k = ${q.k}`], [`t = ${bin(q.t)} lật thành <b>${bin(q.k)}</b>. Xor lại được toàn 1.`, `t = ${bin(q.t)} flips to <b>${bin(q.k)}</b>. Their xor is all ones.`], { m: q.i + 1, t: q.t, k: q.k, got: j + 1, lines: [2, 3] }); if (q.i > 0 && (n <= 6 || j < 2)) push(2, [`Gỡ số ${q.x} ra`, `Take ${q.x} out`], [`Xor với chính nó là mất: ${q.t} xor ${q.x} = <b>${q.nt}</b>. Không cần tính lại từ đầu.`, `Xor with itself cancels it: ${q.t} xor ${q.x} = <b>${q.nt}</b>. No recomputing.`], { m: q.i, off: q.i, t: q.nt, got: j + 1, lines: [4] }); }); else push(2, ["Đi từ cuối về đầu", "Go from last to first"], ["Mỗi lượt hai phép xor.", "Two xors per round."], { m: 0, got: n, lines: [2, 3, 4] });
    end([sm ? `Các k: <b>${answer.join(", ")}</b>.` : `Đã có đủ ${num(n)} giá trị.`, sm ? `The values: <b>${answer.join(", ")}</b>.` : `All ${numE(n)} values are ready.`], ["Mỗi lượt vài phép tính: <b>O(n)</b>.", "A few operations per round: <b>O(n)</b>."], ["Xor <b>tự gỡ được chính nó</b>, nên thêm hay bớt một số đều chỉ tốn một phép tính.", "Xor <b>undoes itself</b>, so adding or removing a number costs one operation."], { m: n, got: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], b, sm, full, n, answer };
  },

  draw(st, g, { A, b, sm, full, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { cells("a", A, (v, i) => (i === st.off ? "red-" : i < st.m ? (st.t != null ? "g0" : "g0") : "-"), { idx: false, max: 40, size: 17 }); y += 6; const bit = (v) => v.toString(2).padStart(b, "0").split(""), has = st.t != null, rows = [has ? bit(st.t) : Array(b).fill(""), st.k != null ? bit(st.k) : Array(b).fill(""), st.k != null ? bit(full) : Array(b).fill("")]; if (st.part === 2) table("q", rows, (v, i) => (v === "" ? "line" : i === 0 ? (v === "1" ? "g0!" : "g0") : i === 1 ? (v === "1" ? "g1!" : "g1") : "g2"), { side: [`t${has ? " = " + st.t : ""}`, `k${st.k != null ? " = " + st.k : ""}`, `t xor k`], sw: 78, max: 34, size: 16 }); y += 4; if (!st.done) cells("k", answer.map((v, i) => (i < (st.got || 0) ? String(v) : "")), (v, i) => (v === "" ? "line~" : i === st.got - 1 && st.k != null ? "g1" : "g2"), { idx: false, max: 40, size: 16 }); if (st.part !== 2) y += 0; }
    if (st.done) ans(sm ? answer.join(", ") : "✓");
    g.text("floor", 0, y, "");
  },
};
