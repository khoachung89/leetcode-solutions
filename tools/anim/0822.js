const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 822, Card Flipping Game. Do not try the flips. A number printed on both sides of one card always shows, so it is out for good; every other number can be hidden everywhere at once. Viewers play, pause, step or scrub, switch language, change speed and try random up to seven cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 5, 2, 6], [1, 1, 4, 2, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 4, 7], [1, 3, 4, 1, 3]] },
    ex1: { name: ["Không số nào giấu được", "Nothing can be hidden"], input: [[5, 5], [5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 7)), arr(n, () => r(1, 7))];
  },
  code: [
    ["hỏng = các số nằm ở cả hai mặt     của cùng một lá", "out = numbers on both sides     of one card"],
    ["nhỏ nhất = 0", "best = 0"],
    ["với mỗi số x trên mọi mặt bài:", "for every number x on any side:"],
    ["    x không thuộc hỏng và nhỏ hơn nhỏ nhất:     nhỏ nhất = x", "    x is not in out and below best:     best = x"],
    ["trả về nhỏ nhất     (0 nếu không có số nào)", "return best     (0 if there is none)"],
  ],

  record([F, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = F.length, bad = new Set(F.filter((v, i) => v === B[i])), V = [...new Set([...F, ...B])].sort((a, b) => a - b), gd = V.filter((v) => !bad.has(v)), answer = gd[0] || 0, sm = n <= 8 && V.length <= 12, flip = (x) => F.map((v, i) => (v === x && B[i] !== x ? 1 : 0)), f0 = F.map(() => 0), mb = [...bad].sort((a, b) => a - b), cd = F.map((_, i) => i).filter((i) => F[i] === B[i]), fa = answer ? flip(answer) : f0, w = fa.map((v, i) => i).filter((i) => fa[i]), ex = V.filter((v) => !answer || v < answer);
    push(0, ["Giấu số nhỏ nhất có thể", "Hide the smallest number you can"], [`${num(n)} lá bài, mỗi mặt một số. Lật tùy ý. Một số là <b>tốt</b> nếu nó nằm úp ở lá nào đó và <b>không ngửa ở lá nào</b>. Số tốt nhỏ nhất là bao nhiêu? Không có thì trả về 0.`, `${numE(n)} card${es(n)} with a number on each side. Flip as you like. A number is <b>good</b> if it is face down somewhere and <b>face up nowhere</b>. What is the smallest good number? 0 if there is none.`], { f: f0 });
    push(0, answer ? [`Số ${num(answer)}`, `It is ${numE(answer)}`] : ["Không có số nào", "There is none"], answer ? [w.length ? `Lật ${num(w.length)} lá thì không còn thấy số ${num(answer)} nữa.` : `Không cần lật lá nào, số ${num(answer)} đã nằm úp.`, w.length ? `Flip ${numE(w.length)} card${es(w.length)} and ${numE(answer)} is no longer seen.` : `No flip is needed, ${numE(answer)} is already face down.`] : ["Số nào cũng có một lá in nó ở cả hai mặt.", "Every number is on both sides of some card."], { f: fa, x: answer });
    push(1, ["Thử mọi cách lật?", "Try every way to flip?"], [`Mỗi lá lật hoặc không: <b>2<sup>${n}</sup></b> cách. Bài toán có thể có 1.000 lá.`, `Each card is flipped or not: <b>2<sup>${n}</sup></b> ways. There can be 1,000 cards.`], { f: f0 });
    push(2, ["Hỏi ngược lại: số nào không bao giờ giấu được?", "Turn it round: what can never be hidden?"], ["Một lá in <b>cùng số ở cả hai mặt</b> thì lật kiểu nào cũng thấy số đó. Còn mọi số khác thì giấu được: lật các lá có nó cho nó úp xuống, và <b>không lá nào đẩy nó ngửa lên</b>.", "A card with <b>the same number on both sides</b> always shows it. Any other number can be hidden: turn its cards so it faces down, and <b>no card pushes it up again</b>."], { f: f0 });
    push(2, bad.size ? [sm ? `Loại hẳn: ${mb.join(", ")}` : `Loại hẳn ${num(bad.size)} số`, sm ? `Out for good: ${mb.join(", ")}` : `${numE(bad.size)} number${es(bad.size)} out for good`] : ["Không số nào bị loại", "Nothing is ruled out"], bad.size ? [`${num(cd.length)} lá có hai mặt giống nhau.`, `${numE(cd.length)} card${es(cd.length)} ha${cd.length === 1 ? "s" : "ve"} two equal sides.`] : ["Không lá nào có hai mặt giống nhau.", "No card has two equal sides."], { f: f0, cd, m: 1, lines: [0] });
    if (sm) { V.slice(0, ex.length).forEach((v) => push(2, [`Số ${v}: đã bị loại`, `Number ${v}: ruled out`], ["Xét số lớn hơn kế tiếp.", "Go on to the next larger one."], { f: f0, m: 1, cur: v, lines: [2] })); if (answer) push(2, [`Số ${answer}: giấu được`, `Number ${answer}: can be hidden`], [w.length ? `Lật ${w.length} lá đang ngửa số ${answer}. Đây là số nhỏ nhất không bị loại.` : `Số ${answer} vốn đã úp ở mọi lá có nó. Đây là số nhỏ nhất không bị loại.`, w.length ? `Turn the ${w.length} card${es(w.length)} showing ${answer}. It is the smallest one not ruled out.` : `It is already face down on every card that has it. It is the smallest one not ruled out.`], { f: fa, m: 1, cur: answer, x: answer, lines: [2, 3] }); } else push(2, ["Lấy số nhỏ nhất còn lại", "Take the smallest one left"], [`${num(V.length)} số khác nhau.`, `${numE(V.length)} different numbers.`], { f: f0, m: 1, lines: [2, 3] });
    end(answer ? [`Số tốt nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest good number: <b>${numE(answer)}</b>.`] : ["Không có số tốt nào, trả về <b>0</b>.", "No good number, return <b>0</b>."], ["Một lượt đánh dấu, một lượt tìm: <b>O(n)</b>.", "One pass to mark, one to search: <b>O(n)</b>."], ["Khi có quá nhiều cách làm, hỏi <b>điều gì không bao giờ làm được</b>. Phần còn lại thường đều được.", "With too many ways to act, ask <b>what can never work</b>. The rest often always does."], { f: fa, m: 1, x: answer });
    return { answer, steps, F: sm ? F : [], B: sm ? B : [], V: sm ? V : [], mb, sm, answer };
  },

  draw(st, g, { F, B, V, mb, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều lá bài để vẽ)", "(too many cards to draw)"]); else { const n = F.length, sw = 48, u = Math.min(52, (W - sw - 8) / n), x0 = sw + (W - sw - 8 - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y1 = y + 34, y2 = y1 + 52, bd = new Set(mb); g.text("l1", x0 - 6, y1, ["ngửa", "up"], { size: 13, c: "soft", a: "end" }); g.text("l2", x0 - 6, y2, ["úp", "down"], { size: 13, c: "soft", a: "end" }); F.forEach((v, i) => { const fl = st.f[i], eq = (st.cd || []).includes(i); g.box("k" + i, X(i), (y1 + y2) / 2, u - 6, 106, { r: 9, c: eq ? "red" : fl ? "g1" : "soft", fill: "pane", on: eq || !!fl, layer: 0 }); g.line("m" + i, X(i) - u / 2 + 8, (y1 + y2) / 2, X(i) + u / 2 - 8, (y1 + y2) / 2, { c: "line", w: 1.4, dash: true, layer: 0 }); [[v, fl ? y2 : y1, "a"], [B[i], fl ? y1 : y2, "b"]].forEach(([q, cy, k]) => { const up = cy === y1, hot = st.x && q === st.x, out = st.m && bd.has(q); g.box(k + i, X(i), cy, Math.min(34, u - 14), 34, { t: String(q), size: 17, bold: up, r: 7, c: hot ? "g2" : out ? "red" : up ? "g0" : "soft", fill: up || hot ? "tint" : "pane", dash: !up, on: !!hot, layer: 2 }); }); }); y = y2 + 38; note("vl", ["các số có trên bài", "the numbers on the cards"], { size: 12.5, c: "soft" }); chips("v", V.map(String), (v, i) => { const q = V[i]; return (st.x === q && st.m ? "g2" : st.m && bd.has(q) ? "red" : "") + (st.cur === q ? "!" : ""); }, { size: 14, h: 27 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
