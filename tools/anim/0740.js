const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 740, Delete and Earn. Taking one copy of v lets you take all copies, so put equal numbers in one pile. Neighbouring piles exclude each other. Walk along the values and keep two totals, with the last pile taken and without. Viewers play, pause, step or scrub, switch language, change speed and try random one to twelve numbers from 1 to 8.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 6, 2, 3, 4, 7, 3, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 2, 3, 3, 3, 4]] },
    ex1: { name: ["Không ai cản ai", "Nobody in the way"], input: [[1, 3, 5, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => r(1, 8))];
  },
  code: [
    ["điểm[v] = v × số lần v xuất hiện", "points[v] = v × number of copies of v"],
    ["lấy = 0,     bỏ = 0", "take = 0,     skip = 0"],
    ["với mỗi giá trị v từ nhỏ tới lớn:", "for each value v from small to large:"],
    ["    lấy mới = bỏ + điểm[v]", "    new take = skip + points[v]"],
    ["    bỏ mới = max(lấy, bỏ)", "    new skip = max(take, skip)"],
    ["trả về max(lấy, bỏ)", "return max(take, skip)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Math.max(...A), P = Array(m + 1).fill(0), C = Array(m + 1).fill(0), S = [], T = [0], K = [0]; A.forEach((v) => { P[v] += v; C[v]++; }); for (let v = 1; v <= m; v++) { T[v] = K[v - 1] + P[v]; K[v] = Math.max(T[v - 1], K[v - 1]); } const answer = Math.max(T[m], K[m]), pk = []; let v = m, tk = T[m] >= K[m]; while (v > 0) { if (tk) { if (P[v]) pk.push(v); tk = false; v--; } else { tk = T[v - 1] >= K[v - 1]; v--; } } const sm = m <= 10 && A.length <= 24, gd = []; if (m <= 1000) Array.from({ length: m }, (_, i) => i + 1).filter((x) => P[x]).sort((a, b) => P[b] - P[a] || b - a).forEach((x) => { if (!gd.includes(x - 1) && !gd.includes(x + 1)) gd.push(x); }); const gs = gd.reduce((a, x) => a + P[x], 0), so = (a) => a.slice().sort((x, y) => x - y).join(", ");
    push(0, ["Lấy số để ghi điểm", "Take numbers for points"], ["Lấy số v thì được v điểm, nhưng <b>mọi số v − 1 và v + 1 bị xóa</b>. Lấy bao nhiêu lượt cũng được. Nhiều nhất được mấy điểm?", "Taking v earns v points, but <b>all numbers v − 1 and v + 1 are deleted</b>. Take as often as you can. What is the best total?"], { i: 0 });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)}`], [sm ? `Lấy hết các số ${so(pk)}.` : "Chọn đúng nhóm số để lấy.", sm ? `Take all the ${so(pk)}s.`.replace(/, /g, "s, ") : "Choose the right groups."], { i: 0, pk });
    push(1, ["Cứ lấy chồng nhiều điểm nhất trước?", "Always take the richest pile first?"], gs !== answer && gs ? [`Được <b>${num(gs)}</b> (các số ${so(gd)}), kém ${num(answer - gs)}. Một chồng to có thể <b>xóa mất hai chồng</b> cộng lại còn to hơn.`, `That earns <b>${numE(gs)}</b> (${so(gd)}), ${numE(answer - gs)} less. One big pile may <b>wipe out two piles</b> that are worth more together.`] : ["Ở đây trùng nhau, nhưng một chồng to có thể <b>xóa mất hai chồng</b> cộng lại còn to hơn.", "It agrees here, but one big pile may <b>wipe out two piles</b> that are worth more together."], { i: 0, pk: gs !== answer ? gd : null, bad: 1 });
    push(2, ["Gom các số bằng nhau thành chồng", "Pile up equal numbers"], ["Đã lấy một số v thì lấy luôn <b>mọi số v</b>: chẳng mất gì thêm. Vậy chỉ còn chọn chồng nào, với luật: <b>không lấy hai chồng kề nhau</b>.", "After taking one v, take <b>every v</b>: it costs nothing more. So we just choose piles, with one rule: <b>no two neighbouring piles</b>."], { i: 0, dp: 1, lines: [0, 1] });
    if (sm) for (let x = 1; x <= m; x++) push(2, [`Giá trị ${x}: ${P[x]} điểm`, `Value ${x}: ${P[x]} point${es(P[x])}`], [`Lấy: ${K[x - 1]} + ${P[x]} = <b>${T[x]}</b>. Bỏ: lớn hơn trong ${T[x - 1]} và ${K[x - 1]}, là <b>${K[x]}</b>.`, `Take: ${K[x - 1]} + ${P[x]} = <b>${T[x]}</b>. Skip: the larger of ${T[x - 1]} and ${K[x - 1]}, <b>${K[x]}</b>.`], { i: x, dp: 1, lines: [2, 3, 4] }); else push(2, ["Đi qua mọi giá trị", "Walk over all values"], [`Từ 1 tới ${num(m)}.`, `From 1 to ${numE(m)}.`], { i: 0, lines: [2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Đếm một lượt, rồi đi qua các giá trị: <b>O(n + số lớn nhất)</b>.", "Count once, then walk over the values: <b>O(n + largest number)</b>."], ["Đổi dữ liệu sang dạng <b>gom theo giá trị</b> thì lộ ra bài quen: không lấy hai ô kề nhau.", "Regroup the data <b>by value</b> and a familiar problem appears: no two neighbours."], { i: m, dp: 1, pk });
    return { answer, steps, C: sm ? C : [], P: sm ? P : [], T: sm ? T : [], K: sm ? K : [], m, sm, as: num(answer), answer };
  },

  draw(st, g, { C, P, T, K, m, sm, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const u = Math.min(46, (W - 62) / m), x0 = (W - 48 - m * u) / 2 + 48, X = (v) => x0 + (v - 0.5) * u, mc = Math.max(...C), h = Math.min(26, 112 / mc), yb = y + mc * h + 22, pk = st.pk || [], done = st.dp ? st.i : 0; for (let v = 1; v <= m; v++) { const on = pk.includes(v), out = pk.length && !on && (pk.includes(v - 1) || pk.includes(v + 1)), cur = st.i === v && !st.done, c = on ? (st.bad ? "red" : "g2") : cur ? "g1" : "g0"; for (let q = 0; q < C[v]; q++) g.box("b" + v + "_" + q, X(v), yb - (q + 0.5) * h, u - 7, h - 3, { t: String(v), size: Math.min(14.5, h * 0.62), bold: true, r: 4, c, fill: "tint", on: on || cur, dim: out }); if (C[v]) g.text("p" + v, X(v), yb - C[v] * h - 11, String(P[v]), { size: 13, bold: true, c }); g.text("v" + v, X(v), yb + 13, String(v), { size: 13, c: "soft" }); } g.text("lv", x0 - 6, yb + 13, g.t(["giá trị", "value"]), { size: 12, c: "soft", a: "end" }); y = yb + 28; if (st.dp) { const r1 = y + 14, r2 = y + 46; g.text("l1", x0 - 6, r1, g.t(["lấy", "take"]), { size: 12.5, c: "soft", a: "end" }); g.text("l2", x0 - 6, r2, g.t(["bỏ", "skip"]), { size: 12.5, c: "soft", a: "end" }); for (let v = 1; v <= m; v++) { const s = v <= st.i, cur = v === st.i && !st.done, pr = v === st.i - 1 && !st.done, w = st.done && v === m; g.box("t" + v, X(v), r1, u - 6, 28, { t: s ? String(T[v]) : "", size: 14, bold: true, r: 5, c: cur ? "g1" : w && T[v] >= K[v] ? "g2" : pr ? "g0" : "line", fill: cur || pr || (w && T[v] >= K[v]) ? "tint" : "pane", on: cur }); g.box("k" + v, X(v), r2, u - 6, 28, { t: s ? String(K[v]) : "", size: 14, bold: true, r: 5, c: cur ? "g1" : w && K[v] > T[v] ? "g2" : pr ? "g0" : "line", fill: cur || pr || (w && K[v] > T[v]) ? "tint" : "pane", on: cur }); } y = r2 + 22; } }
    if (st.done) ans([`${as} điểm`, `${as.replace(/\./g, ",")} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
