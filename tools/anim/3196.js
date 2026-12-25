const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3196, Maximize Total Cost of Alternating Subarrays. Forget the cuts and look at the signs. A plus is always allowed, a minus only right after a plus, so two running totals are enough: the best one ending in plus and the best ending in minus. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, -4, 1, -2, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -2, 3, 4]] },
    ex1: { name: ["Ba số âm liền nhau", "Three negatives in a row"], input: [[-1, -2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(-6, 6))];
  },
  code: [
    ["cộng = số đầu tiên,     trừ = không thể", "plus = first number,     minus = impossible"],
    ["với mỗi số x tiếp theo:", "for each next number x:"],
    ["    cộng mới = max(cộng,   trừ) + x          (luôn được: mở đoạn mới hoặc nối sau dấu −)", "    new plus = max(plus,   minus) + x          (always fine: new part, or after a −)"],
    ["    trừ mới = cộng − x                              (chỉ nối ngay sau dấu +)", "    new minus = plus − x                              (only right after a +)"],
    ["trả về max(cộng,   trừ)", "return max(plus,   minus)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => Math.abs(v) < 100), Pl = [A[0]], Mi = [null], fr = [-1]; for (let i = 1; i < n; i++) { const p = Pl[i - 1], q = Mi[i - 1], w = q != null && q > p ? 1 : 0; fr.push(w); Pl.push((w ? q : p) + A[i]); Mi.push(p - A[i]); } let s = Mi[n - 1] != null && Mi[n - 1] > Pl[n - 1] ? 1 : 0; const answer = (s ? Mi : Pl)[n - 1] + 0, G = Array(n); for (let i = n - 1; i >= 0; i--) { G[i] = s; s = s ? 0 : fr[i]; } const f = (v) => (v < 0 ? "−" + -v : "" + v), pr = (v) => (v < 0 ? `(${f(v)})` : f(v));
    push(0, ["Cắt mảng thành các đoạn đan dấu", "Cut into parts with alternating signs"], ["Trong mỗi đoạn, dấu là <b>+ − + − …</b> và bắt đầu bằng +. Tổng của mọi đoạn phải lớn nhất.", "Inside each part the signs go <b>+ − + − …</b>, starting with +. Make the total of all parts largest."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest total is ${numE(answer)}`], ["Dấu trừ trước số âm làm nó thành số dương.", "A minus in front of a negative number makes it positive."], { G: sm ? G : null });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Có <b>2ⁿ⁻¹</b> cách.", "There are <b>2ⁿ⁻¹</b> ways."], {});
    push(2, ["Đừng nghĩ chỗ cắt, hãy nghĩ về dấu", "Do not think of cuts, think of signs"], ["Dấu + <b>lúc nào cũng được</b>. Dấu − chỉ được <b>ngay sau dấu +</b>. Nên cấm hai dấu − liền nhau.", "A + is <b>always allowed</b>. A − only <b>right after a +</b>. So no two − in a row."], { i: 0, lines: [0] });
    if (sm) for (let i = 1; i < n; i++) push(2, [`Số ${f(A[i])}: cộng được ${f(Pl[i])}, trừ được ${f(Mi[i])}`, `Number ${f(A[i])}: plus gives ${f(Pl[i])}, minus ${f(Mi[i])}`], [`Dấu +: ${f(fr[i] ? Mi[i - 1] : Pl[i - 1])} + ${pr(A[i])} = <b>${f(Pl[i])}</b>. Dấu −: ${f(Pl[i - 1])} − ${pr(A[i])} = <b>${f(Mi[i])}</b>.`, `With +: ${f(fr[i] ? Mi[i - 1] : Pl[i - 1])} + ${pr(A[i])} = <b>${f(Pl[i])}</b>. With −: ${f(Pl[i - 1])} − ${pr(A[i])} = <b>${f(Mi[i])}</b>.`], { i, w: fr[i], lines: [1, 2, 3] }); else push(2, ["Cập nhật hai tổng", "Update two totals"], ["Mỗi số chỉ cần hai tổng ngay trước nó.", "Each number needs just the two totals before it."], { lines: [1, 2, 3] });
    end([`Tổng lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Một lượt, chỉ nhớ hai số: <b>O(n)</b>.", "One pass, two numbers kept: <b>O(n)</b>."], ["Luật chỉ nói về <b>hai phần tử kề nhau</b>? Chia trạng thái theo lựa chọn vừa rồi.", "The rule is only about <b>neighbors</b>? Split the state by the last choice."], { i: n - 1, G: sm ? G : null, lines: [4] });
    return { answer, steps, A, n, sm, Pl: sm ? Pl.map((v) => f(v)) : [], Mi: sm ? Mi.map((v) => (v == null ? "✗" : f(v))) : [], AS: sm ? A.map(f) : [], out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, sm, Pl, Mi, AS, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const c0 = Math.min(44, (W - 60) / n), X = (i) => W / 2 + 26 + (i - (n - 1) / 2) * c0, b = c0 - 4, rw = (k, lb, list, h, lk) => { if (lb) g.text(k + "l", X(0) - c0 / 2 - 24, y + h / 2, lb, { size: 12.5, c: "soft" }); list.forEach((v, i) => { if (v != null) g.box(k + i, X(i), y + h / 2, b, h, { t: v, size: 16, bold: true, r: 6, ...look(lk(i)) }); }); y += h; }; const G = st.G, sg = (i) => (G ? (G[i] ? "g1" : "g0") : ""); if (G) { rw("g", ["dấu", "sign"], G.map((s) => (s ? "−" : "+")), 26, (i) => sg(i) + "!"); y += 6; } rw("a", ["số", "number"], AS, 34, (i) => (G ? sg(i) : st.i === i ? "g3!" : "")); if (G) for (let i = 1; i < n; i++) if (!G[i]) g.line("k" + i, (X(i) + X(i - 1)) / 2, y - 72, (X(i) + X(i - 1)) / 2, y + 4, { c: "red", w: 2.4, dash: true, layer: 2 }); y += 26; if (st.i != null) { const y1 = y + 15, y2 = y1 + 58, go = (k, a, b1, c, d, col) => g.line(k, a, b1, c, d, { c: col, w: 2.6, arrow: true, layer: 2 }); rw("p", ["dấu +", "with +"], Pl.map((v, i) => (i <= st.i ? v : "")), 30, (i) => (i > st.i ? "-" : G ? (G[i] ? "g0-" : "g0!") : i === st.i ? "g0!" : "g0")); y += 28; rw("m", ["dấu −", "with −"], Mi.map((v, i) => (i <= st.i ? v : "")), 30, (i) => (i > st.i ? "-" : i === 0 ? "red" : G ? (G[i] ? "g1!" : "g1-") : i === st.i ? "g1!" : "g1")); if (!G && st.i) { const xa = X(st.i - 1), xb = X(st.i); if (st.w) go("w", xa + 8, y2 - 17, xb - 8, y1 + 17, "g0"); else go("w", xa + b / 2 - 5, y1 - 16, xb - b / 2 + 5, y1 - 16, "g0"); go("v", xa + (st.w ? 8 : 0), y1 + 17, xb - (st.w ? 8 : 0), y2 - 17, "g1"); } y += 6; } }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
