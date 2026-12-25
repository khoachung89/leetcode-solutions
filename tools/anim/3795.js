const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3795, Minimum Subarray Length With Distinct Sum At Least K. Every value is positive, so a wider window never has a smaller distinct sum. Grow on the right, shrink on the left while the sum still reaches k, and count copies to know when a value truly leaves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 2, 2, 5, 4, 1], 9] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 1], 4] },
    ex1: { name: ["Không đạt được k", "k is out of reach"], input: [[1, 1, 1, 1], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 6)), r(1, 12)];
  },
  code: [
    ["trái = 0,   tổng = 0,   đếm = bảng băm rỗng", "left = 0,   sum = 0,   count = empty hash map"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    đếm[nums[r]] += 1,   nếu thành 1 thì tổng += nums[r]", "    count[nums[r]] += 1,   if it becomes 1:  sum += nums[r]"],
    ["    khi tổng ≥ k:", "    while sum ≥ k:"],
    ["        tốt nhất = min(tốt nhất, r − trái + 1)", "        best = min(best, r − left + 1)"],
    ["        đếm[nums[trái]] −= 1,  nếu về 0 thì tổng −= nums[trái];   trái += 1", "        count[nums[left]] −= 1,  if it becomes 0:  sum −= nums[left];   left += 1"],
    ["return tốt nhất,  hoặc −1", "return best,  or −1"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(), log = []; let l = 0, s = 0, best = n + 1, w = null; const put = (x) => log.length < 40 && log.push({ ...x, l, s, best }); for (let e = 0; e < n; e++) { const c = (C.get(A[e]) || 0) + 1; C.set(A[e], c); if (c === 1) s += A[e]; put({ t: "in", e, c }); while (s >= k) { const len = e - l + 1, up = len < best; if (up) { best = len; w = [l, e]; } const d = C.get(A[l]) - 1; C.set(A[l], d); const was = s, wl = l; put({ t: "ok", e, len, up }); if (!d) s -= A[l]; l++; put({ t: "out", e, d, wl, was }); } } const answer = best > n ? -1 : best, df = (a, b) => [...new Set(A.slice(a, b + 1))].slice(0, 7).join(" + ");
    push(0, ["Giá trị trùng chỉ tính một lần", "Repeated values count once"], w ? [`Đoạn ${w[0]}..${w[1]}: các giá trị khác nhau cộng lại ${df(...w)}${new Set(A.slice(w[0], w[1] + 1)).size > 1 ? ` = <b>${[...new Set(A.slice(w[0], w[1] + 1))].reduce((a, b) => a + b, 0)}</b>` : ""}.`, `Places ${w[0]}..${w[1]}: the distinct values add up to ${df(...w)}${new Set(A.slice(w[0], w[1] + 1)).size > 1 ? ` = <b>${[...new Set(A.slice(w[0], w[1] + 1))].reduce((a, b) => a + b, 0)}</b>` : ""}.`] : [`Cả mảng chỉ được ${df(0, n - 1)}.`, `The whole array only gives ${df(0, n - 1)}.`], w ? { l: w[0], e: w[1] } : {});
    push(0, [`Đoạn ngắn nhất đạt ít nhất ${num(k)}`, `The shortest part reaching ${numE(k)}`], answer < 0 ? ["Không đoạn nào đạt: <b>−1</b>.", "None does: <b>−1</b>."] : [`Dài <b>${answer}</b>.`, `Its length is <b>${answer}</b>.`], {});
    push(1, ["Thử mọi đoạn?", "Try every part?"], ["100.000 phần tử có <b>5 tỉ</b> đoạn.", "100,000 elements have <b>5 billion</b> parts."], {});
    push(1, ["Bỏ một số ra thì trừ luôn?", "Subtract a value whenever one leaves?"], ["Chưa chắc. Nếu <b>còn bản khác</b> của nó trong cửa sổ thì tổng không đổi. Vì vậy phải đếm.", "Not always. If <b>another copy</b> is still in the window, the sum stays. That is why we count."], {});
    push(2, ["Cửa sổ trượt", "A sliding window"], ["Mở rộng thì tổng không giảm, thu hẹp thì không tăng. Nên <b>đầu trái chỉ tiến</b>.", "Growing never lowers the sum, shrinking never raises it. So <b>the left end only advances</b>."], { l: 0, e: -1, s: 0, lines: [0] });
    log.slice(0, 22).forEach((q) => { if (q.t === "ok") push(2, [`Tổng ${num(q.s)} ≥ ${num(k)}: dài ${q.len}`, `Sum ${numE(q.s)} ≥ ${numE(k)}: length ${q.len}`], q.up ? ["<b>Ngắn nhất tới giờ</b>. Thử bỏ bớt bên trái.", "<b>The shortest so far</b>. Try dropping from the left."] : ["Không ngắn hơn. Vẫn thử bỏ bớt bên trái.", "Not shorter. Still, drop from the left."], { l: q.l, e: q.e, s: q.s, best: q.best, ok: true, lines: [3, 4] }); else if (q.t === "out") push(2, [`Bỏ ${A[q.wl]} ở vị trí ${q.wl}`, `Drop ${A[q.wl]} at place ${q.wl}`], q.d ? [`Còn ${q.d} bản nữa của ${A[q.wl]}, <b>tổng giữ nguyên ${num(q.s)}</b>.`, `${q.d} more cop${q.d === 1 ? "y" : "ies"} of ${A[q.wl]} remain${q.d === 1 ? "s" : ""}: <b>the sum stays ${numE(q.s)}</b>.`] : [`Hết ${A[q.wl]} trong cửa sổ: ${num(q.was)} − ${A[q.wl]} = <b>${num(q.s)}</b>.`, `No ${A[q.wl]} left in the window: ${numE(q.was)} − ${A[q.wl]} = <b>${numE(q.s)}</b>.`], { l: q.l, e: q.e, s: q.s, best: q.best, gone: q.wl, lines: [5] }); else push(2, [`Thêm ${A[q.e]} ở vị trí ${q.e}`, `Add ${A[q.e]} at place ${q.e}`], q.c === 1 ? [`Giá trị mới: tổng thành <b>${num(q.s)}</b>.`, `A new value: the sum becomes <b>${numE(q.s)}</b>.`] : [`Đã có ${A[q.e]} rồi, <b>không cộng thêm</b>.`, `${A[q.e]} is there already: <b>nothing added</b>.`], { l: q.l, e: q.e, s: q.s, best: q.best, at: q.e, lines: [1, 2] }); });
    end([answer < 0 ? "Không đạt được: <b>−1</b>." : `Ngắn nhất: <b>${answer}</b>.`, answer < 0 ? "Never reached: <b>−1</b>." : `The shortest: <b>${answer}</b>.`], ["Mỗi phần tử vào và ra <b>một lần</b>: thời gian tuyến tính.", "Each element enters and leaves <b>once</b>: linear time."], ["Đại lượng chỉ tăng khi mở rộng? Dùng <b>cửa sổ trượt</b>.", "A quantity that only grows with width? Use a <b>sliding window</b>."], w ? { l: w[0], e: w[1], best: answer, lines: [6] } : { lines: [6] });
    return { answer, steps, A, k, n };
  },

  draw(st, g, { A, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inn = (i) => st.e != null && i >= st.l && i <= st.e, fst = (i) => { for (let j = st.l; j < i; j++) if (A[j] === A[i]) return false; return true; }; chips("k", [`k = ${k}`], () => "g3"); note("an", ["mảng nums (đậm: được cộng; nhạt viền đứt: bản trùng)", "nums (tinted: counted; dashed: a repeat)"], { size: 13 });
    cells("a", A, (v, i) => (i === st.gone ? "red~" : inn(i) ? (fst(i) ? "g2" + (i === st.at ? "!" : "") : "~") : st.e != null ? "-" : ""), { max: 48, h: 40 });
    const L = []; if (st.s != null) L.push([`tổng = ${st.s}`, `sum = ${st.s}`]); if (st.best != null && st.best <= n) L.push([`ngắn nhất: ${st.best}`, `shortest: ${st.best}`]); if (L.length) chips("s", L, (v, i) => (i || st.s == null ? "g1" : st.s >= k ? "g2!" : "g2")); if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
