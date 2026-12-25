const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2780, Minimum Index of a Valid Split. A value that rules both halves also rules the whole array, so there is just one candidate. Find it once, then move the cut to the right and compare its share on each side. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with one value filling more than half.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 6, 3, 3, 3, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 1, 1, 1, 7, 1, 2, 1]] },
    ex1: { name: ["Không có chỗ cắt", "No valid cut"], input: [[3, 3, 3, 3, 7, 2, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9), m = r(Math.floor(n / 2) + 1, n), a = arr(n, () => 0).map((_, i) => (i < m ? 5 : r(1, 4))); return [a.sort(() => Math.random() - 0.5)];
  },
  code: [
    ["d = giá trị trội của cả mảng          (bỏ phiếu Boyer–Moore)", "d = the dominant value of the whole array          (Boyer–Moore vote)"],
    ["tổng = số lần d xuất hiện,     trái = 0", "total = copies of d,     left = 0"],
    ["với i từ 0 đến n − 2:", "for i from 0 to n − 2:"],
    ["    nums[i] = d:   trái += 1", "    nums[i] = d:   left += 1"],
    ["    2 × trái > i + 1   và   2 × (tổng − trái) > n − i − 1:   trả về i", "    2 × left > i + 1   and   2 × (total − left) > n − i − 1:   return i"],
    ["trả về −1", "return −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 1000); let d = 0, vt = 0; const V = []; for (const x of A) { if (!vt) d = x; vt += x === d ? 1 : -1; if (sm) V.push([d, vt]); } const tot = A.filter((v) => v === d).length, T = []; let l = 0, answer = -1; for (let i = 0; i < n - 1; i++) { if (A[i] === d) l++; const a = 2 * l > i + 1, b = 2 * (tot - l) > n - i - 1; if (sm) T.push({ i, l, a, b }); if (a && b) { answer = i; break; } }
    push(0, ["Cắt mảng, hai bên cùng một số trội", "Cut so both parts share one ruler"], ["Số <b>trội</b> là số chiếm hơn một nửa. Tìm chỗ cắt sớm nhất để cả hai phần có <b>cùng số trội</b>.", "A <b>dominant</b> number fills more than half. Find the earliest cut where both parts have <b>the same one</b>."], {});
    push(0, answer >= 0 ? [`Cắt sau vị trí ${num(answer)}`, `Cut after place ${numE(answer)}`] : ["Không có chỗ cắt nào", "No cut works"], [`Số trội của cả mảng là <b>${num(d)}</b>: ${num(tot)} trên ${num(n)} số.`, `The whole array is ruled by <b>${numE(d)}</b>: ${numE(tot)} of ${numE(n)} numbers.`], { i: answer >= 0 ? answer : null, dm: true, fin: true });
    push(1, ["Đếm lại hai phần ở mỗi chỗ cắt?", "Recount both parts at every cut?"], ["Mỗi chỗ cắt tốn O(n): tổng cộng <b>O(n²)</b>.", "Each cut costs O(n): <b>O(n²)</b> in all."], {});
    push(2, ["Chỉ có một ứng viên", "There is only one candidate"], ["Trội ở cả hai phần thì <b>trội ở cả mảng</b>. Mà cả mảng chỉ có một số trội.", "Ruling both parts means <b>ruling the whole array</b>, and only one number does."], { lines: [0] });
    push(2, [`Bỏ phiếu: ứng viên là ${num(d)}`, `The vote: the candidate is ${numE(d)}`], ["Gặp số đang giữ thì +1, gặp số khác thì −1, về 0 thì đổi số. Số trội <b>luôn sống sót</b>.", "The held number gives +1, others −1, and at 0 we switch. The dominant one <b>always survives</b>."], sm ? { V, dm: true, lines: [0, 1] } : { lines: [0, 1] });
    T.forEach((t) => { const L = t.i + 1, Rn = n - L, rr = tot - t.l; push(2, [`Cắt sau vị trí ${t.i}: ${t.a && t.b ? "được" : "không được"}`, `Cut after place ${t.i}: ${t.a && t.b ? "works" : "no"}`], [`Trái <b>${t.l} / ${L}</b> ${t.a ? "quá nửa" : "chưa quá nửa"}; phải <b>${rr} / ${Rn}</b> ${t.b ? "quá nửa" : "chưa quá nửa"}.`, `Left <b>${t.l} / ${L}</b> ${t.a ? "is over half" : "is not over half"}; right <b>${rr} / ${Rn}</b> ${t.b ? "is over half" : "is not over half"}.`], { ...t, dm: true, on: true, rr, Rn, lines: [2, ...(A[t.i] === d ? [3] : []), 4] }); }); if (!T.length) push(2, sm ? ["Không có chỗ nào để cắt", "There is nowhere to cut"] : ["Đẩy chỗ cắt sang phải", "Move the cut to the right"], sm ? ["Mảng chỉ có một số.", "The array has one number."] : ["Chỉ cập nhật số bản sao bên trái.", "Only the copies on the left are updated."], { lines: [2, 3, 4] });
    end(answer >= 0 ? [`Chỉ số nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest index: <b>${numE(answer)}</b>.`] : ["Không có: <b>−1</b>.", "There is none: <b>−1</b>."], ["Ba lượt đi qua mảng, vài biến: <b>O(n)</b>.", "Three passes, a few variables: <b>O(n)</b>."], ["Điều kiện đúng ở hai phần thì <b>đúng ở toàn bộ</b>? Thường chỉ còn một ứng viên.", "True in both parts means <b>true for the whole</b>? Often one candidate remains."], { i: answer >= 0 ? answer : null, dm: true, fin: true, lines: [answer >= 0 ? 4 : 5] });
    return { answer, steps, A, sm, d, out: num(answer), outE: numE(answer), bad: answer < 0 };
  },

  draw(st, g, { A, sm, d, out, outE, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { y += 8; const top = y, C = cells("a", A, (v, i) => (st.dm && v === d ? (st.i != null && i > st.i ? "g3!" : st.i != null ? "g0!" : "g2!") : ""), { max: 44 }); if (st.i != null) { const x = (C.X(st.i) + C.X(st.i + 1)) / 2; g.line("cut", x, top - 6, x, top + 44, { c: "red", w: 3 }); } if (st.V) { note("vn", ["số đang giữ và số phiếu:", "number held and its votes:"], { size: 13 }); cells("h", st.V.map((e) => e[0]), (v) => (v === d ? "g2" : ""), { max: 44, h: 26, idx: false }); y -= 6; cells("v", st.V.map((e) => e[1]), (v) => (v ? "g4" : "-"), { max: 44, h: 26, idx: false }); } if (st.on) chips("z", [[`trái: ${st.l} / ${st.i + 1}`, `left: ${st.l} / ${st.i + 1}`], [`phải: ${st.rr} / ${st.Rn}`, `right: ${st.rr} / ${st.Rn}`]], (_, i) => ((i ? st.b : st.a) ? "g2!" : "red!"), { size: 14 }); }
    if (st.done) ans(bad ? "−1" : [`cắt ở ${out}`, `cut at ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
