const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2554, Maximum Number of Integers to Choose From a Range I. To fit as many numbers as possible under a sum, always spend on the cheapest. Go 1, 2, 3, …, skip the banned ones, and stop at the first that no longer fits. The bar shows how much of the sum is used. Viewers play, pause, step or scrub, switch language, change speed and try random small n with a few banned numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 9], 10, 22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 6, 5], 5, 6] },
    ex1: { name: ["Bị cấm hết số nhỏ", "All small ones banned"], input: [[1, 2, 3, 4, 5, 6, 7], 8, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 11); return [arr(r(1, 4), () => r(1, n + 1)), n, r(1, 40)];
  },
  code: [
    ["cấm = tập các số bị cấm,     tổng = 0,     đếm = 0", "banned = set of banned numbers,     sum = 0,     count = 0"],
    ["với x từ 1 đến n:", "for x from 1 to n:"],
    ["    x bị cấm:   bỏ qua", "    x is banned:   skip"],
    ["    tổng + x > giới hạn:   dừng          (số sau còn lớn hơn)", "    sum + x > limit:   stop          (later ones are larger)"],
    ["    tổng += x,     đếm += 1", "    sum += x,     count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([Bn, n, mx]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const H = new Set(Bn), sm = n <= 12, T = [], C = []; let s = 0, answer = 0; for (let x = 1; x <= n; x++) { if (H.has(x)) { if (sm) T.push({ x, ban: true, s, m: answer }); continue; } if (s + x > mx) { if (sm) T.push({ x, stop: true, s, m: answer }); break; } s += x; answer++; if (sm) { C.push(x); T.push({ x, s, m: answer }); } } let g0 = 0, gs = 0; for (let x = n; x >= 1; x--) if (!H.has(x) && gs + x <= mx) { gs += x; g0++; }
    push(0, ["Chọn nhiều số nhất có thể", "Pick as many numbers as possible"], [`Các số khác nhau từ 1 đến ${num(n)}, tránh số bị cấm, tổng <b>không quá ${num(mx)}</b>.`, `Different numbers from 1 to ${numE(n)}, none banned, with a sum of <b>at most ${numE(mx)}</b>.`], { m: 0, s: 0 });
    push(0, [`Nhiều nhất ${num(answer)} số`, `At most ${numE(answer)} number${es(answer)}`], [`Tổng của chúng là ${num(s)}.`, `They add up to ${numE(s)}.`], { m: answer, s, all: true });
    push(1, ["Lấy số lớn trước cho đầy?", "Fill up with big ones first?"], g0 < answer ? [`Chỉ được <b>${num(g0)}</b> số: số lớn ăn hết phần tổng.`, `Only <b>${numE(g0)}</b> number${es(g0)}: big ones eat up the sum.`] : ["Số lớn ăn hết phần tổng nhanh hơn, nên <b>không bao giờ hơn</b> cách lấy số nhỏ.", "Big ones use the sum faster, so it is <b>never better</b> than taking small ones."], { m: 0, s: 0 });
    push(2, ["Số càng nhỏ càng rẻ", "Smaller numbers are cheaper"], ["Đổi một số lớn lấy số nhỏ chưa dùng: số lượng giữ nguyên, <b>tổng giảm</b>. Vậy lấy từ nhỏ lên.", "Swap a large one for an unused small one: same count, <b>smaller sum</b>. So go from small to large."], { m: 0, s: 0, lines: [0] });
    T.forEach((t) => push(2, t.ban ? [`Số ${t.x} bị cấm`, `${t.x} is banned`] : t.stop ? [`${t.s} + ${t.x} = ${t.s + t.x} > ${num(mx)}: dừng`, `${t.s} + ${t.x} = ${t.s + t.x} > ${numE(mx)}: stop`] : [`Lấy ${t.x}: tổng ${t.s}`, `Take ${t.x}: sum ${t.s}`], t.ban ? ["Bỏ qua.", "Skip it."] : t.stop ? ["Các số sau còn lớn hơn nên <b>cũng không vừa</b>.", "Later numbers are larger, so they <b>do not fit either</b>."] : [`Đã có <b>${t.m}</b> số.`, `<b>${t.m}</b> number${es(t.m)} so far.`], { ...t, cur: t.x, lines: t.ban ? [1, 2] : t.stop ? [1, 3] : [1, 4] })); if (!T.length) push(2, ["Đi từ 1 trở lên", "Go up from 1"], ["Dừng khi số kế tiếp không vừa.", "Stop when the next one does not fit."], { m: answer, s, lines: [1, 2, 3, 4] });
    end([`Nhiều nhất: <b>${num(answer)}</b> số.`, `At most: <b>${numE(answer)}</b> number${es(answer)}.`], ["Đi qua n số, tra tập cấm O(1): <b>O(n + b)</b>.", "n numbers with O(1) lookups: <b>O(n + b)</b>."], ["Nhiều món nhất trong một ngân sách? <b>Mua món rẻ nhất trước</b>.", "Most items on a budget? <b>Buy the cheapest first</b>."], { m: answer, s, all: true, lines: [5] });
    return { answer, steps, Bn, n, mx, C, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { Bn, n, mx, C, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng quá lớn để vẽ)", "(range too large to draw)"]); else { const A = Array.from({ length: n }, (_, i) => i + 1), tk = new Set(C.slice(0, st.m)); cells("a", A, (v) => (Bn.includes(v) ? (v === st.cur ? "red!" : "red-") : v === st.cur ? (st.stop ? "red!" : "g2!") : tk.has(v) ? "g2" : st.all ? "-" : ""), { max: 42, idx: false }); const bw = Math.min(W - 30, 320), x0 = W / 2 - bw / 2, yy = y + 14, top = Math.max(mx, st.s + (st.stop ? st.cur : 0)), u = bw / top; g.box("bg", x0 + mx * u / 2, yy, mx * u, 20, { r: 4, fill: "pane", c: "soft", layer: 0 }); let a = 0; C.slice(0, st.m).forEach((v) => { g.box("s" + v, x0 + (a + v / 2) * u, yy, Math.max(2, v * u - 1.5), 20, { r: 3, c: "g2", fill: "tint", on: v === st.cur && !st.stop, t: v * u > 20 ? String(v) : "", size: 12.5 }); a += v; }); if (st.stop) g.box("ov", x0 + (a + st.cur / 2) * u, yy, st.cur * u - 1.5, 20, { r: 3, c: "red", fill: "tint", dash: true, t: st.cur * u > 20 ? String(st.cur) : "", size: 12.5 }); g.line("lm", x0 + mx * u, yy - 14, x0 + mx * u, yy + 14, { c: "red", w: 2.4, layer: 2 }); y = yy + 22; note("n", [`tổng ${st.s} / giới hạn ${mx}`, `sum ${st.s} / limit ${mx}`], { size: 13 }); }
    if (st.done) ans([`${out} số`, `${outE} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
