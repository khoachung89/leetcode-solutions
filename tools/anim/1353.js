const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1353, Maximum Number of Events That Can Be Attended. Go day by day and attend the open event that ends soonest; the others can wait longer. A min-heap of end days gives it at once, and days with nothing open are skipped. Viewers play, pause, step or scrub, switch language, change speed and try random short event lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 5], [1, 1], [2, 2], [3, 4], [3, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 3], [3, 4], [1, 2]]] },
    ex1: { name: ["Có ngày trống", "Days with nothing on"], input: [[[1, 1], [1, 1], [6, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => { const a = r(1, 7); return [a, a + r(0, 3)]; })];
  },
  code: [
    ["xếp sự kiện theo ngày bắt đầu,     hàng = rỗng          (đống nhỏ nhất, theo ngày kết thúc)", "sort events by start day,     heap = empty          (smallest end day on top)"],
    ["lặp khi còn sự kiện;     hàng rỗng thì nhảy tới ngày bắt đầu kế tiếp", "while events remain;     if the heap is empty, jump to the next start day"],
    ["    cho vào hàng mọi sự kiện đã bắt đầu;     bỏ những cái đã hết hạn", "    add every event that has started;     drop those already over"],
    ["    dự sự kiện kết thúc sớm nhất:     đếm + 1,     sang ngày sau", "    attend the one that ends first:     count + 1,     next day"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const E = [...A].sort((x, y) => x[0] - y[0] || x[1] - y[1]), n = E.length, T = []; let i = 0, day = 0, hp = [], c = 0; const at = Array(n).fill(0), dead = []; while (i < n || hp.length) { let jump = 0; if (!hp.length) { const d = Math.max(day, E[i][0]); jump = d > day + 0 && day ? 1 : 0; day = d; } while (i < n && E[i][0] <= day) hp.push(i++); const ex = hp.filter((x) => E[x][1] < day); hp = hp.filter((x) => E[x][1] >= day); ex.forEach((x) => dead.push(x)); if (hp.length) { hp.sort((x, y) => E[x][1] - E[y][1] || x - y); const w = hp[0], H = hp.slice(); hp.shift(); at[w] = day; c++; if (T.length < 30) T.push({ d: day, w, H, ex, at: [...at], dead: [...dead], c, jump }); day++; } } const answer = c, lo = Math.min(...E.map((e) => e[0])), hi = Math.max(...E.map((e) => e[1])), sm = n <= 7 && hi - lo <= 11; const us = new Set(), nv = Array(n).fill(0); let gc = 0; if (n <= 2000) E.forEach((e, k) => { for (let d = e[0]; d <= e[1]; d++) if (!us.has(d)) { us.add(d); nv[k] = d; gc++; break; } }); const L = (k) => "ABCDEFGHIJKLMNOP"[k];
    push(0, ["Dự được nhiều nhất mấy sự kiện?", "How many events can we attend?"], ["Dự một sự kiện chỉ cần <b>có mặt một ngày</b> trong khoảng của nó. Nhưng mỗi ngày chỉ dự được <b>một</b> sự kiện.", "Attending an event takes <b>one day</b> within its span. But each day allows only <b>one</b> event."], { at: Array(n).fill(0) });
    push(0, [`Nhiều nhất ${num(answer)}`, `${numE(answer)} at most`], [answer === n ? "Dự được hết." : `Phải bỏ ${num(n - answer)} sự kiện.`, answer === n ? "All of them." : `${numE(n - answer)} must be missed.`], { at });
    push(1, ["Lần lượt theo ngày bắt đầu, vào ngày trống sớm nhất?", "By start day, each on its earliest free day?"], n <= 2000 && gc < answer ? [`Chỉ được <b>${num(gc)}</b>. Sự kiện dài chiếm mất ngày mà sự kiện ngắn <b>chỉ có một cơ hội</b>.`, `That gives only <b>${numE(gc)}</b>. A long event takes the day that was a short one's <b>only chance</b>.`] : ["Lần này không sao, nhưng sự kiện dài có thể chiếm mất ngày mà sự kiện ngắn <b>chỉ có một cơ hội</b>.", "Fine here, but a long event may take the day that was a short one's <b>only chance</b>."], { at: sm ? nv : at, bad: gc < answer ? 1 : 0 });
    push(2, ["Hôm nay nên dự cái nào?", "Which one should we attend today?"], ["Cái <b>kết thúc sớm nhất</b> trong những cái đang mở. Những cái khác còn đợi được lâu hơn, nên đổi chỗ như vậy không bao giờ thiệt.", "The open one that <b>ends first</b>. The others can wait longer, so swapping in this way never loses."], { at: Array(n).fill(0), lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Ngày ${t.d}: dự ${L(t.w)}`, `Day ${t.d}: attend ${L(t.w)}`], [`${t.jump ? "Nhảy qua những ngày trống. " : ""}${t.ex.length ? `${t.ex.map(L).join(", ")} đã hết hạn. ` : ""}Đang mở: ${t.H.map((x) => `${L(x)} (tới ${E[x][1]})`).join(", ")}.`, `${t.jump ? "Skip the empty days. " : ""}${t.ex.length ? `${t.ex.map(L).join(", ")} ${t.ex.length > 1 ? "are" : "is"} over. ` : ""}Open: ${t.H.map((x) => `${L(x)} (until ${E[x][1]})`).join(", ")}.`], { at: t.at, d: t.d, w: t.w, H: t.H, dead: t.dead, c: t.c, lines: t.jump ? [1, 2, 3] : [2, 3] })); else push(2, ["Đi qua từng ngày", "Go through the days"], ["Đống luôn đưa ra cái sắp hết hạn nhất.", "The heap always offers the one ending soonest."], { at: Array(n).fill(0), lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> sự kiện.`, `<b>${numE(answer)}</b> event${es(answer)}.`], ["Sắp xếp, mỗi sự kiện vào ra đống một lần: <b>O(n log n)</b>.", "Sorting, plus each event in and out of the heap once: <b>O(n log n)</b>."], ["Nhiều việc cùng chờ? Làm việc <b>sắp hết hạn nhất</b> trước.", "Many things waiting? Do the one with the <b>nearest deadline</b> first."], { at, lines: [4] });
    return { answer, steps, E: sm ? E : [], lo, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { E, lo, hi, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều sự kiện để vẽ)", "(too many events to draw)"]); else { const m = hi - lo + 1, sw = 30, u = Math.min(52, (W - sw - 14) / m), x0 = W / 2 - (m * u + sw) / 2 + sw, X = (d) => x0 + (d - lo + 0.5) * u, h = 34, LT = "ABCDEFGHIJ"; for (let d = lo; d <= hi; d++) g.text("d" + d, X(d), y + 9, String(d), { size: 13, bold: st.d === d, c: st.d === d ? "g1" : "soft" }); y += 20; if (st.d != null) g.box("now", X(st.d), y + (E.length * h) / 2, u - 1, E.length * h + 2, { t: "", r: 7, c: "g1", fill: "none", dash: true, layer: 0 }); E.forEach(([a, b], i) => { const yy = y + (i + 0.5) * h, op = (st.H || []).includes(i), dd = (st.dead || []).includes(i) || ((st.done || st.bad) && !st.at[i]), wd = (b - a + 1) * u - 6; g.text("n" + i, x0 - 14, yy, LT[i], { size: 15, bold: true, c: st.w === i ? "g2" : dd ? "red" : "soft" }); g.box("e" + i, (X(a) + X(b)) / 2, yy, wd, 24, { t: "", r: 7, c: dd ? "red" : op ? "g0" : st.at[i] ? "g2" : "g0", fill: dd ? "none" : st.at[i] && !op ? "pane" : op ? "tint" : "pane", dash: dd }); if (st.at[i]) g.box("m" + i, X(st.at[i]), yy, Math.min(u - 12, 30), 18, { t: "✓", size: 13, bold: true, r: 6, c: st.bad ? "g1" : "g2", fill: "solid", layer: 2 }); }); y += E.length * h + 8; if (st.c != null) chips("c", [g.t(["đã dự: ", "attended: "]) + st.c], () => "g2", { size: 15, h: 28 }); }
    if (st.done) ans([`${out} sự kiện`, outE]);
    g.text("floor", 0, y, "");
  },
};
