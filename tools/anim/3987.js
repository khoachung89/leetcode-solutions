const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3987, Minimum Total Cost to Process All Elements. Lay the work and the refills on the same ruler: the number of refills depends only on the total, so the whole cost is 1 + 2 + … + t with no simulation. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 4, 5], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], 4] },
    ex1: { name: ["Vừa đủ, khỏi nạp", "Just enough, no refill"], input: [[5], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 9)), r(2, 12)];
  },
  code: [
    ["S = tổng nums", "S = sum of nums"],
    ["t = ⌈S / k⌉ − 1        (số lần nạp thêm)", "t = ⌈S / k⌉ − 1        (number of refills)"],
    ["return (1 + 2 + … + t) = t · (t + 1) / 2   mod (10⁹ + 7)", "return (1 + 2 + … + t) = t · (t + 1) / 2   mod (10⁹ + 7)"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = A.reduce((s, v) => s + v, 0), t = Math.ceil(S / k) - 1, answer = Number(BigInt(t) * BigInt(t + 1) / 2n % 1000000007n), E = []; A.reduce((s, v, i) => (E[i] = s + v), 0);
    const need = E.map((e) => Math.max(0, Math.ceil(e / k) - 1)), sumT = (z, f) => (z < 1 ? "0" : z < 7 ? Array.from({ length: z }, (_, i) => i + 1).join(" + ") : `1 + 2 + … + ${f(z)}`), first = need.findIndex((v) => v > 0);
    push(0, ["Có sẵn k đơn vị, thiếu thì nạp thêm", "Start with k units, refill when short"], [`Có sẵn <b>${num(k)}</b> đơn vị. Mỗi phần tử tiêu tốn đúng giá trị của nó. Mỗi lần nạp cho thêm ${num(k)}.`, `We start with <b>${numE(k)}</b> unit${es(k)}. Each element uses up its own value. Each refill adds ${numE(k)}.`], { w: true });
    push(0, ["Lần nạp sau đắt hơn lần trước", "Each refill costs more than the last"], [`Lần 1 tốn 1, lần 2 tốn 2, cứ thế. Ít nhất phải tốn <b>${num(answer)}</b>.`, `The 1st costs 1, the 2nd costs 2, and so on. The least total cost is <b>${numE(answer)}</b>.`], { w: true, b: t });
    push(1, ["Mô phỏng từng lần nạp?", "Simulate every refill?"], ["Tổng có thể tới 10¹⁴ mà k có thể là 1: <b>một trăm nghìn tỉ</b> lần nạp.", "The total can reach 10¹⁴ with k = 1: <b>a hundred trillion</b> refills."], { w: true });
    push(1, ["Phải canh lúc nào nạp?", "Does the timing matter?"], [`Không. Dù nạp sớm hay muộn, nạp ${num(t)} lần luôn tốn <b>${sumT(t, num)}</b>. Chỉ có <b>số lần</b> là đáng kể.`, `No. Early or late, ${numE(t)} refill${es(t)} always cost${t === 1 ? "s" : ""} <b>${sumT(t, numE)}</b>. Only <b>how many</b> matters.`], { w: true });
    push(2, ["Đặt việc và tài nguyên lên cùng một thước", "Put work and units on one ruler"], [`Hàng trên là việc, tổng dài <b>${num(S)}</b>. Hàng dưới là các đợt tài nguyên, mỗi đợt dài ${num(k)}.`, `The top row is the work, <b>${numE(S)}</b> long in all. The bottom row is the supply, ${numE(k)} at a time.`], { w: true, b: 0, lines: [0] });
    if (t < 30) A.slice(0, 9).forEach((v, i) => { const was = i ? need[i - 1] : 0, more = need[i] - was; push(2, more ? [`Phần tử ${num(v)}: nạp thêm ${more} lần`, `Element ${numE(v)}: ${more} refill${es(more)}`] : [`Phần tử ${num(v)}: đủ dùng`, `Element ${numE(v)}: enough left`], more ? [`Tới đây cần ${num(E[i])}, mà mới có ${num(k * (was + 1))}. Nạp cho tới <b>${num(k * (need[i] + 1))}</b>.`, `Up to here we need ${numE(E[i])} but have only ${numE(k * (was + 1))}. Refill up to <b>${numE(k * (need[i] + 1))}</b>.`] : [`Tới đây cần ${num(E[i])}, đang có <b>${num(k * (was + 1))}</b>. Không phải nạp.`, `Up to here we need ${numE(E[i])} and have <b>${numE(k * (was + 1))}</b>. No refill.`], { w: true, i, b: need[i], lines: [1] }); });
    push(2, ["Chỉ tổng cuối cùng quyết định", "Only the final total decides"], [`Tổng cộng dồn chỉ tăng, nên cần đủ cho ${num(S)}: ⌈${num(S)} / ${num(k)}⌉ = ${num(t + 1)} đợt, bớt đợt có sẵn còn <b>${num(t)}</b> lần nạp.`, `Running totals only grow, so just cover ${numE(S)}: ⌈${numE(S)} / ${numE(k)}⌉ = ${numE(t + 1)}, minus the one we start with leaves <b>${numE(t)}</b> refill${es(t)}.`], { w: true, b: t, lines: [1] });
    push(2, ["Cộng chi phí", "Add up the cost"], [`${sumT(t, num)} = <b>${num(answer)}</b>.`, `${sumT(t, numE)} = <b>${numE(answer)}</b>.`], { w: true, b: t, f: true, lines: [2] });
    end([`Chi phí ít nhất là <b>${num(answer)}</b>.`, `The least cost is <b>${numE(answer)}</b>.`], ["Cộng mảng một lần rồi <b>một phép tính</b>.", "Sum the array once, then <b>one formula</b>."], ["Trước khi mô phỏng, hỏi xem kết quả <b>phụ thuộc vào cái gì</b>. Ở đây chỉ là tổng.", "Before simulating, ask <b>what the result depends on</b>. Here it is only the total."], { w: true, b: t, f: true, lines: [2] });
    return { answer, steps, A, k, S, E, t };
  },

  draw(st, g, { A, k, S, E, t, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const few = t < 30, span = few ? k * (t + 1) : S, x0 = 10, ww = W - 20, X = (v) => x0 + v / span * ww, h = 40;
    note("wn", ["việc, dài theo giá trị", "work, as long as its value"], { size: 13 }); const y1 = y + h / 2; A.forEach((v, i) => { const w = v / span * ww; g.box("a" + i, X(E[i] - v / 2), y1, Math.max(3, w - 3), h, { t: w > 17 ? v : undefined, size: Math.min(18, w * .7), bold: true, r: 5, ink: "ink", c: i === st.i ? "g0" : st.i !== undefined && i < st.i ? "g0" : "line", fill: st.i !== undefined && i <= st.i ? "tint" : "pane", on: i === st.i }); });
    y += h + 8; const y2 = y + 17;
    if (few) { for (let b = 0; b <= t; b++) { const w = k / span * ww, got = st.b !== undefined && b <= st.b; g.box("b" + b, X(k * (b + .5)), y2, Math.max(3, w - 3), 32, { t: got && w > 12 ? (b || (w > 50 ? ["có sẵn", "given"] : "0")) : undefined, size: Math.min(16, w * .6), bold: true, r: 5, c: got ? (b ? "g1" : "g2") : "line", ink: "ink", fill: got ? "tint" : "pane", dash: !got }); } if (st.i !== undefined) g.line("m", X(E[st.i]) - 1, y1 - h / 2 - 4, X(E[st.i]) - 1, y2 - 13, { c: "red", w: 3, layer: 2 }); }
    y = y2 + 24; note("bn", [`mỗi đợt ${k} đơn vị; số: giá của lần nạp`, `${k} units each; number: price of the refill`], { size: 13 });
    if (st.b !== undefined && few) chips("c", [[`đã nạp ${st.b} lần`, `${st.b} refill${st.b === 1 ? "" : "s"}`]], () => (st.b ? "g1" : ""));
    if (st.f) chips("f", [t < 1 ? "0" : t < 7 ? Array.from({ length: t }, (_, i) => i + 1).join(" + ") + (t > 1 ? " = " + answer : "") : `1 + … + ${t} = ${answer}`], () => "g3"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
