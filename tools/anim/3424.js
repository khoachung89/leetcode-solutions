const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3424, Minimum Cost to Make Arrays Identical. Cutting into single elements allows any order, so one rearrangement is all you ever need. That leaves two plans, fix in place or pay k and pair the sorted values. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-7, 9, 5, 2], [7, 4, -5, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1], [2, 1], 0] },
    ex1: { name: ["Xếp lại quá đắt", "Rearranging costs too much"], input: [[1, 2, 3], [3, 2, 1], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 6); return [arr(n, () => r(-9, 9)), arr(n, () => r(-9, 9)), r(0, 12)];
  },
  code: [
    ["kế hoạch 1:   tổng |arr[i] − brr[i]| theo vị trí sẵn có", "plan 1:   sum of |arr[i] − brr[i]| at the given positions"],
    ["kế hoạch 2:   sắp xếp cả hai mảng", "plan 2:   sort both arrays"],
    ["                    k + tổng |arr[i] − brr[i]| sau khi sắp xếp", "              k + sum of |arr[i] − brr[i]| after sorting"],
    ["trả về kế hoạch rẻ hơn", "return the cheaper plan"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 7 && Math.max(...A.map(Math.abs), ...B.map(Math.abs)) < 1000, id = A.map((_, i) => i), oa = [...id].sort((x, y) => A[x] - A[y] || x - y), ob = [...id].sort((x, y) => B[x] - B[y] || x - y), d1 = id.map((i) => Math.abs(A[i] - B[i])), d2 = id.map((i) => Math.abs(A[oa[i]] - B[ob[i]])), s1 = d1.reduce((p, v) => p + v, 0), s2 = d2.reduce((p, v) => p + v, 0), answer = Math.min(s1, k + s2), two = k + s2 < s1, N = (o, f) => o.slice(0, 7).map(f).join(" + ") + (n > 7 ? " + …" : "");
    push(0, ["Biến arr thành brr", "Turn arr into brr"], [`Hai loại thao tác: cắt thành các đoạn rồi <b>xếp lại, tốn ${num(k)}</b>; và <b>cộng hoặc trừ x, tốn x</b>.`, `Two kinds of moves: cut into pieces and <b>rearrange, cost ${numE(k)}</b>; or <b>add or subtract x, cost x</b>.`], { ln: true });
    push(0, [`Rẻ nhất: ${num(answer)}`, `Cheapest: ${numE(answer)}`], two ? ["Ở đây <b>nên xếp lại</b> một lần.", "Here <b>one rearrangement pays off</b>."] : ["Ở đây <b>không cần xếp lại</b>.", "Here <b>no rearranging is needed</b>."], two ? { so: true, ln: true, d: 2 } : { ln: true, d: 1 });
    push(1, ["Thử mọi cách cắt và xếp?", "Try every way to cut and rearrange?"], ["Có tới <b>n! thứ tự</b>, không thể thử hết.", "There are <b>n! orders</b>; far too many."], { ln: true });
    push(1, ["Xếp lại nhiều lần có lợi không?", "Does rearranging twice help?"], ["Không. Cắt rời từng phần tử thì <b>một lần là ra mọi thứ tự</b>.", "No. Cut into single elements and <b>one time reaches any order</b>."], { ln: true });
    push(2, [`Kế hoạch 1: sửa tại chỗ, tốn ${num(s1)}`, `Plan 1: fix in place, cost ${numE(s1)}`], [`${N(d1, num)} = <b>${num(s1)}</b>.`, `${N(d1, numE)} = <b>${numE(s1)}</b>.`], { ln: true, d: 1, p1: s1, lines: [0] });
    push(2, ["Kế hoạch 2: được chọn cách ghép", "Plan 2: now choose the pairing"], [`Trả ${num(k)} là được xếp tùy ý. Vậy ghép số nào của arr với số nào của brr?`, `Pay ${numE(k)} and any order is allowed. So which arr value goes with which brr value?`], { p1: s1, ln: true, lines: [1] });
    push(2, ["Sắp xếp cả hai mảng", "Sort both arrays"], ["Nhỏ nhất ghép nhỏ nhất. Hai đường ghép <b>chéo nhau</b> thì gỡ chéo ra không bao giờ đắt hơn.", "Smallest with smallest. If two links <b>cross</b>, uncrossing them never costs more."], { so: true, ln: true, p1: s1, lines: [1] });
    if (sm) id.forEach((i) => push(2, [`${num(A[oa[i]])} thành ${num(B[ob[i]])}: tốn ${num(d2[i])}`, `${numE(A[oa[i]])} to ${numE(B[ob[i]])}: cost ${numE(d2[i])}`], [`Cộng dồn: ${num(k)} + ${num(d2.slice(0, i + 1).reduce((p, v) => p + v, 0))} = <b>${num(k + d2.slice(0, i + 1).reduce((p, v) => p + v, 0))}</b>.`, `So far: ${numE(k)} + ${numE(d2.slice(0, i + 1).reduce((p, v) => p + v, 0))} = <b>${numE(k + d2.slice(0, i + 1).reduce((p, v) => p + v, 0))}</b>.`], { so: true, ln: true, d: 2, u: i + 1, cur: i, p1: s1, p2: k + d2.slice(0, i + 1).reduce((p, v) => p + v, 0), lines: [2] })); else push(2, ["Cộng các chênh lệch", "Add the differences"], [`${num(k)} + ${num(s2)} = <b>${num(k + s2)}</b>.`, `${numE(k)} + ${numE(s2)} = <b>${numE(k + s2)}</b>.`], { p1: s1, p2: k + s2, lines: [2] });
    end([`min(${num(s1)}; ${num(k + s2)}) = <b>${num(answer)}</b>.`, `min(${numE(s1)}; ${numE(k + s2)}) = <b>${numE(answer)}</b>.`], ["Chỉ tốn công sắp xếp: <b>O(n log n)</b>.", "Only the sorting costs time: <b>O(n log n)</b>."], ["Ghép hai dãy sao cho tổng chênh lệch nhỏ nhất? <b>Sắp xếp cả hai</b>.", "Pairing two lists with the least total difference? <b>Sort both</b>."], { so: two, ln: true, d: two ? 2 : 1, p1: s1, p2: k + s2, lines: [3] });
    return { answer, steps, A, B, k, sm, oa, ob, d1, d2, two };
  },

  draw(st, g, { A, B, k, sm, oa, ob, d1, d2, two, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { const n = A.length, L = 40, c = Math.min(58, (W - L - 8) / n), x0 = W / 2 - (n * c + L) / 2 + L, X = (i) => x0 + (i + .5) * c, M = (v) => String(v).replace("-", "−"), pa = st.so ? oa : oa.map((_, i) => i), pb = st.so ? ob : ob.map((_, i) => i), v1 = y + 22, v2 = v1 + 92, u = st.u ?? 99; g.text("la", x0 - 8, v1, "arr", { size: 15, a: "end", bold: true, c: "g0" }); g.text("lb", x0 - 8, v2, "brr", { size: 15, a: "end", bold: true, c: "g1" }); const D = st.d === 1 ? d1 : d2;
    pa.forEach((q, i) => { const on = st.cur === i; g.box("a" + q, X(i), v1, c - 8, 36, { t: M(A[q]), size: 17, bold: true, r: 8, layer: 2, ...look("g0" + (on ? "!" : "")) }); g.box("b" + pb[i], X(i), v2, c - 8, 36, { t: M(B[pb[i]]), size: 17, bold: true, r: 8, layer: 2, ...look("g1" + (on ? "!" : "")) }); if (st.ln) g.line("l" + i, X(i), v1 + 19, X(i), v2 - 19, { c: st.d && i < u ? "g2" : "line", w: on ? 4 : 2 }); if (st.d && i < u) g.box("d" + i, X(i), (v1 + v2) / 2, 32, 24, { t: D[i], size: 15, bold: true, r: 6, layer: 2, ...look("g2" + (on ? "!" : "")) }); }); y = v2 + 26;
    note("n", st.so ? ["cả hai mảng đã sắp xếp", "both arrays sorted"] : ["ghép theo vị trí sẵn có", "paired by position"], { size: 13 }); if (st.p1 != null) chips("z", [[`kế hoạch 1: ${st.p1}`, `plan 1: ${st.p1}`], ...(st.p2 != null ? [[`kế hoạch 2: ${st.p2}`, `plan 2: ${st.p2}`]] : [])], (_, i) => (st.done ? ((i === 1) === two ? "g2!" : "-") : i ? "g3" : "g4"), { size: 14 }); }
    if (st.done) ans([`tốn ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
