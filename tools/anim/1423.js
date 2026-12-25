const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1423, Maximum Points You Can Obtain from Cards. The cards taken sit at the two ends, so the cards left behind always form one block in the middle. Taking the most means leaving the least: slide a window over the blocks of that length. Viewers play, pause, step or scrub, switch language, change speed and try random rows of cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 9, 1, 2, 6, 4], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 1], 3] },
    ex1: { name: ["Lấy hết", "Take them all"], input: [[9, 7, 8], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9); return [arr(n, () => r(1, 12)), r(1, n)];
  },
  code: [
    ["dài = n − k          (số lá phải bỏ lại, luôn liền nhau)", "len = n − k          (cards left behind, always in one block)"],
    ["bỏ = tổng của dài lá đầu tiên,     ít nhất = bỏ", "left = sum of the first len cards,     least = left"],
    ["trượt cửa sổ sang phải từng lá:", "slide the window right one card at a time:"],
    ["    bỏ = bỏ + lá mới vào − lá cũ ra", "    left = left + card coming in − card going out"],
    ["    ít nhất = min(ít nhất, bỏ)", "    least = min(least, left)"],
    ["trả về tổng tất cả − ít nhất", "return total − least"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = n - k, tot = A.reduce((a, b) => a + b, 0), T = [], sm = n <= 10 && A.every((v) => v <= 99); let c = 0, mn = Infinity, bi = 0; for (let i = 0; i < L; i++) c += A[i]; for (let i = 0; i <= k; i++) { if (i) c += (L ? A[i + L - 1] : 0) - (L ? A[i - 1] : 0); const up = c < mn; if (up) { mn = c; bi = i; } if (sm && L) T.push({ i, c, up, mn }); if (!L) break; } const answer = tot - mn; let l = 0, h = n - 1, gr = 0; const gt = []; for (let q = 0; q < k; q++) { if (A[l] > A[h]) { gr += A[l]; gt.push(l++); } else { gr += A[h]; gt.push(h--); } } const tk = (i) => [...A.slice(0, i), ...A.slice(i + L)];
    push(0, [`Lấy ${num(k)} lá ở hai đầu`, `Take ${numE(k)} card${es(k)} from the ends`], ["Mỗi lần chỉ được lấy lá <b>ngoài cùng bên trái hoặc bên phải</b>. Tổng điểm lớn nhất là bao nhiêu?", "Each time you may take only the <b>leftmost or rightmost</b> card. What is the largest total?"], {});
    push(0, [`Nhiều nhất ${num(answer)}`, `${numE(answer)} at most`], [sm ? `Lấy ${tk(bi).join(" + ")} = ${num(answer)}.` : "Phần lấy ở hai đầu có tổng lớn nhất.", sm ? `Take ${tk(bi).join(" + ")} = ${numE(answer)}.` : "The best mix of the two ends."], { w: bi, ok: 1 });
    push(1, ["Cứ lấy lá lớn hơn ở hai đầu?", "Always take the larger end?"], gr < answer ? [`Chỉ được <b>${num(gr)}</b>. Một lá lớn có thể <b>nấp sau</b> một lá nhỏ.`, `That gives only <b>${numE(gr)}</b>. A large card may <b>hide behind</b> a small one.`] : ["Có khi thua, vì một lá lớn có thể <b>nấp sau</b> một lá nhỏ.", "It can lose, as a large card may <b>hide behind</b> a small one."], gr < answer ? { gt } : {});
    push(2, ["Nhìn vào phần bỏ lại", "Look at what stays"], L ? [`Các lá bỏ lại luôn là <b>một khúc liền ${num(L)} lá</b>. Lấy nhiều nhất nghĩa là bỏ lại <b>ít nhất</b>.`, `The cards left are always <b>one block of ${numE(L)}</b>. Taking the most means leaving the <b>least</b>.`] : ["Lấy hết nên không bỏ lại lá nào.", "Everything is taken, so nothing stays."], { w: L ? 0 : null, tot, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.i ? [`Trượt: + ${A[t.i + L - 1]} − ${A[t.i - 1]}, bỏ lại ${t.c}`, `Slide: + ${A[t.i + L - 1]} − ${A[t.i - 1]}, leaving ${t.c}`] : [`Khúc đầu tiên: bỏ lại ${t.c}`, `First block: leaving ${t.c}`], [t.up ? `Ít nhất tới giờ. Lấy được ${tot} − ${t.c} = <b>${tot - t.c}</b>.` : `Không ít hơn ${t.mn}. Lấy được ${tot - t.c}.`, t.up ? `The least so far. That takes ${tot} − ${t.c} = <b>${tot - t.c}</b>.` : `Not below ${t.mn}. That takes ${tot - t.c}.`], { w: t.i, c: t.c, mn: t.mn, up: t.up, tot, lines: t.i ? [2, 3, 4] : [1] })); else if (L) push(2, ["Trượt cửa sổ một lượt", "Slide the window once"], [`Chỉ có ${num(k + 1)} vị trí.`, `There are just ${numE(k + 1)} positions.`], { lines: [1, 2, 3, 4] });
    end([`${num(tot)} − ${num(mn)} = <b>${num(answer)}</b>`, `${numE(tot)} − ${numE(mn)} = <b>${numE(answer)}</b>`], ["Cộng một lượt, trượt một lượt: <b>O(n)</b>.", "One pass to add, one to slide: <b>O(n)</b>."], ["Thứ cần chọn nằm rải ở hai đầu? Hãy nhìn <b>phần còn lại</b>, thường gọn hơn.", "What you pick lies at both ends? Look at <b>what remains</b>; it is usually simpler."], { w: L ? bi : null, ok: 1, lines: [5] });
    return { answer, steps, A: sm ? A : [], L, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lá để vẽ)", "(too many cards to draw)"]); else { const u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 30, w = st.w != null && L; if (w) g.box("win", (X(st.w) + X(st.w + L - 1)) / 2, y0, L * u, 56, { t: "", r: 10, c: "red", fill: "none", layer: 0, edge: 2.2, dash: true }); A.forEach((v, i) => { const lf = w && i >= st.w && i < st.w + L, t = st.gt ? st.gt.includes(i) : (st.w != null || st.ok) && !lf; g.box("a" + i, X(i), y0, u - 9, 42, { t: String(v), size: 18, bold: true, r: 7, c: lf ? "line" : st.gt && t ? "red" : t ? "g2" : "g0", fill: lf ? "pane" : "tint", on: !!t }); }); y = y0 + 36; if (st.c != null) chips("sc", [g.t(["bỏ lại: ", "left: "]) + st.c, g.t(["ít nhất: ", "least: "]) + st.mn, g.t(["lấy: ", "taken: "]) + (st.tot - st.mn)], (v, i) => ["red", "soft", "g2"][i], { size: 14.5, h: 30 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
