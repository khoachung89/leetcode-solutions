const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2610, Convert an Array Into a 2D Array With Conditions. The k-th copy of a value goes to row k, so equal values never meet. The value with the most copies forces that many rows, and no more are ever opened. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with repeats.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 4, 1, 2, 4, 3, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 4, 1, 2, 3, 1]] },
    ex1: { name: ["Toàn một số", "One value only"], input: [[5, 5, 5, 5]] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 10); return [arr(n, () => r(1, Math.min(n, 5)))];
  },
  code: [
    ["đã[x] = số lần x xuất hiện trước đó", "seen[x] = how many times x came before"],
    ["với mỗi x trong mảng:", "for each x in the array:"],
    ["    k = đã[x]          (bản sao thứ k, đếm từ 0)", "    k = seen[x]          (copy number k, from 0)"],
    ["    chưa có hàng k:   mở hàng mới", "    no row k yet:   open a new row"],
    ["    đặt x vào hàng k,     đã[x] += 1", "    put x in row k,     seen[x] += 1"],
    ["trả về các hàng", "return the rows"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), answer = [], T = [], sm = n <= 12; A.forEach((x, i) => { const k = C.get(x) || 0, nw = k === answer.length; if (nw) answer.push([]); answer[k].push(x); C.set(x, k + 1); if (sm) T.push({ i, x, k, nw, R: answer.map((q) => [...q]) }); }); const mx = answer.length, mv = [...C].find((e) => e[1] === mx)[0], Rn = sm ? answer.map((q) => [...q]) : null;
    push(0, ["Xếp vào hàng, không trùng trong hàng", "Rows without repeats inside"], ["Dùng <b>hết các số</b>, mỗi hàng không có hai số giống nhau, và <b>ít hàng nhất</b>.", "Use <b>every number</b>, no value twice in a row, and <b>as few rows</b> as possible."], {});
    push(0, [`Cần ${num(mx)} hàng`, `${numE(mx)} row${es(mx)} needed`], [`Số ${num(mv)} có <b>${num(mx)}</b> bản, mỗi bản phải ở một hàng khác nhau.`, `${numE(mv)} has <b>${numE(mx)}</b> cop${mx === 1 ? "y" : "ies"}, and each needs its own row.`], { R: Rn, hl: mv });
    push(1, ["Dò từng hàng xem đã có chưa?", "Search row by row for a place?"], ["Vẫn đúng, nhưng mỗi số có thể phải <b>dò qua nhiều hàng</b>.", "It works, but each number may have to <b>look through many rows</b>."], {});
    push(2, ["Bản sao thứ k vào hàng k", "Copy number k goes to row k"], ["Hai số giống nhau luôn có <b>thứ tự khác nhau</b>, nên không bao giờ chung hàng.", "Two equal numbers always have <b>different copy numbers</b>, so they never share a row."], { R: [], i: -1, lines: [0] });
    T.forEach((t) => push(2, [`Số ${t.x} lần thứ ${t.k + 1}: hàng ${t.k}`, `${t.x}, time ${t.k + 1}: row ${t.k}`], t.nw ? ["Chưa có hàng này, <b>mở hàng mới</b>.", "This row does not exist yet: <b>open it</b>."] : [`Đã gặp ${t.x} trước đó <b>${t.k}</b> lần.`, `${t.x} came <b>${t.k}</b> time${es(t.k)} before.`], { ...t, lines: t.nw ? [1, 2, 3, 4] : [1, 2, 4] })); if (!T.length) push(2, ["Tra bộ đếm cho từng số", "Look up the counter"], ["Không phải dò hàng nào cả.", "No row has to be searched."], { lines: [1, 2, 3, 4] });
    end([`Dùng <b>${num(mx)}</b> hàng.`, `<b>${numE(mx)}</b> row${es(mx)} used.`], ["Mỗi số tra bộ đếm một lần: <b>O(n)</b>.", "One counter lookup per number: <b>O(n)</b>."], ["Các bản giống nhau phải tách ra? Đánh <b>số thứ tự</b> cho từng bản.", "Equal copies must be apart? <b>Number</b> each copy."], { R: Rn, lines: [5] });
    return { answer, steps, A, sm, n, mx };
  },

  draw(st, g, { A, sm, n, mx }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const kd = ["g0", "g3", "g4", "g1", "g2"], vs = [...new Set(A)], cv = (v) => kd[vs.indexOf(v) % 5]; cells("a", A, (v, i) => (st.i == null ? (st.hl && v !== st.hl ? "" : cv(v) + (st.hl ? "!" : "")) : i === st.i ? cv(v) + "!" : i < st.i ? "-" : cv(v)), { max: 40, idx: false }); y += 2; if (st.R) { const w = Math.max(...Array.from({ length: mx }, (_, k) => new Set(A.filter((v) => A.filter((q) => q === v).length > k)).size)), R = Array.from({ length: mx }, (_, k) => Array.from({ length: w }, (_, j) => (st.R[k] && st.R[k][j] != null ? st.R[k][j] : st.R[k] ? "" : null))); table("t", R, (v, i, j) => (v === "" ? "~" : i === st.k && j === st.R[i].length - 1 ? cv(v) + "!" : cv(v) + (v === st.hl ? "!" : "")), { side: R.map((_, i) => (st.R[i] ? g.t([`hàng ${i}`, `row ${i}`]) : " ")), sw: 52, max: 40, h: 30, size: 15 }); } }
    if (st.done) ans([`${mx} hàng`, `${mx} row${mx === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
