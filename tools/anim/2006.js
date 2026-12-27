const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2006, Count Number of Pairs With Absolute Difference K. Standing at x, the partner before it must be x minus k or x plus k, and a table of counts tells at once how many there are. Each pair is counted once, at its later element. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 3, 5, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 1], 1] },
    ex1: { name: ["Không có cặp nào", "No pair at all"], input: [[1, 3, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 7), () => r(1, 6)), r(1, 3)];
  },
  code: [
    ["đếm = bảng rỗng,     cặp = 0", "count = empty table,     pairs = 0"],
    ["với x trong nums:", "for x in nums:"],
    ["    cặp += đếm[x − k] + đếm[x + k]", "    pairs += count[x − k] + count[x + k]"],
    ["    đếm[x] += 1", "    count[x] += 1"],
    ["trả về cặp", "return pairs"],
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, U = [...new Set(A)].sort((a, b) => a - b), cnt = {}, S = []; let answer = 0, once = 0; const at = (v) => cnt[v] || 0; A.forEach((x, i) => { const a = at(x - k), b = at(x + k); answer += a + b; once += (a > 0) + (b > 0); S.push({ i, x, a, b, t: answer, C: U.map(at) }); cnt[x] = at(x) + 1; });
    let plain = 0, ex = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(A[i] - A[j]) === k) { plain++; ex ||= [i, j]; } if (plain !== answer) throw new Error("recorded run differs from trying every pair");
    const none = { i: -1, C: U.map(() => 0), t: 0 }, all = n * (n - 1) / 2;
    push(0, [`Đếm các cặp chênh nhau đúng ${k}`, `Count the pairs that differ by exactly ${k}`], ["Mỗi cặp là hai <b>vị trí</b> khác nhau. Hai số bằng nhau ở hai chỗ thì được tính riêng.", "A pair is two different <b>positions</b>. Equal numbers in two places count separately."], none);
    push(0, [`Đáp án: ${answer} cặp`, `The answer: ${answer} pair${es(answer)}`], ex ? [`Một cặp: ${A[ex[0]]} ở ô ${ex[0]} và ${A[ex[1]]} ở ô ${ex[1]}, chênh nhau <b>${k}</b>.`, `One pair: ${A[ex[0]]} at index ${ex[0]} and ${A[ex[1]]} at index ${ex[1]}, <b>${k}</b> apart.`] : [`Trong ${all} cặp không cặp nào chênh nhau ${k}.`, `None of the ${all} pair${es(all)} differ${all === 1 ? "s" : ""} by ${k}.`], { ...none, ex });
    push(1, ["Chỉ nhớ số nào đã gặp?", "Remember only which numbers were seen?"], once !== answer ? [`Nếu chỉ hỏi "có hay không" thì đếm được <b>${once}</b> cặp, thiếu ${answer - once}. Một số có thể đã gặp <b>nhiều lần</b>.`, `Asking only "seen or not" counts <b>${once}</b> pair${es(once)}, ${answer - once} too few. A number may have been met <b>several times</b>.`] : ["Ở đây chưa sao, nhưng khi một số đã gặp <b>nhiều lần</b> thì hỏi \"có hay không\" sẽ đếm thiếu.", "It does no harm here, but once a number was met <b>several times</b>, asking \"seen or not\" counts too few."], none);
    push(1, [`Đứng ở x, tìm x − ${k} và x + ${k} đứng trước`, `At x, look for x − ${k} and x + ${k} before it`], ["Giữ <b>số lần</b> của từng số đã gặp. Mỗi cặp được tính đúng một lần, tại số đứng sau.", "Keep <b>how many times</b> each number was met. Each pair is counted once, at the later number."], none);
    push(2, ["Bảng đếm còn trống", "The table of counts is empty"], ["Chưa gặp số nào.", "No number met yet."], { ...none, g: 1, lines: [0] });
    for (const q of S) push(2, q.a + q.b ? [`x = ${q.x}: thêm ${q.a + q.b} cặp`, `x = ${q.x}: ${q.a + q.b} more pair${es(q.a + q.b)}`] : [`x = ${q.x}: chưa có cặp`, `x = ${q.x}: no pair`], [`${q.x - k > 0 ? `Số ${q.x - k} đã gặp <b>${q.a}</b> lần, số` : "Số"} ${q.x + k} đã gặp <b>${q.b}</b> lần. Sau đó ghi thêm ${q.x} vào bảng.`, `${q.x - k > 0 ? `${q.x - k} was met <b>${q.a}</b> time${es(q.a)}, ` : ""}${q.x + k} was met <b>${q.b}</b> time${es(q.b)}. Then add ${q.x} to the table.`], { ...q, g: 1, lines: [1, 2, 3] });
    end([`Có <b>${answer}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> pair${es(answer)}.`], [`Một lượt đi: <b>O(n)</b> thời gian, O(n) bộ nhớ. Thử hết ${all} cặp là O(n²).`, `One pass: <b>O(n)</b> time, O(n) memory. Trying all ${all} pair${es(all)} is O(n²).`], ["Giống bài 1 (Two Sum): hỏi bảng băm về <b>số còn thiếu</b>. Cần đếm cặp thì lưu <b>số lần</b>, không chỉ có hay không.", "Like problem 1 (Two Sum): ask a hash table for the <b>missing number</b>. To count pairs, store <b>how many</b>, not just whether."], { i: -1, C: U.map(at), t: answer, g: 1, lines: [4] });
    return { answer, steps, A, k, U };
  },

  draw(st, g, { A, k, U, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const x = st.i >= 0 ? A[st.i] : null, mate = (v) => x !== null && Math.abs(v - x) === k;
    cells("a", A.map(String), (v, i) => (st.ex ? (st.ex.includes(i) ? "g2#" : "g0") : i === st.i ? "g1#" : st.i >= 0 && i < st.i ? (mate(A[i]) ? "g2#" : "soft") : "g0"), { max: 50 });
    if (st.g) { y += 6; note("h", st.i < 0 ? ["số lần đã gặp", "times met so far"] : ["số lần đã gặp, tính đến trước x", "times met so far, before x"], { size: 13 }); y += 2; table("t", [U.map(String), st.C.map(String)], (v, i, j) => (mate(U[j]) ? (i === 1 && st.C[j] ? "g2#" : "g2") : i ? (st.C[j] ? "g0" : "line") : "line"), { side: [g.t(["số", "number"]), g.t(["số lần", "times"])], sw: 62, max: 46, h: 34 }); y += 4; if (!st.done) note("p", [`số cặp: ${st.t}`, `pairs: ${st.t}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
