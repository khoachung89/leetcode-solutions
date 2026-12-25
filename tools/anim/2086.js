const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2086, Minimum Number of Food Buckets to Feed the Hamsters. Going left to right, every hamster behind us is fed, so a bucket on the left helps nobody new while one on the right may feed the next hamster too. Prefer the right, use the left only if forced. Viewers play, pause, step or scrub, switch language, change speed and try random short rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [".H.H..HH.H"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["H..H"] },
    ex1: { name: ["Không thể", "Impossible"], input: [".HHH."] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => (r(0, 4) < 2 ? "H" : ".")).join("")];
  },
  code: [
    ["đi từ trái sang phải,     với mỗi con hamster:", "go left to right,     for each hamster:"],
    ["    có xô ngay bên trái:   đã được ăn,   bỏ qua", "    a bucket right on its left:   already fed,   skip"],
    ["    ô bên phải trống:   đặt xô bên phải", "    the right square is empty:   put a bucket there"],
    ["    không thì ô bên trái trống:   đặt xô bên trái", "    else the left square is empty:   put a bucket there"],
    ["    không thì trả về −1", "    else return −1"],
    ["trả về số xô", "return the number of buckets"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, go = (lf) => { const B = Array(n).fill(0), T = []; let c = 0; for (let i = 0; i < n; i++) { if (S[i] !== "H") continue; if (i && B[i - 1]) { T.push([i, "fed", i - 1, c]); continue; } if (lf && B[i + 1]) continue; const R = i + 1 < n && S[i + 1] === ".", Lq = i > 0 && S[i - 1] === ".", p = lf ? (Lq ? i - 1 : R ? i + 1 : -1) : R ? i + 1 : Lq ? i - 1 : -1; if (p < 0) { T.push([i, "no", -1, c]); return { c: -1, B, T, at: i }; } B[p] = 1; c++; T.push([i, p > i ? "right" : "left", p, c]); } return { c, B, T }; }, A = go(false), L = go(true), answer = A.c, sm = n <= 13, all = (B) => B.map((v, i) => (v ? i : -1)).filter((i) => i >= 0), h = [...S].filter((c) => c === "H").length;
    push(0, ["Đặt ít xô thức ăn nhất", "Use the fewest food buckets"], ["<b>H</b> là hamster. Xô đặt vào ô trống nuôi được con <b>ngay bên trái</b> và <b>ngay bên phải</b> nó.", "<b>H</b> is a hamster. A bucket in an empty square feeds the ones <b>right next to it</b> on both sides."], { B: [] });
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Ít nhất ${num(answer)} xô`, `At least ${numE(answer)}`], answer < 0 ? ["Có con bị kẹt giữa hai con khác hoặc mép.", "One is stuck between others or the edge."] : ["Đường nối cho thấy xô nào nuôi con nào.", "The links show which bucket feeds whom."], { B: answer < 0 ? [] : all(A.B), bad: A.at });
    push(1, ["Cứ đặt bên trái mỗi con?", "Always put it on the left?"], L.c > answer && answer >= 0 ? [`Tốn <b>${num(L.c)}</b> xô thay vì ${num(answer)}. Xô bên trái chỉ giúp những con phía sau lưng, mà chúng <b>đã được ăn rồi</b>.`, `That takes <b>${numE(L.c)}</b> instead of ${numE(answer)}. A left bucket only helps those behind, who <b>are fed already</b>.`] : ["Xô bên trái chỉ giúp những con phía sau lưng, mà chúng <b>đã được ăn rồi</b>. Bài khác sẽ tốn thừa.", "A left bucket only helps those behind, who <b>are fed already</b>. It wastes buckets elsewhere."], { B: answer < 0 ? [] : all(L.B), bk: L.c > answer && answer >= 0 });
    push(2, ["Ưu tiên bên phải", "Prefer the right"], ["Xô bên phải có thể nuôi luôn <b>con kế tiếp</b>, nên không bao giờ tệ hơn.", "A bucket on the right may feed <b>the next one</b> too, so it is never worse."], { B: [], c: 0, lines: [0] });
    if (sm) { const B = []; A.T.forEach(([i, k, p, c]) => { if (p >= 0 && k !== "fed") B.push(p); push(2, { fed: [`Con ở ô ${i}: đã được ăn`, `Square ${i}: already fed`], right: [`Con ở ô ${i}: đặt xô bên phải`, `Square ${i}: bucket on the right`], left: [`Con ở ô ${i}: đành đặt bên trái`, `Square ${i}: the left it is`], no: [`Con ở ô ${i}: hết cách`, `Square ${i}: no way`] }[k], { fed: ["Xô ngay bên trái do con trước đặt.", "The bucket on its left came from the one before."], right: [S[i + 2] === "H" ? `Xô này nuôi luôn con ở ô ${i + 2}.` : "Phía sau không còn ai kề, nhưng cũng không thiệt gì.", S[i + 2] === "H" ? `It also feeds the one in square ${i + 2}.` : "Nobody else is next to it, but nothing is lost."], left: [i + 1 < n ? "Bên phải là một con hamster khác." : "Bên phải là hết dãy.", i + 1 < n ? "On the right is another hamster." : "On the right the row ends."], no: ["Cả hai bên đều không còn ô trống: trả về −1.", "Neither side has an empty square: return −1."] }[k], { B: B.slice(), i, k, c, bad: k === "no" ? i : null, lines: [{ fed: 1, right: 2, left: 3, no: 4 }[k]] }); }); } else push(2, ["Đi một lượt", "One pass"], ["Mỗi con chỉ nhìn hai ô kề.", "Each hamster looks at its two neighbours."], { B: [], lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Không nuôi hết được: <b>−1</b>.", "They cannot all be fed: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> xô.`, `At least <b>${numE(answer)}</b> bucket${es(answer)}.`], ["Một lượt từ trái sang phải: <b>O(n)</b>.", "One pass from left to right: <b>O(n)</b>."], ["Đi một chiều? Chọn cách <b>giúp được nhiều nhất cho phần chưa tới</b>.", "Moving one way? Pick what <b>helps most with what is still ahead</b>."], { B: answer < 0 ? [] : all(A.B), bad: A.at, lines: [answer < 0 ? 4 : 5] });
    return { answer, steps, S: sm ? S : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const s = Math.min(46, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 58, B = st.B, fed = (i) => B.includes(i - 1) || B.includes(i + 1); [...S].forEach((ch, i) => { const H = ch === "H", b = B.includes(i), bad = st.bad === i, cur = st.i === i; g.box("a" + i, X(i), yc, s - 4, 40, { t: "", r: 6, c: cur ? (bad ? "red" : "g0") : "line", fill: "pane", on: cur || bad, layer: 0 }); if (H) g.box("h" + i, X(i), yc, Math.min(28, s - 9), Math.min(28, s - 9), { t: "H", size: 14, bold: true, r: 14, c: bad ? "red" : fed(i) ? "g2" : "g0", fill: bad ? "solid" : fed(i) ? "tint" : "pane" }); if (b) { g.box("b" + i, X(i), yc, Math.min(24, s - 10), 20, { t: "", r: 3, c: st.bk ? "red" : "g1", fill: "solid" }); [i - 1, i + 1].forEach((j, z) => { if (S[j] === "H") g.line(`l${i}_${z}`, X(Math.min(i, j)), yc - 21, X(Math.max(i, j)), yc - 21, { c: st.bk ? "red" : "g1", w: 2.6, bend: 14, layer: 2 }); }); } g.text("i" + i, X(i), yc + 31, String(i), { size: 11.5, c: cur ? "ink" : "soft", bold: cur }); }); y = yc + 48; if (st.c != null) chips("c", [[`số xô: ${st.c}`, `buckets: ${st.c}`]], () => "g1", { size: 14, h: 27 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`${out} xô`, `${outE} bucket${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
