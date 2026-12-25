const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2365, Task Scheduler II. The order is fixed, so do each task as early as it can go. For every kind remember the first day it is allowed again, and jump straight there instead of counting rest days. Viewers play, pause, step or scrub, switch language, change speed and try random short task lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 1, 3, 2, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 2, 3, 1], 3] },
    ex1: { name: ["Không phải nghỉ", "No rest needed"], input: [[1, 2, 3, 4], 100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 4)), r(1, 3)];
  },
  code: [
    ["ngày = 0,     rảnh = bảng rỗng          (rảnh[loại] = ngày sớm nhất được làm lại)", "day = 0,     free = empty table          (free[kind] = first day it is allowed again)"],
    ["với mỗi việc loại t, theo thứ tự:", "for each task of kind t, in order:"],
    ["    ngày = max(ngày + 1,   rảnh[t])", "    day = max(day + 1,   free[t])"],
    ["    rảnh[t] = ngày + space + 1", "    free[t] = day + space + 1"],
    ["trả về ngày", "return day"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = new Map(), T = []; let d = 0; const ds = A.map((t, i) => { const p = d, f = F.get(t) || 0; d = Math.max(d + 1, f); F.set(t, d + k + 1); if (n <= 12) T.push({ i, t, p, f, d, F: [...F] }); return d; }); const answer = d, sm = n <= 12 && answer <= 35, C = new Map(); A.forEach((t) => C.set(t, (C.get(t) || 0) + 1)); const mx = Math.max(...C.values()), tie = [...C.values()].filter((x) => x === mx).length, fr = Math.max(n, (mx - 1) * (k + 1) + tie), kinds = [...new Set(A)], rest = answer - n;
    push(0, ["Làm việc đúng thứ tự, có nghỉ", "Tasks in order, with rests"], [`Mỗi ngày một việc. Hai việc cùng loại phải cách nhau <b>ít nhất ${num(k)} ngày</b> trọn vẹn. Ngày nào xong?`, `One task a day. Two tasks of the same kind need <b>at least ${numE(k)} full day${es(k)}</b> between them. When are we done?`], { i: -1 });
    push(0, [`Xong vào ngày ${num(answer)}`, `Done on day ${numE(answer)}`], rest ? [`${num(n)} ngày làm và <b>${num(rest)} ngày nghỉ</b>.`, `${numE(n)} working day${es(n)} and <b>${numE(rest)} rest day${es(rest)}</b>.`] : ["Không phải nghỉ ngày nào.", "No rest day at all."], { i: n - 1, all: true });
    push(1, ["Xếp lại thứ tự cho ít phải nghỉ?", "Reorder to rest less?"], fr < answer ? [`Nếu được đổi thứ tự thì chỉ cần ${num(fr)} ngày. Nhưng đề bắt <b>làm đúng thứ tự</b>.`, `With free order ${numE(fr)} day${es(fr)} would do. But the tasks must go <b>in the given order</b>.`] : ["Không được: đề bắt làm <b>đúng thứ tự</b>. Nhờ vậy cũng chẳng có gì phải chọn.", "Not allowed: the <b>order is fixed</b>. So there is nothing to choose."], { i: -1, wr: true });
    push(2, ["Làm sớm nhất có thể", "Do each as early as possible"], ["Làm muộn hơn chỉ đẩy lùi mọi việc sau. Với mỗi loại, nhớ <b>ngày được làm lại</b>.", "Waiting longer only delays the rest. For each kind remember <b>when it is allowed again</b>."], { i: -1, F: [], lines: [0] });
    if (sm) T.forEach((q) => push(2, [`Việc loại ${q.t}: ngày ${q.d}`, `Kind ${q.t}: day ${q.d}`], !q.f ? ["Loại này chưa làm lần nào, làm ngay ngày kế tiếp.", "First time for this kind: do it the very next day."] : q.f > q.p + 1 ? [`Ngày kế là ${q.p + 1}, nhưng loại ${q.t} phải đợi tới <b>${q.f}</b>. Nhảy thẳng tới đó.`, `The next day is ${q.p + 1}, but kind ${q.t} must wait until <b>${q.f}</b>. Jump there.`] : [`Được làm lại từ ngày ${q.f}, đã qua rồi. Làm ngay ngày <b>${q.d}</b>.`, `Allowed again since day ${q.f}, so do it right away on day <b>${q.d}</b>.`], { i: q.i, cur: q.i, F: q.F, lines: [1, 2, 3] })); else push(2, ["Nhảy thẳng tới ngày làm được", "Jump straight to the right day"], ["Không đếm từng ngày nghỉ, vì có thể có tới hàng tỉ ngày.", "Do not count rest days one by one; there may be billions."], { lines: [1, 2, 3] });
    end([`Xong việc cuối vào ngày <b>${num(answer)}</b>.`, `The last task is done on day <b>${numE(answer)}</b>.`], ["Mỗi việc một phép tính: <b>O(n)</b>.", "One step per task: <b>O(n)</b>."], ["Thay vì đếm từng ngày, <b>nhảy tới sự kiện kế tiếp</b>.", "Instead of counting days, <b>jump to the next event</b>."], { i: n - 1, all: true, lines: [4] });
    return { answer, steps, A: sm ? A : [], ds: sm ? ds : [], kinds, sm, k0: k, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, ds, kinds, sm, k0, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lịch quá dài để vẽ)", "(calendar too long to draw)"]); else { const kd = ["g0", "g1", "g3", "g2"], co = (t) => kd[kinds.indexOf(t) % 4]; cells("a", A, (t, i) => (st.cur === i ? co(t) + "!" : i <= st.i || st.i < 0 ? co(t) : ""), { idx: false, max: 34, h: 28 }); note("l", ["Lịch", "Calendar"], { c: "soft", size: 13 }); const cw = Math.min(42, (W - 12) / 7), h = 38, rows = Math.ceil(answer / 7), X = (d) => W / 2 + ((d - 1) % 7 - 3) * cw, Y = (d) => y0 + Math.floor((d - 1) / 7) * h, y0 = y + h / 2; const last = st.i >= 0 ? ds[st.i] : 0; for (let d = 1; d <= rows * 7; d++) { const i = ds.indexOf(d), dn = i >= 0 && i <= st.i, rs = d < last && !dn, w = st.cur != null && !dn && d < last && d > (st.cur ? ds[st.cur - 1] : 0); g.box("d" + d, X(d), Y(d), cw - 4, h - 4, { t: "", r: 5, c: dn ? co(A[i]) : w ? "red" : "line", fill: dn || w ? "tint" : d > answer ? "none" : "pane", on: st.cur === i && dn, dash: d > answer }); if (dn) g.text("t" + d, X(d), Y(d) + 5, String(A[i]), { size: 17, bold: true, c: "ink" }); else if (rs) g.text("r" + d, X(d), Y(d) + 6, ["nghỉ", "rest"], { size: 11.5, c: w ? "red" : "soft" }); if (d <= answer) g.text("n" + d, X(d) - cw / 2 + 10, Y(d) - 10, String(d), { size: 11, c: "soft" }); } y = y0 + (rows - 1) * h + h / 2 + 6; if (st.F && st.F.length) chips("f", st.F.map(([t, f]) => [`loại ${t}: từ ngày ${f}`, `kind ${t}: from day ${f}`]), (_, z) => co(st.F[z][0]) + (st.cur != null && st.F[z][0] === A[st.cur] ? "!" : ""), { size: 12.5, h: 24 }); }
    if (st.done) ans([`ngày ${out}`, `day ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
