const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3015, Count the Number of Houses at a Certain Distance I. There is just one extra street, so a shortest trip either walks straight or uses that street once in one of two directions. Take the smallest of three numbers for each pair of houses. Viewers play, pause, step or scrub, switch language, change speed and try random a row of houses and one extra street.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 2, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 2, 4] },
    ex1: { name: ["Đường phụ vô dụng", "A useless street"], input: [4, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 9); return [n, r(1, n), r(1, n)];
  },
  code: [
    ["với mỗi cặp nhà i < j:", "for each pair of houses i < j:"],
    ["    thẳng = j − i", "    straight = j − i"],
    ["    qua x rồi y = |i − x| + 1 + |j − y|", "    through x then y = |i − x| + 1 + |j − y|"],
    ["    qua y rồi x = |i − y| + 1 + |j − x|", "    through y then x = |i − y| + 1 + |j − x|"],
    ["    d = số nhỏ nhất trong ba,     đếm[d] += 2          (i → j và j → i)", "    d = smallest of the three,     count[d] += 2          (i → j and j → i)"],
    ["trả về đếm[1..n]", "return count[1..n]"],
  ],

  record([n, x, y0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n <= 10, answer = Array(n).fill(0), T = []; for (let i = 1; i <= n; i++) { const D = {}, V = {}; let c = 0; for (let j = i + 1; j <= n; j++) { const a = j - i, b = Math.abs(i - x) + 1 + Math.abs(j - y0), e = Math.abs(i - y0) + 1 + Math.abs(j - x), d = Math.min(a, b, e); answer[d - 1] += 2; D[j] = d; V[j] = d < a; if (d < a) c++; } if (sm && i < n) T.push({ i, D, V, c, R: [...answer] }); } const far = answer.reduce((m, v, i) => (v ? i + 1 : m), 0);
    push(0, [`${num(n)} nhà thẳng hàng, thêm một đường phụ`, `${numE(n)} houses in a row, one extra street`], [`Đường phụ nối nhà <b>${x}</b> và nhà <b>${y0}</b>. Với mỗi d, có bao nhiêu cặp nhà cách nhau đúng d?`, `It joins houses <b>${x}</b> and <b>${y0}</b>. For each d, how many pairs of houses are exactly d apart?`], {});
    push(0, [`Xa nhất là ${num(far)}`, `The farthest is ${numE(far)}`], ["Mỗi cặp tính <b>hai lần</b>, cho hai chiều đi.", "Each pair counts <b>twice</b>, once per direction."], { R: sm ? answer : null });
    push(1, ["Cứ lấy j − i?", "Just take j − i?"], x === y0 || Math.abs(x - y0) === 1 ? ["Lần này đường phụ không giúp gì, nhưng thường thì nó <b>rút ngắn</b>.", "Here the extra street does not help, but usually it <b>shortens</b> trips."] : [`Sai: từ ${x} đến ${y0} chỉ tốn <b>1</b>, không phải ${num(Math.abs(x - y0))}.`, `Wrong: from ${x} to ${y0} costs just <b>1</b>, not ${numE(Math.abs(x - y0))}.`], { hl: true });
    push(2, ["Chỉ có ba cách đi đáng xét", "Only three ways are worth trying"], ["Đi <b>thẳng</b>, qua đường phụ theo chiều này, hoặc <b>chiều kia</b>. Dùng nó hai lần chỉ tốn thêm.", "Walk <b>straight</b>, or use the street one way or <b>the other</b>. Using it twice only costs more."], { hl: true, R: sm ? Array(n).fill(0) : null, lines: [0, 1, 2, 3] });
    T.forEach((t) => push(2, [`Từ nhà ${t.i} tới các nhà bên phải`, `From house ${t.i} to those on its right`], t.c ? [`<b>${t.c}</b> nhà gần hơn nhờ đường phụ (màu cam).`, `<b>${t.c}</b> house${es(t.c)} ${t.c === 1 ? "is" : "are"} nearer through the extra street (orange).`] : ["Đi thẳng là ngắn nhất tới mọi nhà.", "Walking straight is shortest to all of them."], { ...t, hl: t.c > 0, lines: [0, 1, 2, 3, 4] })); if (!sm) push(2, ["Xét mọi cặp nhà", "Check every pair"], ["Mỗi cặp chỉ lấy min của ba số.", "Each pair is a minimum of three numbers."], { lines: [0, 1, 2, 3, 4] });
    end(sm ? [`Đáp án: <b>${answer.join(", ")}</b>.`, `The answer: <b>${answer.join(", ")}</b>.`] : [`Có <b>${num(n * (n - 1))}</b> cặp có thứ tự.`, `There are <b>${numE(n * (n - 1))}</b> ordered pairs.`], ["Mỗi cặp O(1): <b>O(n²)</b>.", "O(1) per pair: <b>O(n²)</b>."], ["Chỉ có <b>một cạnh lạ</b> thì khỏi BFS: hoặc dùng nó, hoặc không.", "With <b>one odd edge</b> skip BFS: either use it or do not."], { R: sm ? answer : null, hl: true, lines: [5] });
    return { answer, steps, n, x, y0, sm, answer, far };
  },

  draw(st, g, { n, x, y0, sm, answer, far }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều nhà để vẽ)", "(too many houses to draw)"]); else { const c = Math.min(60, (W - 34) / (n - 1)), X = (i) => W / 2 + (i - (n + 1) / 2) * c, d = Math.abs(x - y0), yy = y + 26 + Math.min(80, d * 9) + 6, a = Math.min(x, y0), b = Math.max(x, y0); for (let i = 1; i < n; i++) g.line("rd" + i, X(i), yy, X(i + 1), yy, { c: "soft", w: 2.4 }); if (d) g.line("ex", X(a), yy - 15, X(b), yy - 15, { c: "g1", w: st.hl ? 3.4 : 2.2, bend: Math.min(120, d * 14 + 12) }); for (let i = 1; i <= n; i++) g.box("h" + i, X(i), yy, 26, 26, { t: i, size: 15, bold: true, r: 6, layer: 2, ...look(st.i === i ? "g0#" : st.i && i < st.i ? "" : st.i ? (st.V[i] ? "g1!" : "g2!") : i === x || i === y0 ? "g1!" : "") }); y = yy + 18; if (st.i) { for (let j = st.i + 1; j <= n; j++) g.text("d" + j, X(j), y + 8, st.D[j], { size: 15, bold: true, c: st.V[j] ? "g1" : "g2" }); y += 20; note("dn", [`số bên dưới: khoảng cách từ nhà ${st.i}`, `numbers below: distance from house ${st.i}`], { size: 12.5 }); } if (st.R) { note("rn", ["số cặp ở mỗi khoảng cách d:", "pairs at each distance d:"], { size: 13 }); cells("r", st.R, (v, i) => (st.i && Object.values(st.D).includes(i + 1) ? "g4!" : v ? "g4" : ""), { base: 1, max: 44, h: 30, size: 16 }); } }
    if (st.done) ans(sm ? `[${answer.join(", ")}]` : [`xa nhất ${far}`, `farthest ${far}`]);
    g.text("floor", 0, y, "");
  },
};
