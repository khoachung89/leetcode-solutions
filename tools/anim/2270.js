const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2270, Number of Ways to Split Array. The two parts always add up to the whole array. So know the total once, keep a running sum of the left part, and the right part is just the difference. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays, some with negative numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, -3, 4, 1, -2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 4, -8, 7]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-5, -4, -3, -2, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(-6, 9))];
  },
  code: [
    ["tổng = tổng cả mảng,     trái = 0,     cách = 0", "total = sum of the array,     left = 0,     ways = 0"],
    ["với i từ 0 tới n − 2:          (phần phải còn ít nhất một số)", "for i from 0 to n − 2:          (the right part keeps at least one number)"],
    ["    trái += nums[i]", "    left += nums[i]"],
    ["    trái ≥ tổng − trái:     cách += 1", "    left ≥ total − left:     ways += 1"],
    ["trả về cách", "return ways"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, tot = A.reduce((a, b) => a + b, 0), T = [], ok = [], sm = n <= 10 && A.every((v) => Math.abs(v) < 1000), s = (v) => (v < 0 ? "−" + num(-v) : num(v)), sE = (v) => (v < 0 ? "−" + numE(-v) : numE(v)); let lf = 0, w = 0; for (let i = 0; i < n - 1; i++) { lf += A[i]; const q = lf >= tot - lf; if (q) w++; ok.push(q); if (sm) T.push({ i, l: lf, r: tot - lf, q, w }); } const answer = w, fl = ok.some((q, i) => q && ok.slice(i + 1).includes(false));
    push(0, ["Cắt mảng làm hai phần", "Cut the array in two"], ["Hai phần đều phải có số. Có mấy chỗ cắt để <b>tổng trái không nhỏ hơn tổng phải</b>?", "Both parts must be non-empty. At how many places is <b>the left sum at least the right sum</b>?"], { k: 0 });
    push(0, [`Có ${num(answer)} chỗ cắt`, `${numE(answer)} place${es(answer)} to cut`], [`Trong ${num(n - 1)} chỗ có thể cắt.`, `Out of ${numE(n - 1)} possible place${es(n - 1)}.`], { k: n - 1 });
    push(1, ["Tìm chỗ đầu tiên rồi lấy hết phía sau?", "Find the first place and take all after it?"], fl ? ["Sai: có <b>số âm</b> nên tổng trái có thể tụt xuống lại. Phải xét từng chỗ cắt.", "Wrong: with <b>negative numbers</b> the left sum may drop again. Every place must be checked."] : ["Lần này thì đúng, nhưng <b>số âm</b> có thể làm tổng trái tụt xuống lại.", "It works here, but <b>negative numbers</b> may make the left sum drop again."], { k: fl ? n - 1 : 0 });
    push(2, ["Tổng phải = tổng cả mảng − tổng trái", "Right sum = total − left sum"], [`Cộng cả mảng <b>một lần</b>: ${s(tot)}. Rồi vừa đi vừa cộng dồn phần trái.`, `Add up the whole array <b>once</b>: ${sE(tot)}. Then keep a running sum of the left part.`], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cắt sau ${s(A[t.i])}: ${s(t.l)} và ${s(t.r)}`, `Cut after ${sE(A[t.i])}: ${sE(t.l)} and ${sE(t.r)}`], t.q ? [`${s(t.l)} ≥ ${s(t.r)}: <b>được</b>. Đã có ${t.w} cách.`, `${sE(t.l)} ≥ ${sE(t.r)}: <b>good</b>. That makes ${t.w}.`] : [`${s(t.l)} &lt; ${s(t.r)}: <b>không được</b>.`, `${sE(t.l)} &lt; ${sE(t.r)}: <b>no good</b>.`], { k: t.i + 1, i: t.i, S: [String(t.l).replace("-", "−"), String(t.r).replace("-", "−")], q: t.q, lines: t.q ? [1, 2, 3] : [1, 2] })); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Mỗi chỗ cắt chỉ tốn một phép cộng và một phép so.", "Each place costs one addition and one comparison."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> chỗ cắt.`, `<b>${numE(answer)}</b> place${es(answer)} to cut.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["Hai phần luôn ghép thành tổng? <b>Tính một phần, suy ra phần kia</b>.", "Two parts that make a whole? <b>Compute one, deduce the other</b>."], { k: n - 1, lines: [4] });
    return { answer, steps, A: sm ? A : [], ok, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, ok, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const n = A.length, cw = Math.min(46, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, yc = y + 24, ln = Math.max(...A.map((v) => String(v).length)); A.forEach((v, i) => { const l = st.i != null, c = !l ? "g0" : i <= st.i ? "g1" : "g3"; g.box("a" + i, X(i), yc, cw - 9, 34, { t: String(v).replace("-", "−"), size: Math.min(17, ((cw - 11) * 1.7) / Math.max(2, ln)), bold: true, r: 6, c, fill: "tint" }); }); for (let i = 0; i < n - 1; i++) { const cx = (X(i) + X(i + 1)) / 2, on = i < st.k, cur = st.i === i; g.line("c" + i, cx, yc - (cur ? 24 : 15), cx, yc + (cur ? 27 : 20), { c: cur ? (st.q ? "g2" : "red") : "line", w: cur ? 3.6 : 1.4, dash: !cur }); g.text("m" + i, cx, yc + 38, on ? (ok[i] ? "✓" : "✗") : "·", { size: 16, bold: true, c: on ? (ok[i] ? "g2" : "red") : "soft" }); } y = yc + 56; if (st.S) chips("s", [[`trái: ${st.S[0]}`, `left: ${st.S[0]}`], st.q ? "≥" : "<", [`phải: ${st.S[1]}`, `right: ${st.S[1]}`]], (_, i) => (i === 1 ? (st.q ? "g2" : "red") : i ? "g3" : "g1"), { size: 14, h: 28 }); }
    if (st.done) ans([`${out} cách cắt`, `${outE} way${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
