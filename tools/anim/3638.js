const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3638, Maximum Balanced Shipments. A shipment counts as soon as one parcel is lighter than the heaviest seen in it. Closing right there leaves the most parcels for later, so being greedy is safe. Viewers play, pause, step or scrub, switch language, change speed and try random rows of parcels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 3, 4, 6, 6, 1, 7, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 1, 4, 3]] },
    ex1: { name: ["Tăng dần", "Increasing"], input: [[1, 2, 3, 4, 5]] },
    ex2: { name: ["Giảm dần", "Decreasing"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => r(1, 9))];
  },
  code: [
    ["đếm = 0,   nặng nhất = 0", "count = 0,   heaviest = 0"],
    ["với mỗi kiện nặng w:", "for each parcel of weight w:"],
    ["    nếu w < nặng nhất:", "    if w < heaviest:"],
    ["        đếm += 1,   nặng nhất = 0      (đóng nhóm tại đây)", "        count += 1,   heaviest = 0      (close the shipment here)"],
    ["    ngược lại:   nặng nhất = w", "    else:   heaviest = w"],
    ["return đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = [], g0 = []; let b = 0, s = 0, c = 0; A.forEach((w, i) => { const o = b, cl = w < b; if (cl) { c++; g0.push([s, i]); b = 0; } else b = w; T.push({ i, w, o, cl, s, m: A.indexOf(o, s), gs: g0.map((q) => [...q]), c, b }); if (cl) s = i + 1; }); const answer = c;
    push(0, ["Chọn các nhóm kiện liền nhau", "Choose runs of consecutive parcels"], ["Nhóm được tính khi kiện <b>cuối cùng nhẹ hơn</b> kiện nặng nhất trong nhóm. Được bỏ qua kiện.", "A run counts when its <b>last parcel is lighter</b> than its heaviest. Parcels may be skipped."], { gs: g0.slice(0, 1) });
    push(0, [`Nhiều nhất ${num(answer)} nhóm`, `At most ${numE(answer)} shipment${es(answer)}`], ["Các nhóm không được chồng lên nhau.", "The runs may not overlap."], { gs: g0 });
    push(1, ["Thử mọi điểm bắt đầu?", "Try every start?"], ["Với mỗi kiện lại xét mọi nhóm kết thúc ở đó: <b>n²</b> bước, quá chậm.", "For each parcel, every run ending there: <b>n²</b> steps, too slow."], { gs: [] });
    push(1, ["Kéo nhóm dài ra cho chắc?", "Make the runs longer to be safe?"], ["Nhóm dài <b>không được thêm điểm</b>, chỉ lấy mất kiện của nhóm sau.", "A longer run <b>earns nothing extra</b> and takes parcels from the next one."], { gs: [] });
    push(2, ["Đóng nhóm càng sớm càng tốt", "Close as early as possible"], ["Đi từ trái, nhớ kiện nặng nhất của nhóm. Gặp kiện <b>nhẹ hơn</b> là đóng ngay.", "Walk from the left, remembering the heaviest in the run. At the first <b>lighter</b> parcel, close."], { gs: [], lines: [0] });
    T.slice(0, 16).forEach((t) => push(2, t.cl ? [`Kiện ${num(t.w)}: đóng nhóm ${t.c}`, `Weight ${numE(t.w)}: close shipment ${t.c}`] : [`Kiện ${num(t.w)}: chưa đóng được`, `Weight ${numE(t.w)}: keep going`], t.cl ? [`${num(t.w)} < ${num(t.o)}. Nhóm mới bắt đầu từ kiện sau.`, `${numE(t.w)} < ${numE(t.o)}. A new run starts at the next parcel.`] : t.o ? [`Không nhẹ hơn ${num(t.o)}. Nặng nhất giờ là <b>${num(t.b)}</b>.`, `Not lighter than ${numE(t.o)}. The heaviest is now <b>${numE(t.b)}</b>.`] : [`Kiện đầu của nhóm mới.`, "The first parcel of a new run."], { gs: t.gs, i: t.i, s: t.s, h: t.cl ? t.o : t.b, m: t.cl ? t.m : t.i, cl: t.cl, c: t.c, lines: t.cl ? [1, 2, 3] : [1, 4] }));
    push(2, ["Vì sao đóng sớm là đúng?", "Why is closing early right?"], ["Lời giải tốt nhất nào cũng có nhóm đầu kết thúc <b>không sớm hơn</b> nhóm của ta. Thay vào thì phần sau chỉ rộng thêm.", "Any best answer ends its first run <b>no earlier</b> than ours. Swapping ours in only leaves more room later."], { gs: g0, lines: [3] });
    end([`Nhiều nhất <b>${num(answer)}</b> nhóm.`, `At most <b>${numE(answer)}</b> shipment${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đếm nhóm nhiều nhất? <b>Đóng nhóm ngay khi đủ điều kiện</b>.", "Maximize the number of groups? <b>Close each one as soon as it qualifies</b>."], { gs: g0, lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = Math.min(50, (W - 10) / n), of = (i) => (st.gs || []).findIndex(([a, b]) => i >= a && i <= b); y += 4;
    const q = bars("b", A, 130, (v, i) => { const k = of(i); return i === st.i ? (st.cl ? "red!" : "g1!") : i === st.m && st.cl ? "g1!" : k >= 0 ? "g" + [2, 0, 3, 4][k % 4] : st.i != null && i >= st.s && i < st.i ? "g1" : ""; }, { max: mc });
    if (st.h) { const x2 = q.X(st.i) + mc / 2 - 2, x1 = q.X(st.s) - mc / 2 + 2; g.line("hh", x1, q.Y(st.h), x2, q.Y(st.h), { c: "g1", w: 2.5, dash: true, layer: 2 }); }
    y += 2; (st.gs || []).forEach(([a, b], k) => { const c = "g" + [2, 0, 3, 4][k % 4]; g.line("u" + k, q.X(a) - mc / 2 + 5, y, q.X(b) + mc / 2 - 5, y, { c, w: 4 }); g.text("ut" + k, (q.X(a) + q.X(b)) / 2, y + 14, [`nhóm ${k + 1}`, `run ${k + 1}`], { size: 13, bold: true, c }); }); y += 26;
    if (st.i != null) chips("z", [[`nặng nhất: ${st.h}`, `heaviest: ${st.h}`], [`đã đóng: ${st.c}`, `closed: ${st.c}`]], (_, i) => (i ? "g2" : "g1")); if (st.done) ans([`${answer} nhóm`, `${answer} shipment${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
