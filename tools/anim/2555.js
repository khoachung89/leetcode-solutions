const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2555, Maximize Win From Two Segments. Fix the right segment as a sliding window ending at each prize. The best left segment uses only prizes before that window, and its count was already noted. Prizes are stacked dots on a line. Viewers play, pause, step or scrub, switch language, change speed and try random short sorted positions and a small length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 3, 3, 4, 6], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 3, 3, 5], 2] },
    ex1: { name: ["Đoạn dài bằng 0", "Segments of length 0"], input: [[1, 2, 3, 4], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let p = 1; return [arr(r(2, 9), () => (p += r(0, 2))), r(0, 4)];
  },
  code: [
    ["trái = 0,     tốt[0] = 0,     đáp án = 0", "left = 0,     best[0] = 0,     answer = 0"],
    ["với mỗi quà phải (đầu cuối của đoạn thứ hai):", "for each prize right (end of the second segment):"],
    ["    chừng nào P[phải] − P[trái] > k:   trái += 1", "    while P[right] − P[left] > k:   left += 1"],
    ["    c = phải − trái + 1", "    c = right − left + 1"],
    ["    đáp án = max(đáp án,   c + tốt[trái])          (đoạn một nằm trước)", "    answer = max(answer,   c + best[left])          (segment one lies before)"],
    ["    tốt[phải + 1] = max(tốt[phải],   c)", "    best[right + 1] = max(best[right],   c)"],
    ["trả về đáp án", "return answer"],
  ],

  record([P, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, bt = [0], bw = [null], T = []; let l = 0, answer = 0, B = null; const mxs = (() => { let c = 0, z = 0; for (let i = 0; i < n; i++) { if (i && P[i] === P[i - 1]) c++; else c = 1; z = Math.max(z, c); } return z; })(), sm = n <= 13 && P[n - 1] - P[0] <= 26 && mxs <= 6; for (let i = 0; i < n; i++) { const o = l; while (P[i] - P[l] > k) l++; const c = i - l + 1, s = c + bt[l], up = s > answer; if (up) { answer = s; B = [[l, i], bw[l]]; } if (c > bt[i]) { bt.push(c); bw.push([l, i]); } else { bt.push(bt[i]); bw.push(bw[i]); } if (sm) T.push({ i, l, c, s, up, a: answer, pv: bt[l], w: [l, i], v: bw[l], nb: bt[i + 1] }); }
    let gA = 0, gW = null, gV = null, g2 = 0; { let a = 0; for (let i = 0; i < n; i++) { while (P[i] - P[a] > k) a++; if (i - a + 1 > gA) { gA = i - a + 1; gW = [a, i]; } } const R = P.map((_, i) => i).filter((i) => i < gW[0] || i > gW[1]); a = 0; for (let q = 0; q < R.length; q++) { while (P[R[q]] - P[R[a]] > k) a++; if (q - a + 1 > g2) { g2 = q - a + 1; gV = [R[a], R[q]]; } } }
    push(0, [`Hai đoạn dài ${num(k)}, nhiều quà nhất`, `Two segments of length ${numE(k)}, most prizes`], ["Mỗi chấm là một phần quà ở vị trí của nó. Đặt hai đoạn để nhận <b>nhiều quà nhất</b>.", "Each dot is a prize at its position. Place two segments to collect <b>the most prizes</b>."], {});
    push(0, [`Nhiều nhất ${num(answer)} quà`, `At most ${numE(answer)} prize${es(answer)}`], ["Hai đoạn không cần chồng lên nhau.", "The two segments never need to overlap."], { w: sm ? B[0] : null, v: sm ? B[1] : null });
    push(1, ["Lấy đoạn tốt nhất hai lần?", "Take the best segment twice?"], gA + g2 < answer ? [`Đoạn tốt nhất được ${num(gA)}, phần còn lại chỉ được ${num(g2)}: tổng <b>${num(gA + g2)}</b>, thua ${num(answer)}.`, `The best takes ${numE(gA)}, what is left gives ${numE(g2)}: <b>${numE(gA + g2)}</b>, less than ${numE(answer)}.`] : [`Ở đây được ${num(gA + g2)}, vừa đủ, nhưng đoạn tốt nhất có thể <b>cắt đôi</b> phần còn lại.`, `It gives ${numE(gA + g2)} here, but the best segment can <b>split</b> what is left.`], { w: sm ? gW : null, v: sm ? gV : null, bad: true });
    push(2, ["Cố định đoạn bên phải", "Fix the right segment"], ["Đoạn bên trái chỉ dùng các quà <b>đứng trước nó</b>. Kết quả tốt nhất của phần trước đã <b>ghi sẵn</b>.", "The left one only uses prizes <b>before it</b>. The best result for that part is <b>already noted</b>."], { k: 0, lines: [0] });
    T.forEach((t) => push(2, [`Đoạn phải có ${t.c}, trước nó ${t.pv}: ${t.s}`, `Right one ${t.c}, before it ${t.pv}: ${t.s}`], t.up ? [`<b>${t.a}</b> là nhiều nhất đến giờ.`, `<b>${t.a}</b> is the most so far.`] : [`Không hơn ${t.a}.`, `No better than ${t.a}.`], { ...t, k: t.i + 1, cur: t.i, lines: [1, 2, 3, 4, 5] })); if (!T.length) push(2, ["Trượt đoạn phải", "Slide the right segment"], ["Mỗi con trỏ chỉ đi tới.", "Each pointer only moves forward."], { lines: [1, 2, 3, 4, 5] });
    end([`Nhiều nhất: <b>${num(answer)}</b> phần quà.`, `At most: <b>${numE(answer)}</b> prize${es(answer)}.`], ["Hai con trỏ chỉ đi tới: <b>O(n)</b>.", "Two pointers that only advance: <b>O(n)</b>."], ["Hai phần rời nhau? <b>Cố định một phần</b>, nhớ kết quả tốt nhất phía trước.", "Two separate parts? <b>Fix one</b>, remember the best before it."], { w: sm ? B[0] : null, v: sm ? B[1] : null, lines: [6] });
    return { answer, steps, P, k0: k, bt, n, sm, mxs, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, k0, bt, n, sm, mxs, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(too much data to draw)"]); else { const lo = P[0], hi = Math.max(P[n - 1], lo + 1), u = Math.min(44, (W - 60) / (hi - lo)), x0 = W / 2 - u * (hi - lo) / 2, X = (p) => x0 + (p - lo) * u, d = Math.min(20, u - 3), base = y + 8 + mxs * (d + 2), Lk = []; let c = 0; P.forEach((p, i) => { c = i && p === P[i - 1] ? c + 1 : 0; Lk.push(c); }); const inr = (w, i) => w && i >= w[0] && i <= w[1], c1 = st.bad ? "red" : "g2"; P.forEach((p, i) => g.box("p" + i, X(p), base - d / 2 - Lk[i] * (d + 2), d, d, { r: d / 2, c: inr(st.w, i) ? (st.bad ? "red" : st.cur != null ? "g1" : "g2") : inr(st.v, i) ? "g3" : "soft", fill: inr(st.w, i) || inr(st.v, i) ? "tint" : "pane", on: i === st.cur })); g.line("ax", x0 - 14, base + 2, X(hi) + 14, base + 2, { c: "soft", w: 1.6 }); const sg = (key, w, c, right) => { const a = right ? Math.max(P[w[1]] - k0, w[0] ? P[w[0] - 1] + 0.3 : -1e9) : P[w[0]], z = right ? P[w[1]] : Math.min(P[w[0]] + k0, P[w[1] + 1] - 0.3 || 1e9), A = Math.max(x0 - 12, X(a) - 6), Z = Math.min(X(hi) + 12, X(z) + 6); g.line(key, A, base + 7, Z, base + 7, { c, w: 5 }); }; if (st.v) sg("sv", st.v, "g3", false); if (st.w) sg("sw", st.w, st.bad ? "red" : st.cur != null ? "g1" : "g2", true); const ps = [...new Set(P)]; let lx = -99; ps.forEach((p) => { if (X(p) - lx >= 18) { g.text("t" + p, X(p), base + 21, String(p), { size: 12, c: "soft" }); lx = X(p); } }); y = base + 32; if (st.k != null) { table("b", [bt.map((v, i) => (i <= st.k ? v : ""))], (v, _, i) => (v === "" ? "~" : i === st.l && st.cur != null ? "g3!" : i === st.k && st.cur != null ? "g0!" : ""), { side: [g.t(["tốt", "best"])], sw: 36, max: 36, h: 27, size: 13.5 }); if (st.a != null) chips("z", [[`${st.c} + ${st.pv} = ${st.s}`, `${st.c} + ${st.pv} = ${st.s}`], [`nhiều nhất: ${st.a}`, `most: ${st.a}`]], (_, i) => (i ? (st.up ? "g2!" : "g2") : "g1"), { size: 13 }); } }
    if (st.done) ans([`${out} quà`, `${outE} prize${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
