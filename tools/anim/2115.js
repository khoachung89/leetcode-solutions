const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2115, Find All Possible Recipes from Given Supplies. Whenever something becomes available, tell the recipes that use it. Each recipe only counts how many ingredients are still missing, and at zero it becomes an ingredient itself. Viewers play, pause, step or scrub, switch language, change speed and try random small cookbooks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["pizza", "dough", "soup", "sauce"], [["dough", "sauce"], ["flour", "water"], ["beef", "water"], ["tomato"]], ["water", "flour", "tomato"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["bread", "sandwich"], [["yeast", "flour"], ["bread", "meat"]], ["yeast", "flour", "meat"]] },
    ex1: { name: ["Hai món cần lẫn nhau", "Two recipes need each other"], input: [["a", "b", "c"], [["b"], ["a"], ["x"]], ["x"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const R = ["a", "b", "c", "d", "e"].slice(0, r(1, 5)), S = ["x", "y", "z"].slice(0, r(1, 3)), all = R.concat(["x", "y", "z"]); return [R, R.map((q) => { const p = all.filter((v) => v !== q); for (let i = p.length - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return p.slice(0, r(1, 3)); }), S];
  },
  code: [
    ["thiếu[món] = số nguyên liệu của món;     hàng đợi = mọi thứ có sẵn", "missing[recipe] = its number of ingredients;     queue = all supplies"],
    ["khi hàng đợi còn:", "while the queue is not empty:"],
    ["    lấy ra một thứ x", "    take one thing x out"],
    ["    với mỗi món dùng x:     thiếu[món] −= 1", "    for each recipe using x:     missing[recipe] −= 1"],
    ["        thiếu[món] = 0:     nấu được,     cho món vào hàng đợi", "        missing[recipe] = 0:     it can be made,     add it to the queue"],
    ["trả về các món nấu được", "return the recipes made"],
  ],

  record([R, I, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const nd = I.map((q) => q.length), U = new Map(); R.forEach((x, i) => I[i].forEach((g0) => { if (!U.has(g0)) U.set(g0, []); U.get(g0).push(i); })); const q = [...S], H = new Set(), answer = [], T = [], sm = R.length <= 6 && Math.max(...I.map((x) => x.length)) <= 3 && Math.max(...R.concat(S, ...I).map((x) => x.length)) <= 8 && S.length <= 6; let p = 0; const N0 = [...nd]; while (p < q.length) { const x = q[p++], us = U.get(x) || [], mk = []; H.add(x); us.forEach((i) => { if (--nd[i] === 0) { answer.push(R[i]); q.push(R[i]); mk.push(i); } }); if (sm) T.push({ x, us, mk, N: [...nd], q: [...q], p, H: [...H] }); } let one = 0; { const h = new Set(S); R.forEach((x, i) => { if (I[i].every((g0) => h.has(g0))) { one++; h.add(x); } }); } const k = answer.length;
    push(0, ["Nấu được những món nào?", "Which recipes can be made?"], ["Mỗi món cần đủ nguyên liệu, và nguyên liệu có thể là <b>một món khác</b>.", "Each recipe needs all its ingredients, and an ingredient may be <b>another recipe</b>."], { N: N0, H: S });
    push(0, [`Nấu được ${num(k)} món`, `${numE(k)} recipe${es(k)} can be made`], sm && k ? [`${answer.join(", ")}.`, `${answer.join(", ")}.`] : k ? ["Theo đúng thứ tự phụ thuộc.", "In the order of their needs."] : ["Không món nào đủ nguyên liệu.", "None has all its ingredients."], { N: sm ? [...nd] : [], H: sm ? [...H] : [] });
    push(1, ["Xét mỗi món một lần, từ trên xuống?", "Check each recipe once, top to bottom?"], one < k ? [`Chỉ được <b>${num(one)}</b> món. Món phía trên có thể cần món phía dưới, lúc đó <b>chưa nấu</b>.`, `Only <b>${numE(one)}</b>. A recipe may need one further down that is <b>not made yet</b>.`] : ["Lần này đủ, nhưng món phía trên có thể cần món <b>chưa nấu</b> ở phía dưới.", "Enough here, but a recipe may need one further down that is <b>not made yet</b>."], { N: N0, H: S });
    push(2, ["Hỏi ngược: có thêm x thì ai được lợi?", "Turn it around: who profits from x?"], ["Mỗi món giữ số nguyên liệu <b>còn thiếu</b>. Về 0 thì nấu được, và chính nó thành nguyên liệu mới.", "Each recipe keeps how many are <b>still missing</b>. At 0 it can be made and becomes a new ingredient."], { N: N0, H: [], q: S, p: 0, lines: [0] });
    if (sm) T.slice(0, 13).forEach((t) => push(2, t.mk.length ? [`Có ${t.x}: nấu được ${t.mk.map((i) => R[i]).join(", ")}`, `With ${t.x}: ${t.mk.map((i) => R[i]).join(", ")} can be made`] : [`Có ${t.x}`, `With ${t.x}`], t.us.length ? [t.mk.length ? "Không còn thiếu gì, cho vào hàng đợi." : `Bớt thiếu một: ${t.us.map((i) => R[i]).join(", ")}.`, t.mk.length ? "Nothing is missing, add it to the queue." : `One less missing: ${t.us.map((i) => R[i]).join(", ")}.`] : ["Không món nào dùng nó.", "No recipe uses it."], { N: t.N, H: t.H, q: t.q, p: t.p, x: t.x, us: t.us, lines: t.mk.length ? [1, 2, 3, 4] : [1, 2, 3] })); else push(2, ["Lấy lần lượt từng thứ", "Take things one by one"], ["Mỗi nguyên liệu chỉ báo tin một lần.", "Each ingredient reports once."], { lines: [1, 2, 3, 4] });
    end([`Nấu được <b>${num(k)}</b> món.`, `<b>${numE(k)}</b> recipe${es(k)} can be made.`], ["Mỗi liên kết xét một lần: <b>O(tổng nguyên liệu)</b>.", "Each link once: <b>O(all ingredients)</b>."], ["Việc này cần việc kia? <b>Sắp xếp tô-pô</b>, món vòng tròn tự bị loại.", "Things depend on things? <b>Topological order</b>, circles drop out by themselves."], { N: sm ? [...nd] : [], H: sm ? [...H] : [], lines: [5] });
    return { answer, steps, R: sm ? R : [], I: sm ? I : [], S: sm ? S : [], sm, k0: num(k), k1: numE(k), answer };
  },

  draw(st, g, { R, I, S, sm, k0, k1, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều món để vẽ)", "(too many recipes to draw)"]); else { if (st.q) { note("qn", ["hàng đợi", "queue"], { size: 12.5, c: "soft" }); chips("q", st.q, (v, i) => (i === st.p - 1 ? "g1!" : i < st.p ? "-" : R.includes(st.q[i]) ? "g2" : "g0"), { size: 13.5, h: 26 }); } else { note("sn", ["có sẵn", "supplies"], { size: 12.5, c: "soft" }); chips("s", S, () => "g0", { size: 13.5, h: 26 }); } const nw = 68, cw = Math.min(70, (W - nw - 52) / 3), m = Math.max(...I.map((q) => q.length)), x0 = W / 2 - (nw + 16 + cw * m + 30) / 2, rh = 40, y0 = y + 22; R.forEach((v, i) => { const Y = y0 + i * rh, ok = st.N[i] === 0, us = st.us && st.us.includes(i); g.box("r" + i, x0 + nw / 2, Y, nw - 4, 30, { t: v, size: v.length > 7 ? 12.5 : 14.5, bold: true, r: 7, c: ok ? "g2" : "soft", ink: ok ? undefined : "ink", fill: ok ? "solid" : "pane", on: us }); g.text("e" + i, x0 + nw + 7, Y, "=", { size: 14, c: "soft" }); I[i].forEach((w, j) => { const have = st.H.includes(w), hot = st.x === w; g.box(`i${i}_${j}`, x0 + nw + 16 + (j + 0.5) * cw, Y, cw - 5, 27, { t: w, size: w.length > 7 ? 11.5 : 13, bold: have, r: 5, c: hot ? "g1" : have ? "g2" : "line", ink: have ? undefined : "soft", fill: have ? "tint" : "none", dash: !have, on: hot }); }); g.box("n" + i, x0 + nw + 16 + cw * m + 15, Y, 26, 26, { t: String(st.N[i]), size: 14, bold: true, r: 13, c: ok ? "g2" : "red", fill: "tint", on: us }); }); y = y0 + (R.length - 1) * rh + 22; note("lg", ["số tròn: còn thiếu mấy thứ", "round number: how many are missing"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${k0} món`, `${k1} recipe${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
