const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 754, Reach a Number. Go right all the time and look at the overshoot. Turning step j round takes away exactly 2j, so an even overshoot can always be removed and an odd one never. Stop at the first sum that passes the target with an even overshoot. Viewers play, pause, step or scrub, switch language, change speed and try random targets between −60 and 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Đích ở bên trái", "A target on the left"], input: [-9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const v = r(1, 60); return [r(0, 1) ? v : -v];
  },
  code: [
    ["t = |đích|,     k = 0,     tổng = 0", "t = |target|,     k = 0,     sum = 0"],
    ["lặp khi tổng < t hoặc tổng − t là số lẻ:", "while sum < t or sum − t is odd:"],
    ["    k tăng 1,     tổng += k", "    k grows by 1,     sum += k"],
    ["trả về k", "return k"],
  ],

  record([T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const t = Math.abs(T), S = []; let k = 0, s = 0; while (s < t || (s - t) % 2) { k++; s += k; if (S.length < 40) S.push({ k, s }); } const answer = k, sm = k <= 9, ex = s - t, fl = []; let q = ex / 2; for (let j = k; j > 0 && q; j--) if (j <= q) { fl.push(j); q -= j; } const sg = T < 0 ? -1 : 1, F = sm ? Array.from({ length: k }, (_, i) => (fl.includes(i + 1) ? -1 : 1) * (i + 1)) : [], ex1 = F.map((v, i) => { const w = v * sg; return i ? (w < 0 ? "− " : "+ ") + Math.abs(w) : (w < 0 ? "−" : "") + Math.abs(w); }).join(" "), sh = S.length > 9 ? [] : S, all = (m) => Array.from({ length: m }, (_, i) => i + 1), m = S.findIndex((x) => x.s >= t), mk = S[m] || S.at(-1);
    push(0, ["Bước thứ i dài đúng i ô", "Step i is exactly i long"], [`Đứng ở 0. Bước 1 dài 1, bước 2 dài 2, bước 3 dài 3… Mỗi bước tự chọn trái hay phải. Ít nhất mấy bước để dừng <b>đúng ở ${num(T)}</b>?`, `Stand at 0. Step 1 has length 1, step 2 length 2, step 3 length 3… Each may go left or right. How few steps to stop <b>exactly at ${numE(T)}</b>?`], { p: [] });
    push(0, [`Ít nhất ${num(k)} bước`, `At least ${numE(k)} step${es(k)}`], [sm ? `${ex1} = <b>${num(T)}</b>.` : "Quá nhiều bước để viết ra.", sm ? `${ex1} = <b>${numE(T)}</b>.` : "Too many steps to write out."], { p: F, tru: 1 });
    push(1, ["Thử mọi cách chọn hướng?", "Try every choice of directions?"], [`Sau k bước có 2<sup>k</sup> cách. Với ${num(k)} bước là ${k <= 20 ? `<b>${num(2 ** k)}</b> cách` : "con số khổng lồ"}, mà đích có thể xa tới một tỷ.`, `After k steps there are 2<sup>k</sup> ways. For ${numE(k)} step${es(k)} that is ${k <= 20 ? `<b>${numE(2 ** k)}</b>` : "a gigantic number"}, and the target may be a billion away.`], { p: [] });
    push(2, ["Cứ đi sang phải rồi xem dư bao nhiêu", "Go right and see how far we overshoot"], [`${T < 0 ? `Đích bên trái cũng như bên phải, chỉ cần soi gương: tính với <b>${num(t)}</b>. ` : ""}Đi hết sang phải thì tới 1 + 2 + … + k. Đổi hướng bước j làm vị trí giảm <b>đúng 2j</b>, luôn là số <b>chẵn</b>.`, `${T < 0 ? `A target on the left is just a mirror image: work with <b>${numE(t)}</b>. ` : ""}Going right all the time leads to 1 + 2 + … + k. Turning step j round lowers this by <b>exactly 2j</b>, always an <b>even</b> amount.`], { p: [], lines: [0] });
    sh.forEach((x) => { const e = x.s - t; push(2, x.s < t ? [`${x.k} bước tới ${x.s}: chưa đủ`, `${x.k} step${es(x.k)} reach ${x.s}: too short`] : e % 2 ? [`${x.k} bước tới ${x.s}: dư ${e}, lẻ`, `${x.k} step${es(x.k)} reach ${x.s}: ${e} over, odd`] : [`${x.k} bước tới ${x.s}: dư ${e}, ${e ? "chẵn" : "vừa khít"}`, `${x.k} step${es(x.k)} reach ${x.s}: ${e ? `${e} over, even` : "exact"}`], x.s < t ? [`Còn thiếu ${t - x.s}. Đi thêm.`, `${t - x.s} short. Go on.`] : e % 2 ? ["Bớt được toàn số chẵn, nên phần dư lẻ <b>không bao giờ</b> hết. Đi thêm.", "Only even amounts can be removed, so an odd excess <b>never</b> goes away. Go on."] : [e ? "Bớt được! Dừng ở đây." : "Không cần đổi hướng bước nào.", e ? "That can be removed! Stop here." : "No step has to turn round."], { p: all(x.k), s: x.s, e, lines: [1, 2] }); });
    if (!sh.length) push(2, [`Dừng ở ${num(k)} bước`, `Stop at ${numE(k)} steps`], [`Tổng ${num(s)}, dư ${num(ex)}, số chẵn.`, `Sum ${numE(s)}, ${numE(ex)} over, an even number.`], { p: [], lines: [1, 2] });
    if (ex && sm) push(2, [`Đổi hướng ${fl.length > 1 ? "các bước" : "bước"} ${fl.slice().sort((a, b) => a - b).join(", ")}`, `Turn step${es(fl.length)} ${fl.slice().sort((a, b) => a - b).join(", ")} round`], [`Dư ${ex}, một nửa là ${ex / 2}: tổng các bước phải đổi hướng. Từ 1 tới ${k} luôn chọn ra được. Tới đúng <b>${t}</b>.`, `${ex} over, half of it is ${ex / 2}: the total length to turn round. Steps 1 to ${k} can always make it. We land on <b>${t}</b>.`], { p: F, lines: [3] });
    end([`Ít nhất <b>${num(k)}</b> bước.`, `At least <b>${numE(k)}</b> step${es(k)}.`], ["Tổng tăng theo bình phương của k: chỉ cỡ <b>O(√t)</b> vòng lặp.", "The sum grows like the square of k: only about <b>O(√t)</b> rounds."], ["Đổi dấu một số hạng luôn làm tổng đổi một lượng <b>chẵn</b>. Tính chẵn lẻ quyết định thay cho việc thử.", "Flipping a sign always changes a sum by an <b>even</b> amount. Parity decides instead of trying."], { p: F, tru: 1 });
    return { answer, steps, T, t, sm, tot: s, k, answer };
  },

  draw(st, g, { T, t, sm, tot, k, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều bước để vẽ)", "(too many steps to draw)"]); else { const sgn = T < 0 && st.tru ? -1 : 1, lo = -Math.min(k, 6), hi = tot, w0 = 18, span = W - 36, X = (v) => { const q = sgn > 0 ? (v - lo) / (hi - lo) : (v + hi) / (hi - lo); return w0 + q * span; }, cy = y + 118, tg = st.tru ? T : t; g.line("ax", 8, cy, W - 8, cy, { c: "line", w: 3 }); let c = 0; const G = ["g0", "g1", "g2", "g3", "g4"]; st.p.forEach((v, i) => { const d = c + v * sgn, m = Math.abs(v), back = v < 0, right = d > c, H = 14 + (m / k) * 60; const a = X(c), b = X(d); g.line("j" + i, a, cy, b, cy, { c: back ? "red" : G[i % 5], w: 3, arrow: true, bend: (back === right ? -1 : 1) * H, layer: 1 }); g.text("n" + i, (a + b) / 2, cy + (back ? H + 12 : -H - 12), String(m), { size: 13, bold: true, c: back ? "red" : G[i % 5] }); c = d; }); g.box("z", X(0), cy, 10, 10, { r: 5, c: "ink", fill: "solid", layer: 2 }); g.text("z0", X(0), cy + 17, "0", { size: 12.5, c: "soft" }); g.box("tg", X(tg), cy, 14, 14, { r: 7, c: "g2", fill: "solid", layer: 2 }); const bk = st.p.some((v) => v < 0) ? sgn : 0; g.text("t0", X(tg) - bk * 11, cy + 19, "★ " + String(tg).replace("-", "−"), { size: 13, bold: true, c: "g2", ...(bk ? { a: bk > 0 ? "end" : "start" } : {}) }); if (st.s && st.s !== t) { g.box("en", X(st.s), cy, 11, 11, { r: 5.5, c: "g1", fill: "solid", layer: 2 }); if (Math.abs(X(st.s) - X(t)) > 34 && X(st.s) - X(0) > 18) g.text("e0", X(st.s), cy + 18, String(st.s), { size: 13, bold: true, c: "g1" }); } y = cy + 92; note("ex", st.e != null ? (st.e < 0 ? [`thiếu ${-st.e}`, `${-st.e} short`] : [`dư ${st.e}`, `${st.e} over`]) : [" ", " "], { size: 14.5, bold: true, c: st.e != null && st.e >= 0 && st.e % 2 === 0 ? "g2" : "red" }); }
    if (st.done) ans([`${k} bước`, `${k} step${k === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
