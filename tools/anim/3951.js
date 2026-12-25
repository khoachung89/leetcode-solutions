const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3951, Minimum Energy to Maintain Brightness. Space and time come apart: one count of bulbs is enough at any busy moment, and the busy moments are the length of the merged intervals, so the answer is a product. Viewers play, pause, step or scrub, switch language, change speed and try random bulbs and times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 7, [[1, 4], [3, 6], [9, 10], [12, 12]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 5, [[6, 12]]] },
    ex1: { name: ["Các khoảng chồng nhau", "Overlapping intervals"], input: [4, 2, [[1, 3], [2, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [n, r(1, n), arr(r(1, 5), () => { const s = r(0, 12); return [s, Math.min(14, s + r(0, 5))]; })];
  },
  code: [
    ["bóng = ⌈brightness / 3⌉", "bulbs = ⌈brightness / 3⌉"],
    ["sắp các khoảng theo điểm đầu,  gộp khoảng chồng hoặc chạm nhau", "sort intervals by start,  merge those that overlap or touch"],
    ["thời_gian = tổng (cuối − đầu + 1) của các khối", "time = sum of (end − start + 1) over the blocks"],
    ["return bóng · thời_gian", "return bulbs · time"],
  ],

  record([n, b, A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const k = Math.ceil(b / 3), Z = [...A].sort((p, q) => p[0] - q[0] || p[1] - q[1]), M = [], log = []; Z.forEach(([s, e], i) => { const t = M.at(-1), j = t && s <= t[1] + 1; if (j) t[1] = Math.max(t[1], e); else M.push([s, e]); if (i < 8) log.push({ i, j, now: M.map((x) => [...x]) }); });
    const time = M.reduce((t, [s, e]) => t + e - s + 1, 0), answer = k * time, raw = A.reduce((t, [s, e]) => t + e - s + 1, 0), at = n < 41 ? Array.from({ length: k }, (_, i) => Math.min(n - 1, 3 * i + 1)) : [], lit = Math.min(n, 3 * k);
    push(0, ["Dãy đèn và các khoảng thời gian", "A row of bulbs and some time spans"], [`Có ${num(n)} vị trí. Mỗi bóng bật sáng <b>chỗ nó và hai chỗ kề</b>. Trong các khoảng đã cho phải sáng ít nhất ${num(b)} chỗ.`, `There ${n === 1 ? "is 1 place" : `are ${numE(n)} places`}. A lit bulb lights <b>its place and both neighbours</b>. During the given spans at least ${numE(b)} must be lit.`], { all: true });
    push(0, ["Tốn ít năng lượng nhất", "Use the least energy"], [`Mỗi bóng tốn 1 cho mỗi đơn vị thời gian. Ít nhất là <b>${num(answer)}</b>.`, `Each bulb costs 1 per time unit. The least is <b>${numE(answer)}</b>.`], { all: true, bul: true });
    push(1, ["Cộng độ dài từng khoảng?", "Add up the spans one by one?"], raw > time ? [`Cộng thẳng được ${num(raw)}, nhưng các khoảng chồng nhau: thật ra chỉ có <b>${num(time)}</b> đơn vị thời gian.`, `That gives ${numE(raw)}, but the spans overlap: only <b>${numE(time)}</b> time unit${es(time)} really count.`] : ["Ở đây các khoảng không chồng nhau. Nếu chồng thì phần chung sẽ bị <b>tính hai lần</b>.", "These spans do not overlap. When they do, the shared part would be <b>counted twice</b>."], { all: true });
    push(1, ["Mô phỏng từng thời điểm?", "Simulate every moment?"], ["Thời gian có thể kéo dài tới <b>một tỉ</b> đơn vị.", "Time may run for <b>one billion</b> units."], { all: true });
    push(2, ["Hai phần tách rời nhau", "Two separate questions"], ["Lúc nào cũng cần như nhau, nên đáp án = <b>số bóng × thời gian cần sáng</b>.", "Every busy moment needs the same, so the answer = <b>bulbs × busy time</b>."], { all: true, lines: [3] });
    push(2, ["Cần mấy bóng?", "How many bulbs?"], [`Mỗi bóng sáng nhiều nhất 3 chỗ: ⌈${num(b)} / 3⌉ = <b>${num(k)}</b> bóng, sáng được ${num(lit)} chỗ.`, `Each lights at most 3 places: ⌈${numE(b)} / 3⌉ = <b>${numE(k)}</b> bulb${es(k)}, lighting ${numE(lit)}.`], { bul: true, lines: [0] });
    log.forEach((l) => push(2, [`Khoảng [${Z[l.i].map(num).join(", ")}]: ${l.j ? "gộp vào" : "khối mới"}`, `Span [${Z[l.i].map(numE).join(", ")}]: ${l.j ? "join" : "new block"}`], l.j ? [`Chồng hoặc chạm khối cuối, thành <b>[${l.now.at(-1).map(num).join(", ")}]</b>.`, `It overlaps or touches the last block, now <b>[${l.now.at(-1).map(numE).join(", ")}]</b>.`] : [l.i ? "Cách khối cuối một quãng, nên <b>mở khối mới</b>." : "Khoảng đầu tiên <b>mở khối đầu tiên</b>.", l.i ? "A gap separates it from the last block: <b>a new block opens</b>." : "The first span <b>opens the first block</b>."], { all: true, sorted: true, i: l.i, mer: l.now, lines: [1] }));
    push(2, ["Nhân lại", "Multiply"], [`Thời gian ${M.length > 1 && M.length < 7 ? M.map(([s, e]) => num(e - s + 1)).join(" + ") + " = " : ""}${num(time)}. Vậy ${num(k)} × ${num(time)} = <b>${num(answer)}</b>.`, `Busy time ${M.length > 1 && M.length < 7 ? M.map(([s, e]) => numE(e - s + 1)).join(" + ") + " = " : ""}${numE(time)}. So ${numE(k)} × ${numE(time)} = <b>${numE(answer)}</b>.`], { bul: true, mer: M, mul: true, lines: [2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> năng lượng.`, `The least energy is <b>${numE(answer)}</b>.`], ["Một lần <b>sắp xếp</b> các khoảng, rồi một lượt gộp.", "One <b>sort</b> of the spans, then one merging pass."], ["Nếu hai phần của bài <b>không ảnh hưởng nhau</b>, giải riêng rồi ghép lại.", "When two parts of a problem <b>do not affect each other</b>, solve them apart and combine."], { bul: true, mer: M, mul: true, lines: [3] });
    return { answer, steps, n, b, A, Z, k, time, at };
  },

  draw(st, g, { n, b, A, Z, k, time, at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("bn", [`${n} vị trí, cần sáng ${b}`, `${n} places, ${b} must be lit`], { size: 13 }); const on = (i) => at.some((p) => Math.abs(p - i) < 2); cells("b", Array.from({ length: n }, (_, i) => (st.bul && at.includes(i) ? "●" : "")), (v, i) => (st.bul ? (at.includes(i) ? "g1!" : on(i) ? "g1" : "") : ""), { max: 42, h: 32 });
    const lo = Math.min(...A.map((p) => p[0])), hi = Math.max(...A.map((p) => p[1])), span = hi - lo + 1, c = Math.min(30, (W - 16) / span), left = W / 2 - span * c / 2, X = (v) => left + (v - lo + .5) * c;
    const bar = (q, [s, e], yy, look0) => { const w = (e - s + 1) * c, one = s === e ? String(s) : `${s}–${e}`; g.box(q, (X(s) + X(e)) / 2, yy, w - 3, 24, { t: w > one.length * 7.5 + 4 ? one : undefined, size: 13.5, bold: true, r: 5, ...look(look0) }); };
    if (st.all || st.mer) { note("tn", ["thời gian", "time"], { size: 13 }); if (span < 40) for (let v = lo; v <= hi; v++) if (c > 15 || (v - lo) % 2 === 0) g.text("x" + v, X(v), y + 4, v, { size: 12.5 }); y += 14; }
    if (st.all) { (st.sorted ? Z : A).forEach((p, i) => { bar("a" + i, p, y + 14, i === st.i ? "g0!" : st.i !== undefined && i > st.i ? "-" : "g0"); y += 27; }); y += 4; }
    if (st.mer) { if (st.all) note("mn", ["các khối đã gộp", "merged blocks"], { size: 13 }); st.mer.forEach((p, i) => bar("m" + i, p, y + 14, i === st.mer.length - 1 && !st.mul ? "g2!" : "g2")); y += 34; }
    if (st.mul) chips("f", [[`${k} bóng`, `${k} bulb${k === 1 ? "" : "s"}`], "×", [`${time} đơn vị thời gian`, `${time} time unit${time === 1 ? "" : "s"}`]], (v, i) => ["g1", "", "g2"][i]); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
