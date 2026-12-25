const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1049, Last Stone Weight II. In the end each stone was either added or subtracted. So smashing means splitting the stones into two groups with sums as close as possible, a small yes/no table of reachable sums. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of stones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 3, 2, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 7, 4, 1, 8, 1]] },
    ex1: { name: ["Một viên quá nặng", "One stone too heavy"], input: [[9, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(1, 5))];
  },
  code: [
    ["nửa = tổng / 2 (bỏ lẻ),     được[0] = có", "half = total / 2 (rounded down),     can[0] = yes"],
    ["với mỗi viên nặng w:", "for each stone of weight w:"],
    ["    s từ nửa lùi về w:     được[s − w] thì được[s] cũng có", "    s from half down to w:     if can[s − w] then can[s] too"],
    ["tìm s lớn nhất có được[s]", "find the largest s with can[s]"],
    ["trả về tổng − 2 × s", "return total − 2 × s"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = A.reduce((a, b) => a + b, 0), hf = T >> 1, can = Array(hf + 1).fill(-1); can[0] = 0; const S = [[...can]], NW = []; A.forEach((w, i) => { const nw = []; for (let s = hf; s >= w; s--) if (can[s] < 0 && can[s - w] >= 0) { can[s] = i + 1; nw.unshift(s); } S.push([...can]); NW.push(nw); }); let s = hf; while (can[s] < 0) s--; const answer = T - 2 * s, bs = s, ga = []; let q = s; while (q > 0) { const i = can[q] - 1; ga.push(i); q -= A[i]; } const gb = A.map((_, i) => i).filter((i) => !ga.includes(i)), sm = hf <= 16 && n <= 9, h = [...A].sort((a, b) => a - b); while (h.length > 1) { const a = h.pop(), b = h.pop(); if (a !== b) { h.push(a - b); h.sort((x, z) => x - z); } } const gr = h[0] || 0;
    push(0, ["Đập đá vào nhau, còn lại ít nhất", "Smash stones so that least is left"], ["Mỗi lần chọn hai viên: viên nhẹ vỡ hết, viên nặng còn <b>phần chênh lệch</b>. Viên cuối cùng nhẹ nhất có thể là bao nhiêu?", "Pick two stones: the lighter one is gone, the heavier keeps <b>the difference</b>. How light can the last stone be?"], {});
    push(0, [`Còn lại ít nhất: ${num(answer)}`, `Least that is left: ${numE(answer)}`], [answer ? "Không thể ít hơn." : "Mọi viên triệt tiêu hết.", answer ? "It cannot be less." : "All the stones cancel out."], { gp: 1 });
    push(1, ["Luôn đập hai viên nặng nhất?", "Always smash the two heaviest?"], gr > answer ? [`Còn lại <b>${num(gr)}</b>, không phải ít nhất. Tham lam không nhìn trước được.`, `That leaves <b>${numE(gr)}</b>, which is not the least. Being greedy does not look ahead.`] : [`Lần này cũng ra ${num(gr)}, nhưng với nhiều bộ đá khác thì sai.`, `It gives ${numE(gr)} here too, but it is wrong for many other sets of stones.`], {});
    push(2, ["Mỗi viên mang dấu + hoặc −", "Every stone gets a + or a −"], ["Còn lại a − b, rồi lại đập tiếp… Cuối cùng là một tổng có dấu. Vậy chỉ cần <b>chia đá thành hai nhóm có tổng gần nhau nhất</b>.", "a − b is left, then smashed again… The end is a sum with signs. So just <b>split the stones into two groups with sums as close as possible</b>."], {});
    push(2, [`Tổng ${num(T)}, một nhóm không quá ${num(hf)}`, `Total ${numE(T)}, one group holds at most ${numE(hf)}`], ["Hỏi: những tổng nào <b>đạt được</b> bằng một số viên? Lúc đầu chỉ có 0.", "Ask: which sums can be <b>reached</b> with some of the stones? At first only 0."], { k: 0, lines: [0] });
    if (sm) A.forEach((w, i) => push(2, [`Viên ${w}: ${NW[i].length ? `thêm được ${NW[i].length > 7 ? NW[i].length + " tổng" : NW[i].join(", ")}` : "không có tổng mới"}`, `Stone ${w}: ${NW[i].length ? `adds ${NW[i].length > 7 ? NW[i].length + " sums" : NW[i].join(", ")}` : "no new sums"}`], [`Mỗi tổng đã có, cộng thêm ${w}, nếu không quá ${hf}.`, `Every sum already there, plus ${w}, as long as it stays within ${hf}.`], { k: i + 1, u: i, lines: [1, 2] })); else push(2, ["Thêm từng viên vào bảng", "Add the stones one by one"], [`${num(n)} viên đá.`, `${numE(n)} stone${es(n)}.`], { k: n, lines: [1, 2] });
    push(2, [`Tổng lớn nhất đạt được: ${num(bs)}`, `The largest reachable sum: ${numE(bs)}`], [`Nhóm kia có ${num(T - bs)}. Chênh nhau ${num(T)} − 2 × ${num(bs)} = <b>${num(answer)}</b>.`, `The other group has ${numE(T - bs)}. The difference is ${numE(T)} − 2 × ${numE(bs)} = <b>${numE(answer)}</b>.`], { k: n, bs, gp: 1, lines: [3, 4] });
    end([`Còn lại ít nhất <b>${num(answer)}</b>.`, `The least that is left: <b>${numE(answer)}</b>.`], ["Mỗi viên quét bảng một lần: <b>O(n · tổng)</b>.", "Each stone scans the table once: <b>O(n · total)</b>."], ["Cứ trừ qua trừ lại? Đó là <b>chia hai nhóm</b>, tức bài toán <b>tổng con</b>.", "Subtracting back and forth? That is <b>splitting in two</b>, a <b>subset sum</b>."], { k: n, bs, gp: 1 });
    return { answer, steps, A: sm ? A : [], S: sm ? S : [], ga, gb, hf, T, bs, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, S, ga, gb, hf, T, bs, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều tổng để vẽ)", "(too many sums to draw)"]); else { const n = A.length, mx = Math.max(...A), sz = (w) => 20 + 24 * Math.sqrt(w / mx), rad = A.map((w) => sz(w)), put = (l, cx, cy, c) => { const gap = 6, tw = l.reduce((s, i) => s + rad[i] + gap, -gap), k = Math.min(1, (cx.w || W - 10) / Math.max(1, tw)); let a = cx.x - (tw * k) / 2; l.forEach((i) => { const d = rad[i] * k; g.box("st" + i, a + d / 2, cy, d, d, { t: String(A[i]), size: Math.max(11, Math.min(16, d * 0.45)), bold: true, r: d * 0.36, c, fill: "tint", on: st.u === i }); a += d + gap * k; }); }; if (st.gp) { const cy = y + 26, hw = W / 2 - 16; g.box("ga", W / 4 - 2, cy, hw, 54, { r: 10, c: "g0", fill: "pane", dash: true, layer: 0 }); g.box("gb", (W * 3) / 4 + 2, cy, hw, 54, { r: 10, c: "g1", fill: "pane", dash: true, layer: 0 }); put(ga, { x: W / 4 - 2, w: hw - 10 }, cy, "g0"); put(gb, { x: (W * 3) / 4 + 2, w: hw - 10 }, cy, "g1"); g.text("ta", W / 4 - 2, cy + 40, [`nhóm 1: ${bs}`, `group 1: ${bs}`], { size: 14, bold: true, c: "g0" }); g.text("tb", (W * 3) / 4 + 2, cy + 40, [`nhóm 2: ${T - bs}`, `group 2: ${T - bs}`], { size: 14, bold: true, c: "g1" }); y = cy + 54; } else { put(A.map((_, i) => i), { x: W / 2 }, y + 26, "g3"); y += 58; } if (st.k != null) { note("sl", [`tổng đạt được (tới ${hf})`, `reachable sums (up to ${hf})`], { size: 13, bold: true, c: "soft" }); const cr = S[st.k], pv = S[Math.max(0, st.k - 1)]; cells("cs", cr.map((_, i) => i), (v, i) => (st.bs === i ? "g2#" : cr[i] < 0 ? "line" : st.u != null && pv[i] < 0 ? "g2!" : "g2"), { idx: false, max: 40, h: 34, size: 15 }); } }
    if (st.done) ans([`còn ${out}`, `${outE} left`]);
    g.text("floor", 0, y, "");
  },
};
