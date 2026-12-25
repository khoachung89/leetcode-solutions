const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3969, Valid Subarrays With Matching Sum Digits I. With only 1,500 numbers every subarray can be visited, as long as each sum grows from the one before; the cheap last digit is tested first, the leading digit only when it passes. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 30, 12, 21, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 100, 1], 1] },
    ex1: { name: ["Cộng dồn số nhỏ", "Small numbers add up"], input: [[2, 2, 2, 2], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(0, 2) ? r(1, 30) : r(1, 200)), r(1, 9)];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["với mỗi đầu trái l:", "for each left end l:"],
    ["    tổng = 0", "    total = 0"],
    ["    với r = l … n − 1:", "    for r = l … n − 1:"],
    ["        tổng += nums[r]", "        total += nums[r]"],
    ["        nếu tổng mod 10 = x và chữ số đầu của tổng = x:   đếm += 1", "        if total mod 10 = x and the first digit of total = x:   count += 1"],
    ["return đếm", "return count"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let c = 0; const T = A.map((_, l) => { let s = 0; return A.map((v, q) => { if (q < l) return null; s += v; const last = s % 10 === x, ok = last && String(s)[0] === String(x); if (ok) c++; return { s, last, ok }; }); }), row = T.map((q) => q.filter(Boolean)), answer = c, all = row.flat(), good = all.filter((v) => v.ok), half = all.find((v) => v.last && !v.ok), head = all.find((v) => !v.last && String(v.s)[0] === String(x));
    let run = 0; const log = row.map((q, l) => { const k = q.filter((v) => v.ok).length; run += k; return { l, q, k, run, L: q.filter((v) => v.last).length }; });
    push(0, ["Tổng của một đoạn liền nhau", "The sum of a run of neighbours"], [`Ta cần các đoạn mà tổng <b>bắt đầu và kết thúc</b> bằng chữ số <b>${x}</b>.`, `We want the runs whose sum <b>starts and ends</b> with the digit <b>${x}</b>.`], {});
    push(0, ["Đếm các đoạn như vậy", "Count such runs"], good.length ? [`Có <b>${answer}</b> đoạn, với các tổng ${good.slice(0, 8).map((v) => num(v.s)).join(", ")}.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b>, with sums ${good.slice(0, 8).map((v) => numE(v.s)).join(", ")}.`] : ["Không có đoạn nào, nên đáp án là <b>0</b>.", "There are none, so the answer is <b>0</b>."], { rows: n, only: true });
    push(1, ["Mỗi đoạn cộng lại từ đầu?", "Add up each run from scratch?"], ["1.500 số có hơn một triệu đoạn, cộng lại từng đoạn thì mất <b>hơn 500 triệu</b> phép cộng.", "1,500 numbers have over a million runs; adding each afresh takes <b>over 500 million</b> additions."], {});
    push(1, ["Dùng bảng băm như bài tổng bằng K?", "A hash map, as for sums equal to K?"], half || head ? [`Phải xét cả hai đầu: ${half ? `${num(half.s)} kết thúc đúng nhưng <b>bắt đầu sai</b>` : `${num(head.s)} bắt đầu đúng nhưng <b>kết thúc sai</b>`}. Chữ số đầu không tra được bằng hiệu hai tổng.`, `Both ends matter: ${half ? `${numE(half.s)} ends right but <b>starts wrong</b>` : `${numE(head.s)} starts right but <b>ends wrong</b>`}. A leading digit cannot be looked up from a difference.`] : ["<b>Chữ số đầu</b> không tra được bằng hiệu hai tổng cộng dồn, nên mẹo đó không dùng được.", "<b>A leading digit</b> cannot be looked up from a difference of running sums, so that trick fails."], {});
    push(2, ["Giữ đầu trái, kéo dài sang phải", "Fix the left end, stretch to the right"], ["Thêm một số thì tổng mới = tổng cũ + số đó: <b>một phép cộng cho mỗi đoạn</b>.", "One more number makes the new sum = the old sum + that number: <b>one addition per run</b>."], { rows: 0, lines: [0, 1, 2, 3, 4] });
    log.slice(0, 9).forEach((e) => push(2, [`Bắt đầu từ ${num(A[e.l])}: thêm ${e.k}`, `Starting at ${numE(A[e.l])}: add ${e.k}`], [`Các tổng: ${e.q.map((v) => num(v.s)).join(", ")}. Có ${e.L} tổng kết thúc bằng ${x}, trong đó <b>${e.k}</b> tổng cũng bắt đầu bằng ${x}.`, `Sums: ${e.q.map((v) => numE(v.s)).join(", ")}. ${e.L} end${e.L === 1 ? "s" : ""} in ${x}, and <b>${e.k}</b> of them also start${e.k === 1 ? "s" : ""} with ${x}.`], { rows: e.l + 1, l: e.l, run: e.run, lines: [1, 3, 4, 5] }));
    end([`Có <b>${answer}</b> đoạn thỏa mãn.`, `<b>${answer}</b> run${es(answer)} qualif${answer === 1 ? "ies" : "y"}.`], ["Khoảng <b>1,1 triệu</b> đoạn, chỉ một phần mười phải xét chữ số đầu.", "About <b>1.1 million</b> runs, and only a tenth need the leading-digit test."], ["<b>Nhìn giới hạn trước</b>: n nhỏ thì duyệt hết là đủ, đừng tìm mẹo.", "<b>Read the limits first</b>: when n is small, visiting everything is enough."], { rows: n, only: true, lines: [6] });
    return { answer, steps, A, x, T, n };
  },

  draw(st, g, { A, x, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = A.map((_, i) => i); note("an", ["mảng", "array"], { size: 13 }); cells("a", A, (v, i) => (st.l !== undefined && i >= st.l ? (i === st.l ? "g0!" : "g0") : ""), { idx: false, max: 50, h: 34 });
    if (st.rows !== undefined) { table("t", T.map((q, l) => q.map((v) => (!v ? null : l < st.rows ? v.s : ""))), (v, i, j) => { const e = T[i][j]; if (v === "") return "-"; return e.ok ? (i === st.l || st.only ? "g2!" : "g2") : st.only ? "-" : e.last ? "g1" : ""; }, { side: A.map((v) => [`từ ${v}`, `from ${v}`]), sw: 56, max: 50, h: n > 6 ? 28 : 32, size: 15 }); note("tn", ["mỗi hàng: tổng khi kéo dài dần sang phải", "each row: the sum as the run grows"], { size: 13 }); if (!st.only && st.rows) note("lg", [`xanh: đủ hai đầu; cam: chỉ kết thúc bằng ${x}`, `green: both ends; orange: only ends in ${x}`], { size: 13 }); }
    if (st.run !== undefined) chips("c", [[`đã đếm ${st.run}`, `counted ${st.run}`]], () => (st.run === answer ? "g2" : "")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
