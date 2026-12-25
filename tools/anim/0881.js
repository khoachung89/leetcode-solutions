const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 881, Boats to Save People. The heaviest person needs a boat now anyway. Give them the lightest person as company if both fit; if even the lightest does not fit, nobody does. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine people and a limit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 4, 2, 3, 6, 2], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 2, 1], 3] },
    ex1: { name: ["Ai cũng phải đi một mình", "Everyone rides alone"], input: [[3, 5, 3, 4], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const l = r(3, 9); return [arr(r(1, 9), () => r(1, l)), l];
  },
  code: [
    ["xếp người từ nhẹ tới nặng", "sort people from light to heavy"],
    ["i = người nhẹ nhất, j = người nặng nhất", "i = the lightest, j = the heaviest"],
    ["chừng nào còn người:", "while people are left:"],
    ["    nếu i và j vừa một thuyền:     i lên cùng, i tiến", "    if i and j fit in one boat:     i joins, i moves on"],
    ["    j lên thuyền, j lùi,     thêm một thuyền", "    j boards, j moves back,     one more boat"],
    ["trả về số thuyền", "return the number of boats"],
  ],

  record([A, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [...A].sort((a, b) => a - b), n = B.length, sm = n <= 10, S = [], bt = []; let i = 0, j = n - 1, answer = 0; while (i <= j) { const alone = i === j, f = !alone && B[i] + B[j] <= L; if (sm) { bt.push(f ? [j, i] : [j]); S.push({ i, j, f, alone, k: bt.length }); } if (f) i++; j--; answer++; } const nb = []; for (let k = 0; k < n; k++) { if (k + 1 < n && B[k] + B[k + 1] <= L) { nb.push([k, k + 1]); k++; } else nb.push([k]); } const w = nb.length;
    push(0, ["Chở mọi người bằng ít thuyền nhất", "Carry everyone in the fewest boats"], [`Mỗi thuyền chở <b>tối đa hai người</b>, tổng không quá <b>${num(L)}</b>. ${num(n)} người thì cần ít nhất mấy thuyền?`, `A boat takes <b>at most two people</b> with a total of at most <b>${numE(L)}</b>. How few boats for ${numE(n)} ${n === 1 ? "person" : "people"}?`], { k: 0 });
    push(0, [`Cần ${num(answer)} thuyền`, `${numE(answer)} boat${es(answer)}`], ["Mỗi khung là một thuyền, chỗ trống bên phải là sức chở còn thừa.", "Each frame is one boat, the gap on the right is unused capacity."], { k: bt.length, all: 1 });
    push(1, ["Ghép hai người nhẹ nhất với nhau?", "Pair up the two lightest?"], w > answer ? [`Làm vậy hết <b>${num(w)}</b> thuyền, thay vì ${num(answer)}: người nhẹ đi với nhau thì <b>người nặng không còn ai để ghép</b>.`, `That takes <b>${numE(w)}</b> boats, not ${numE(answer)}: once the light ones are gone, <b>the heavy ones have nobody to ride with</b>.`] : ["Ở đây không thiệt, nhưng thường thì người nhẹ đi hết với nhau, <b>người nặng không còn ai để ghép</b>.", "No harm here, but usually the light ones leave together and <b>the heavy ones have nobody to ride with</b>."], { k: 0, nb: 1 });
    push(2, ["Lo cho người nặng nhất trước", "Take care of the heaviest first"], ["Người nặng nhất <b>khó ghép nhất</b> và đằng nào cũng cần một thuyền. Thử cho người <b>nhẹ nhất</b> đi cùng: không vừa thì chẳng ai vừa.", "The heaviest is <b>the hardest to pair</b> and needs a boat anyway. Try the <b>lightest</b> as company: if they don't fit, nobody does."], { k: 0, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, t.alone ? [`Còn mỗi người nặng ${B[t.j]}`, `Only the one of ${B[t.j]} is left`] : t.f ? [`${B[t.j]} + ${B[t.i]} = ${B[t.j] + B[t.i]} ≤ ${L}: đi cùng`, `${B[t.j]} + ${B[t.i]} = ${B[t.j] + B[t.i]} ≤ ${L}: together`] : [`${B[t.j]} + ${B[t.i]} = ${B[t.j] + B[t.i]} > ${L}: đi một mình`, `${B[t.j]} + ${B[t.i]} = ${B[t.j] + B[t.i]} > ${L}: alone`], t.alone ? ["Người cuối cùng đi một thuyền.", "The last one takes a boat."] : t.f ? ["Người nhẹ nhất vừa chỗ, lên cùng thuyền.", "The lightest fits and joins."] : ["Người nhẹ nhất còn không vừa thì ai cũng không vừa.", "If the lightest doesn't fit, nobody does."], { k: t.k, lo: t.i, hi: t.j, lines: t.f ? [2, 3, 4] : [2, 4] })); else push(2, ["Hai đầu tiến lại gần nhau", "The two ends move closer"], [`${num(n)} người, ${num(answer)} thuyền.`, `${numE(n)} people, ${numE(answer)} boats.`], { k: 0, lines: [2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> thuyền.`, `At least <b>${numE(answer)}</b> boat${es(answer)}.`], ["Sắp xếp rồi quét từ hai đầu: <b>O(n log n)</b>.", "Sort, then walk in from both ends: <b>O(n log n)</b>."], ["Hỏi <b>ai khó xếp nhất</b> và lo cho họ trước, thường là gợi ý cho cách tham lam.", "Ask <b>who is hardest to place</b> and serve them first: a common way to a greedy."], { k: bt.length, all: 1 });
    return { answer, steps, B: sm ? B : [], bt, nb: sm ? nb : [], L, sm, answer };
  },

  draw(st, g, { B, bt, nb, L, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const bs = st.nb ? nb : bt.slice(0, st.k), gone = new Set(st.nb ? [] : bs.slice(0, st.all ? bs.length : st.k - 1).flat()), cur = st.lo != null ? bt[st.k - 1] : []; note("l1", ["cân nặng, từ nhẹ tới nặng", "weights, from light to heavy"], { size: 12.5, c: "soft" }); bars("w", B, 72, (v, i) => gone.has(i) ? "-" : cur.includes(i) ? (i === st.hi ? "g1!" : "g0!") : i === st.lo && st.lo !== st.hi ? "red" : "", { idx: false, max: 30 }); y += 8; const cw = (W - 34) / 2, un = (cw - 6) / L, y0 = y + 14, rows = Math.ceil(Math.max(bt.length, nb.length) / 2), xs = (k) => 12 + (k % 2) * (cw + 10), ys = (k) => y0 + Math.floor(k / 2) * 36; bs.forEach((b, k) => { const X = xs(k), Y = ys(k), nw = st.lo != null && k === st.k - 1; g.box("b" + k, X + cw / 2, Y, cw, 30, { r: 7, c: nw ? "g2" : "soft", fill: "pane", on: nw }); let x = X + 3; b.forEach((i, q) => { const w = B[i] * un; g.box("p" + i, x + w / 2, Y, w - 2, 23, { t: w > 12 ? String(B[i]) : "", size: w > 26 ? 14 : 11, bold: true, r: 4, c: st.nb ? "g3" : q ? "g0" : "g1", fill: "tint" }); x += w; }); }); if (!bs.length) g.text("no", W / 2, y0, ["chưa có thuyền nào", "no boats yet"], { size: 13, c: "soft" }); y = y0 + (rows - 1) * 36 + 24; if (st.nb) note("cn", [`${nb.length} thuyền, tốt nhất là ${answer}`, `${nb.length} boats, the best is ${answer}`], { size: 13, c: nb.length > answer ? "red" : "soft" }); else note("cn", [`số thuyền: ${st.k}`, `boats: ${st.k}`], { size: 13 }); }
    if (st.done) ans([`${answer} thuyền`, `${answer} boat${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
