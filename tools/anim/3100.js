const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3100, Water Bottles II. Drinking at once and trading at once never hurts, since the price depends only on how many trades were made. So simulate honestly; the rising price ends it after few rounds. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers of bottles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13, 6] },
    ex1: { name: ["Không đổi được lần nào", "Not a single trade"], input: [5, 6] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 16), r(1, 7)];
  },
  code: [
    ["uống hết:   đã uống = số vỏ = số chai", "drink them all:   drunk = empties = bottles"],
    ["khi số vỏ ≥ giá đổi:", "while empties ≥ price:"],
    ["    số vỏ −= giá đổi,     giá đổi += 1", "    empties −= price,     price += 1"],
    ["    uống chai vừa đổi:   đã uống += 1,     số vỏ += 1", "    drink the new bottle:   drunk += 1,     empties += 1"],
    ["trả về đã uống", "return drunk"],
  ],

  record([B, X]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let e = B, x = X, answer = B; const T = [], sm = B <= 20; while (e >= x) { if (sm) T.push({ e0: e, x, e1: e - x + 1, d: answer + 1 }); e -= x; x++; answer++; e++; }
    push(0, [`${num(B)} chai đầy, đổi ${num(X)} vỏ lấy 1 chai`, `${numE(B)} full bottle${es(B)}, ${numE(X)} empt${X === 1 ? "y" : "ies"} buy 1`], ["Sau <b>mỗi lần đổi</b>, giá tăng thêm 1 vỏ. Uống được nhiều nhất bao nhiêu chai?", "After <b>each trade</b> the price rises by 1. How many bottles can we drink at most?"], { f: B, x: X });
    push(0, [`Uống được ${num(answer)} chai`, `We drink ${numE(answer)} bottle${es(answer)}`], [`${num(B)} chai có sẵn và ${num(answer - B)} chai đổi được.`, `${numE(B)} from the start and ${numE(answer - B)} from trades.`], { f: B, g: answer - B });
    push(1, ["Để dành vỏ có lợi hơn không?", "Is it better to save empties?"], ["Không. Giá chỉ phụ thuộc <b>số lần đã đổi</b>, chờ lâu không làm nó rẻ hơn.", "No. The price depends only on <b>the number of trades</b>; waiting does not lower it."], { f: B, x: X });
    push(2, ["Uống hết ngay từ đầu", "Drink everything at once"], [`Được <b>${num(B)}</b> vỏ chai.`, `That gives <b>${numE(B)}</b> empt${B === 1 ? "y" : "ies"}.`], { e: B, x: X, d: B, lines: [0] });
    T.forEach((t, z) => push(2, [`Lần đổi ${z + 1}: ${t.x} vỏ lấy 1 chai`, `Trade ${z + 1}: ${t.x} empt${t.x === 1 ? "y" : "ies"} for 1 bottle`], [`${t.e0} − ${t.x} + 1 = <b>${t.e1}</b> vỏ sau khi uống. Giá lên ${t.x + 1}.`, `${t.e0} − ${t.x} + 1 = <b>${t.e1}</b> empt${t.e1 === 1 ? "y" : "ies"} after drinking. The price is now ${t.x + 1}.`], { e: t.e0, tr: t.x, x: t.x, d: t.d, lines: [1, 2, 3] })); if (!sm) push(2, ["Đổi tới khi không đủ vỏ", "Trade until empties run out"], ["Giá tăng nên rất nhanh hết.", "The rising price ends it quickly."], { lines: [1, 2, 3] });
    push(2, [`Còn ${num(e)} vỏ, giá ${num(x)}: dừng`, `${numE(e)} left, price ${numE(x)}: stop`], ["Không đủ vỏ để đổi nữa.", "Not enough empties for another trade."], { e: sm ? e : undefined, x, d: answer, lines: [1] });
    end([`Uống được <b>${num(answer)}</b> chai.`, `<b>${numE(answer)}</b> bottle${es(answer)} in total.`], ["Giá tăng đều nên chỉ cỡ √(2n) lần đổi: <b>O(√n)</b>.", "The price keeps rising, so about √(2n) trades: <b>O(√n)</b>."], ["Trước khi mô phỏng, hãy hỏi: <b>chờ đợi có lợi gì không</b>?", "Before simulating, ask: <b>does waiting ever help</b>?"], { f: B, g: answer - B, lines: [4] });
    return { answer, steps, B, X, sm, bonus: answer - B };
  },

  draw(st, g, { B, X, sm, bonus, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều chai để vẽ)", "(too many bottles to draw)"]); else { const full = st.f != null, N = full ? st.f + (st.g || 0) : st.e, tr = st.tr || 0, per = 10, u = Math.min(30, (W - 10) / per), row = Math.ceil(Math.max(N, 1) / per); for (let i = 0; i < N; i++) { const r = Math.floor(i / per), cnt = Math.min(per, N - r * per), X0 = W / 2 + ((i % per) - (cnt - 1) / 2) * u, Y0 = y + 26 + r * 46, k = full ? (i < st.f ? "g0" : "g2!") : i < tr ? "red!" : ""; g.box("n" + i, X0, Y0 - 17, 8, 9, { t: "", r: 2, ...look(k) }); g.box("b" + i, X0, Y0, 19, 27, { t: "", r: 5, ...look(k) }); } y += row * 46; if (tr) { g.line("ar", W / 2, y + 2, W / 2, y + 20, { c: "g2", w: 3, arrow: true }); g.box("nn", W / 2, y + 26, 8, 9, { t: "", r: 2, ...look("g2!") }); g.box("nb", W / 2, y + 43, 19, 27, { t: "", r: 5, ...look("g2!") }); y += 62; } else y += 2; const L = []; if (st.d != null) L.push([`đã uống: ${st.d}`, `drunk: ${st.d}`]); if (!full) L.push([`số vỏ: ${st.e}`, `empties: ${st.e}`]); if (st.x != null) L.push([`giá: ${st.x}`, `price: ${st.x}`]); if (L.length) chips("z", L, (_, i) => (i === L.length - 1 && st.x != null ? "red" : st.d != null && !i ? "g2" : "g4"), { size: 13 }); }
    if (st.done) ans([`${answer} chai`, `${answer} bottle${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
