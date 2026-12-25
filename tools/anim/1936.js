const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1936, Add Minimum Number of Rungs. Every gap between two rungs can be solved on its own. A gap g needs one new rung less than the number of steps, which is a single division with the exact multiple as the trap. Viewers play, pause, step or scrub, switch language, change speed and try random ladders and reach.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 7, 13], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5, 10], 2] },
    ex1: { name: ["Đủ gần sẵn", "Close enough already"], input: [[3, 6, 8, 10], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const s = new Set(); const n = r(1, 5); while (s.size < n) s.add(r(1, 15)); return [[...s].sort((a, b) => a - b), r(1, 6)];
  },
  code: [
    ["thêm = 0,     dưới = 0          (bắt đầu từ mặt đất)", "added = 0,     below = 0          (start on the ground)"],
    ["với mỗi bậc ở độ cao h:", "for each rung at height h:"],
    ["    hở = h − dưới", "    gap = h − below"],
    ["    thêm + ⌊(hở − 1) / với⌋", "    added + ⌊(gap − 1) / reach⌋"],
    ["    dưới = h", "    below = h"],
    ["trả về thêm", "return added"],
  ],

  record([A, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = A[n - 1], sm = H <= 18; let prev = 0, answer = 0, fl = 0; const T = [], N = [], X = []; A.forEach((h) => { const q = h - prev, c = Math.floor((q - 1) / d); answer += c; fl += Math.floor(q / d); if (sm) { for (let x = 1; x <= c; x++) N.push(prev + x * d); for (let x = 1; x <= Math.floor(q / d); x++) X.push(prev + x * d); T.push({ a: prev, h, q, c, m: N.length, tot: answer }); } prev = h; });
    push(0, ["Thêm bậc để leo tới đỉnh", "Add rungs to reach the top"], [`Mỗi bước với lên được nhiều nhất <b>${num(d)}</b>. Bắt đầu từ mặt đất, cần thêm ít nhất mấy bậc?`, `Each step reaches at most <b>${numE(d)}</b> up. Starting on the ground, how few rungs must we add?`], { N: [] });
    push(0, [`Thêm ${num(answer)} bậc`, `Add ${numE(answer)} rung${es(answer)}`], answer ? ["Bậc mới vẽ bằng màu xanh lá.", "New rungs are drawn in green."] : ["Các bậc đã đủ gần nhau.", "The rungs are close enough already."], { N });
    push(1, ["Lấy khoảng hở chia cho tầm với?", "Divide the gap by the reach?"], fl > answer ? [`Được <b>${num(fl)}</b> bậc, thừa ${num(fl - answer)}: khi khoảng hở chia hết, bậc cuối cùng <b>đã có sẵn rồi</b>.`, `That gives <b>${numE(fl)}</b>, ${numE(fl - answer)} too many: when the gap divides evenly, the last rung <b>is already there</b>.`] : ["Ở đây ra đúng, nhưng khi khoảng hở chia hết cho tầm với thì <b>bị thừa một bậc</b>.", "Right here, but when the gap divides evenly it counts <b>one rung too many</b>."], { N, X: fl > answer && sm ? X.filter((x) => A.includes(x)) : [] });
    push(2, ["Mỗi khoảng hở tính riêng", "Each gap on its own"], ["Bậc thêm vào khoảng này <b>không giúp gì</b> cho khoảng khác. Khoảng đầu tiên tính từ mặt đất.", "A rung added in one gap <b>doesn’t help</b> any other. The first gap starts at the ground."], { N: [], lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Từ ${t.a} lên ${t.h}: hở ${t.q}`, `From ${t.a} to ${t.h}: gap ${t.q}`], t.c ? [`⌊(${t.q} − 1) / ${d}⌋ = <b>${t.c}</b> bậc mới, mỗi bậc cách nhau đúng ${d}.`, `⌊(${t.q} − 1) / ${d}⌋ = <b>${t.c}</b> new rung${es(t.c)}, each exactly ${d} higher.`] : [`Với tới được, không cần thêm.`, "Within reach, nothing to add."], { N: N.slice(0, t.m), sg: [t.a, t.h], tot: t.tot, lines: [2, 3, 4] })); else push(2, ["Mỗi khoảng một phép chia", "One division per gap"], ["Không cần chèn từng bậc.", "No need to add rungs one by one."], { lines: [2, 3, 4] });
    end([`Cần thêm ít nhất <b>${num(answer)}</b> bậc.`, `At least <b>${numE(answer)}</b> rung${es(answer)} must be added.`], ["Mỗi khoảng hở một phép chia: <b>O(n)</b>.", "One division per gap: <b>O(n)</b>."], ["Chia đoạn dài g thành khúc ≤ d cần ⌈g/d⌉ khúc, tức <b>⌊(g − 1)/d⌋</b> chỗ cắt.", "Cutting length g into parts ≤ d takes ⌈g/d⌉ parts, so <b>⌊(g − 1)/d⌋</b> cuts."], { N, lines: [5] });
    return { answer, steps, A: sm ? A : [], d, H, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, d, H, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(thang quá cao để vẽ)", "(ladder too tall to draw)"]); else { const u = Math.min(26, 230 / H), cx = W / 2 - 10, hw = 46, y0 = y + 16, Y = (h) => y0 + (H - h) * u; g.line("sl", cx - hw, Y(H) - 8, cx - hw, Y(0), { c: "soft", w: 5, layer: 0 }); g.line("sr", cx + hw, Y(H) - 8, cx + hw, Y(0), { c: "soft", w: 5, layer: 0 }); g.line("gr", cx - 100, Y(0), cx + 100, Y(0), { c: "ink", w: 3 }); g.text("g0", cx - hw - 20, Y(0) + 13, "0", { size: 14, bold: true }); const bad = new Set(st.X || []); A.forEach((h, i) => { g.line("r" + i, cx - hw, Y(h), cx + hw, Y(h), { c: bad.has(h) ? "red" : "g0", w: 6, layer: 1 }); g.text("t" + i, cx - hw - 20, Y(h), String(h), { size: 14, bold: true, c: bad.has(h) ? "red" : "g0" }); }); st.N.forEach((h) => { g.line("n" + h, cx - hw, Y(h), cx + hw, Y(h), { c: "g2", w: 6, layer: 1 }); g.text("m" + h, cx + hw + 20, Y(h), `+${h}`, { size: 14, bold: true, c: "g2" }); }); if (st.sg) { const [a, b] = st.sg, bx = cx + hw + 48; g.line("s0", bx, Y(a), bx, Y(b), { c: "g1", w: 3 }); g.line("s1", bx - 5, Y(a), bx + 5, Y(a), { c: "g1", w: 3 }); g.line("s2", bx - 5, Y(b), bx + 5, Y(b), { c: "g1", w: 3 }); g.text("sq", bx + 18, (Y(a) + Y(b)) / 2, String(b - a), { size: 16, bold: true, c: "g1" }); } g.line("d0", cx - hw - 62, Y(0), cx - hw - 62, Y(Math.min(d, H)), { c: "g3", w: 3 }); g.text("dl", cx - hw - 70, Y(0) + 13, ["tầm với", "reach"], { size: 13, c: "g3" }); g.text("dt", cx - hw - 78, Y(Math.min(d, H) / 2) , String(d), { size: 16, bold: true, c: "g3" }); y = Y(0) + 28; if (st.tot != null) chips("c", [[`đã thêm: ${st.tot}`, `added: ${st.tot}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
