const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2653, Sliding Subarray Beauty. Only negatives can be an answer and they lie between −50 and −1, so keep a small count table. Slide the window (one in, one out), then add up counts from the smallest value until reaching x. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with small values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, -1, -3, 4, -2, -1, -2], 4, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, -3, -2, 3], 3, 2] },
    ex1: { name: ["Giá trị lặp lại", "Repeated values"], input: [[-2, -2, -2, 1], 3, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9), k = r(1, n); return [arr(n, () => r(-5, 3)), k, r(1, k)];
  },
  code: [
    ["đếm[v] = 0 với v từ −50 đến −1", "count[v] = 0 for v from −50 to −1"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    A[i] âm:   đếm[A[i]] += 1          (số mới vào)", "    A[i] negative:   count[A[i]] += 1          (the new one)"],
    ["    A[i − k] âm:   đếm[A[i − k]] −= 1          (số cũ ra)", "    A[i − k] negative:   count[A[i − k]] −= 1          (the one leaving)"],
    ["    cộng dồn đếm từ −50 lên:   đạt x ở v thì đáp án là v", "    add up counts from −50:   reaching x at v gives v"],
    ["    không đạt x:   đáp án là 0", "    x is never reached:   the answer is 0"],
    ["trả về mọi đáp án", "return all the answers"],
  ],

  record([A, k, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, cnt = new Map(), answer = [], T = [], vals = [...new Set(A.filter((v) => v < 0))].sort((a, b) => a - b), sm = n <= 11 && vals.length <= 8; for (let i = 0; i < n; i++) { if (A[i] < 0) cnt.set(A[i], (cnt.get(A[i]) || 0) + 1); if (i >= k && A[i - k] < 0) cnt.set(A[i - k], cnt.get(A[i - k]) - 1); if (i >= k - 1) { let s = 0, b = 0; for (const v of vals) { s += cnt.get(v) || 0; if (s >= x) { b = v; break; } } answer.push(b); if (sm) T.push({ i, b, c: vals.map((v) => cnt.get(v) || 0), tot: vals.reduce((q, v) => q + (cnt.get(v) || 0), 0) }); } } const ls = answer.map((v) => num(v)).join(", ");
    push(0, [`Số nhỏ thứ ${x} của mỗi đoạn dài ${num(k)}`, `Number ${x} from the bottom, per window`], [`Nếu số nhỏ thứ ${x} trong đoạn là <b>số âm</b> thì ghi nó, còn không thì ghi <b>0</b>.`, `In each window of ${numE(k)}: if the number ranked ${x} from the smallest is <b>negative</b>, write it, otherwise <b>0</b>.`], { w: [0, k - 1] });
    push(0, ["Đáp án là một dãy số", "The answer is a list"], sm ? [`<b>${ls}</b>.`, `<b>${ls}</b>.`] : ["Mỗi đoạn một số.", "One number per window."], { all: true });
    push(1, ["Sắp xếp lại từng đoạn?", "Sort each window?"], ["Tốn <b>O(n · k log k)</b>, mà hai đoạn liền nhau chỉ khác <b>một số vào, một số ra</b>.", "It costs <b>O(n · k log k)</b>, though neighbours differ by just <b>one in, one out</b>."], { w: [0, k - 1] });
    push(2, ["Chỉ đếm các số âm", "Count only the negatives"], ["Số âm chỉ có <b>50 giá trị</b>, từ −50 đến −1. Giữ số lần có mặt của từng giá trị trong đoạn.", "Negatives take just <b>50 values</b>, −50 to −1. Keep how often each is in the window."], { w: [0, k - 1], c: sm ? vals.map(() => 0) : null, lines: [0] });
    T.forEach((t) => push(2, t.i >= k ? [`${num(A[t.i])} vào, ${num(A[t.i - k])} ra`, `${numE(A[t.i])} in, ${numE(A[t.i - k])} out`] : [`Đoạn đầu tiên`, `The first window`], t.b ? [`Cộng dồn từ số nhỏ nhất, đạt ${x} ở <b>${num(t.b)}</b>.`, `Adding from the smallest, ${x} is reached at <b>${numE(t.b)}</b>.`] : [`Chỉ có ${t.tot} số âm, chưa đủ ${x}: ghi <b>0</b>.`, `Only ${t.tot} negative${es(t.tot)}, short of ${x}: write <b>0</b>.`], { w: [t.i - k + 1, t.i], ...t, lines: [1, 2, ...(t.i >= k ? [3] : []), t.b ? 4 : 5] })); if (!T.length) push(2, ["Trượt đoạn và tra bảng", "Slide and look up"], ["Mỗi đoạn nhiều nhất 50 bước.", "At most 50 steps per window."], { lines: [1, 2, 3, 4, 5] });
    end([sm ? `Đáp án: <b>${ls}</b>.` : `Đã có <b>${num(answer.length)}</b> đáp án.`, sm ? `The answer: <b>${ls}</b>.` : `All <b>${numE(answer.length)}</b> answers are ready.`], ["Mỗi đoạn đi qua 50 ô: <b>O(50 · n)</b>.", "50 cells per window: <b>O(50 · n)</b>."], ["Giá trị nằm trong khoảng hẹp? Thay sắp xếp bằng <b>bảng đếm</b>.", "Values in a narrow range? Replace sorting by a <b>count table</b>."], { all: true, lines: [6] });
    return { answer, steps, A, k, x, sm, vals, answer, ls };
  },

  draw(st, g, { A, k, x, sm, vals, answer, ls }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const w = st.w, C = cells("a", A.map(f), (_, i) => (st.all ? (A[i] < 0 ? "g3" : "") : i === st.i ? "g1!" : st.i != null && i === st.i - k ? "red-" : i >= w[0] && i <= w[1] ? (A[i] < 0 ? "g3" : "g0") : "-"), { max: 42 }); if (w) { g.line("w", C.X(w[0]) - C.c / 2 + 3, y + 2, C.X(w[1]) + C.c / 2 - 3, y + 2, { c: "g1", w: 3.2 }); y += 14; } if (vals.length && st.c) { let s = 0; const ps = st.c.map((v) => (s += v)), hit = ps.findIndex((v) => v >= x); table("c", [st.c, ps], (v, i, j) => (st.i == null ? "-" : j === hit ? (i ? "g2!" : "g2") : i ? (hit >= 0 && j > hit ? "-" : "") : v ? "g3" : "-"), { top: vals.map(f), side: [g.t(["số lần", "count"]), g.t(["cộng dồn", "running"])], sw: 62, max: 40, h: 28, size: 14 }); } const got = st.all ? answer.length : st.i != null ? st.i - k + 2 : 0; note("n", ["đáp án của từng đoạn:", "answer of each window:"], { size: 12.5 }); chips("r", answer.map((v, i) => (i < got ? f(v) : "?")), (_, i) => (i >= got ? "~" : !st.all && i === got - 1 ? "g2!" : "g2"), { size: 14, h: 27, min: 32 }); }
    if (st.done) ans(sm ? ls : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
