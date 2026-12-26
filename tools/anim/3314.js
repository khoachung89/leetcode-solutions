const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3314, Construct the Minimum Bitwise Array I. OR-ing x with x + 1 just switches on the lowest 0 bit of x. To undo it with the smallest x, switch off the highest bit of the block of ones at the end of p. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 primes below 100.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 13, 23]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 7]] },
    ex1: { name: ["Toàn bit 1", "All ones"], input: [[127, 31]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]; return [arr(3, () => P[r(0, 24)])];
  },
  code: [
    "for p in nums:",
    "    if p % 2 == 0:",
    "        ans.append(-1)",
    "        continue",
    "    t = 0",
    "    while (p >> t) & 1:",
    "        t += 1",
    "    ans.append(p - (1 << (t - 1)))",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = [], B = Math.max(3, ...A.map((p) => p.toString(2).length)), slow = A.map((p) => { for (let x = 0; x < p; x++) if ((x | (x + 1)) === p) return x; return -1; }), z = A.reduce((b, p, i) => (p % 2 && p - 1 > slow[i] && (b < 0 || p - 1 - slow[i] > A[b] - 1 - slow[b]) ? i : b), -1);
    push(0, ["Tìm x nhỏ nhất để x OR (x + 1) = p", "The smallest x with x OR (x + 1) = p"], ["Mỗi số nguyên tố p trong mảng cần một x không âm <b>nhỏ nhất</b>. Không có x nào thì ghi −1.", "Each prime p in the array needs the <b>smallest</b> x that is not negative. If there is none, write −1."], { i: -1, R: [] });
    push(0, [`Đáp án: ${slow.slice(0, 8).map(num).join(", ")}${n > 8 ? "…" : ""}`, `The answer: ${slow.slice(0, 8).map(num).join(", ")}${n > 8 ? "…" : ""}`], (() => { const i = slow.findIndex((v) => v >= 0); return i < 0 ? ["Không số nào có x phù hợp.", "No number has a suitable x."] : [`Ví dụ ${slow[i]} OR ${slow[i] + 1} = <b>${A[i]}</b>.`, `For instance ${slow[i]} OR ${slow[i] + 1} = <b>${A[i]}</b>.`]; })(), { i: -1, R: slow });
    push(1, z >= 0 ? [`Lấy luôn x = p − 1? Với ${A[z]} là ${A[z] - 1}`, `Just take x = p − 1? For ${A[z]} that is ${A[z] - 1}`] : ["Lấy luôn x = p − 1?", "Just take x = p − 1?"], z >= 0 ? [`${A[z] - 1} OR ${A[z]} = ${A[z]}, hợp lệ nhưng <b>chưa nhỏ nhất</b>: ${slow[z]} cũng được. Dò từng x từ 0 thì chậm khi p lớn.`, `${A[z] - 1} OR ${A[z]} = ${A[z]} works, but it is <b>not the smallest</b>: ${slow[z]} works too. Trying every x from 0 is slow for a large p.`] : ["Với số lẻ thì luôn hợp lệ, nhưng thường <b>không phải nhỏ nhất</b>. Dò từng x từ 0 thì chậm khi p lớn.", "For an odd p it always works, but it is often <b>not the smallest</b>. Trying every x from 0 is slow for a large p."], { i: -1, R: [] });
    { const x = 11; push(1, ["OR với x + 1: bật bit 0 thấp nhất", "OR with x + 1 turns on the lowest 0"], ["Cộng 1 làm các bit 1 ở cuối về 0 và <b>bật bit 0 thấp nhất</b>. OR lại với x thì các bit kia vẫn còn. Ví dụ 11 thành 15.", "Adding 1 clears the ones at the end and <b>turns on the lowest 0</b>. OR with x brings those ones back. For example, 11 becomes 15."], { i: -1, R: [], rows: [["x", 11], ["x + 1", 12], ["OR", 15]], hot: 2, w: 4 }); }
    A.forEach((p, i) => { const R = [...answer]; if (p % 2 === 0) { answer.push(-1); push(2, [`${p} là số chẵn: ghi −1`, `${p} is even: write −1`], ["Trong x và x + 1 luôn có một số lẻ, nên kết quả OR <b>luôn lẻ</b>. Không thể ra số chẵn.", "One of x and x + 1 is odd, so the OR is <b>always odd</b>. An even number is impossible."], { i, R: [...answer], rows: [["p", p]], hot: 0, no: 1, lines: [0, 1, 2, 3] }); return; } let t = 0; while ((p >> t) & 1) t++; const x = p - 2 ** (t - 1); answer.push(x);
    push(2, [`${p} có ${t} bit 1 ở cuối`, `${p} ends in ${t} one${es(t)}`], [t > 1 ? "Tắt bit nào trong nhóm này cũng được. Muốn x nhỏ nhất thì tắt bit <b>cao nhất</b>." : "Chỉ có một bit để tắt.", t > 1 ? "Switching off any bit of this block works. For the smallest x, switch off the <b>highest</b> one." : "There is only one bit to switch off."], { i, R, rows: [["p", p]], hot: t - 1, tail: t, lines: [4, 5, 6] });
    push(2, [`Tắt bit ${2 ** (t - 1)}: x = ${p} − ${2 ** (t - 1)} = ${x}`, `Switch off ${2 ** (t - 1)}: x = ${p} − ${2 ** (t - 1)} = ${x}`], [`Thử lại: ${x} OR ${x + 1} = <b>${x | (x + 1)}</b>.`, `Check: ${x} OR ${x + 1} = <b>${x | (x + 1)}</b>.`], { i, R: [...answer], rows: [["p", p], ["x", x], ["x + 1", x + 1], ["OR", x | (x + 1)]], hot: t - 1, tail: t, lines: [7] }); });
    if (String(answer) !== String(slow)) throw new Error("differs from brute force");
    end([`Kết quả: <b>${answer.slice(0, 10).map(num).join(", ")}${n > 10 ? "…" : ""}</b>.`, `The result: <b>${answer.slice(0, 10).map(num).join(", ")}${n > 10 ? "…" : ""}</b>.`], ["Mỗi số chỉ xem các bit của nó: <b>O(n log p)</b>, không cần dò từng x.", "Each number needs only a look at its bits: <b>O(n log p)</b>, with no search for x."], ["Nhớ: x OR (x + 1) là <b>bật bit 0 thấp nhất</b> của x. Hiểu vậy thì bài 3315 với số rất lớn cũng giải y hệt.", "Remember: x OR (x + 1) <b>turns on the lowest 0 bit</b> of x. The same idea solves problem 3315 with huge numbers."], { i: -1, R: answer, lines: [8] });
    return { answer, steps, A, B, as: answer.map(num).join(", ") };
  },

  draw(st, g, { A, B, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const q = A.map((_, i) => (st.R[i] === undefined ? "" : String(st.R[i]).replace("-", "−")));
    table("a", st.R.length || st.i >= 0 ? [A, q] : [A], (v, i, j) => (i ? (q[j] === "" ? "line" : st.R[j] < 0 ? "red" : "g2") : j === st.i ? "g1#" : "g0"), { side: ["p", "x"], sw: 24, max: 58, h: 36 });
    if (st.rows) { y += 10; const w = st.w || B, C = Array.from({ length: w }, (_, j) => 2 ** (w - 1 - j)); table("b", st.rows.map(([, v]) => C.map((c) => (v & c ? 1 : 0))), (v, i, j) => { const b = w - 1 - j, nm = st.rows[i][0]; if (b === st.hot) return st.no ? "red#" : nm === "x" ? "red#" : "g2#"; return nm === "p" && b < (st.tail || 0) ? "g2" : v ? "g0" : "line"; }, { top: C.map(String), side: st.rows.map(([t, v]) => `${t}: ${v}`), sw: 84, max: 42, h: 34 }); }
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
