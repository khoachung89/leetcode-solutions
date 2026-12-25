const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3947, Maximum Number of Items From Sale II. Each kind of item offers a limited number of doubles, one paid copy plus one gift, and then endless plain copies; buy the cheap doubles first and fill the rest with the cheapest plain one. Viewers play, pause, step or scrub, switch language, change speed and try random shops.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 5], [2, 4], [3, 8], [2, 9], [4, 3]], 19] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 6], [2, 4], [3, 5]], 19] },
    ex1: { name: ["Mua đôi xong vẫn dư tiền", "Money left after the doubles"], input: [[[1, 1], [1, 1], [1, 1]], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(n, () => [r(1, n), r(1, 12)]), r(1, 45)];
  },
  code: [
    ["đôi[i] = số loại khác có hệ số là bội của hệ số i", "doubles[i] = how many other kinds have a factor divisible by factor i"],
    ["m = giá rẻ nhất        (mua lẻ)", "m = the lowest price        (plain copies)"],
    ["giữ các loại có đôi[i] > 0 và giá < 2m,  sắp theo giá", "keep the kinds with doubles[i] > 0 and price < 2m,  sort by price"],
    ["với mỗi loại:   mua nhiều đôi nhất có thể        (mỗi đôi được 2 món)", "for each kind:   buy as many doubles as possible        (each brings 2 items)"],
    ["nếu mua hết mọi đôi:   thêm ⌊tiền dư / m⌋ món lẻ", "if every double was bought:   add ⌊money left / m⌋ plain copies"],
    ["ngược lại:   thêm 1 món lẻ nếu tiền dư ≥ m", "otherwise:   add 1 plain copy if money left ≥ m"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mf = Math.max(...A.map((t) => t[0])), cnt = Array(mf + 1).fill(0); A.forEach(([f]) => cnt[f]++); const D = A.map(([f]) => { let s = -1; for (let x = f; x <= mf; x += f) s += cnt[x]; return s; }), m = Math.min(...A.map((t) => t[1])), im = A.findIndex((t) => t[1] === m);
    const G = A.map((t, i) => i).filter((i) => D[i] > 0 && A[i][1] < 2 * m).sort((x, y) => A[x][1] - A[y][1] || D[x] - D[y]); let rem = B, dbl = 0, all = true; const log = []; for (const i of G) { const p = A[i][1], t = Math.min(D[i], Math.floor(rem / p)); dbl += t; rem -= t * p; log.push({ i, t, rem, dbl, short: t < D[i] }); if (t < D[i]) { all = false; break; } }
    const plain = all ? Math.floor(rem / m) : rem >= m ? 1 : 0, answer = 2 * dbl + plain, naive = Math.floor(B / m), e = D.findIndex((d) => d > 0), use = A.map((_, i) => G.includes(i)), dear = A.findIndex((t, i) => D[i] > 0 && t[1] >= 2 * m);
    push(0, ["Mua một món, được tặng một món khác", "Buy one, get a different one free"], [e >= 0 ? `Mua loại ${e + 1} (hệ số ${A[e][0]}) thì được tặng một loại khác có hệ số là <b>bội của ${A[e][0]}</b>. Mỗi cặp loại chỉ dùng một lần.` : "Mua một loại thì được tặng một loại khác có hệ số là <b>bội</b> của nó. Ở đây không có cặp nào như vậy.", e >= 0 ? `Buying kind ${e + 1} (factor ${A[e][0]}) gives a free one of another kind whose factor is <b>a multiple of ${A[e][0]}</b>. Each pair works once.` : "Buying a kind gives a free one whose factor is <b>a multiple</b> of it. No such pair exists here."], { b: true });
    push(0, ["Mang về nhiều món nhất", "Take home as many as possible"], [`Với ${num(B)} đồng, nhiều nhất là <b>${num(answer)}</b> món.`, `With ${numE(B)} to spend, the most is <b>${numE(answer)}</b> item${es(answer)}.`], { b: true });
    push(1, ["Cứ mua món rẻ nhất?", "Just buy the cheapest?"], naive < answer ? [`Toàn món giá ${num(m)} thì chỉ được <b>${num(naive)}</b> món, chưa tính quà. Còn kém ${num(answer)}.`, `Only copies at ${numE(m)} give <b>${numE(naive)}</b> before gifts. Short of ${numE(answer)}.`] : ["Ở đây vậy là đủ, nhưng thường thì món đắt hơn một chút mà <b>kèm quà</b> sẽ lợi hơn.", "That is enough here, but a slightly dearer item <b>with a gift</b> is usually better."], { b: true });
    push(1, ["Quy hoạch động theo số tiền?", "A knapsack over the budget?"], ["Ngân sách có thể tới <b>một tỉ</b>, bảng lớn như vậy không chạy nổi.", "The budget can be <b>one billion</b>, far too large a table."], { b: true });
    push(2, ["Đếm số lần được quà của mỗi loại", "Count each kind's gifts"], [`Mỗi loại có vài lần mua <b>đôi</b> (1 trả tiền + 1 quà), sau đó chỉ còn mua lẻ. Số đôi: ${D.slice(0, 8).join(", ")}.`, `Each kind has a few <b>doubles</b> (1 paid + 1 free), then only plain copies. Doubles: ${D.slice(0, 8).join(", ")}.`], { d: true, b: true, lines: [0] });
    push(2, ["Mua lẻ thì chọn loại rẻ nhất", "Plain copies: take the cheapest kind"], [`Một món lẻ giá <b>${num(m)}</b>. Vậy hai món tốn ${num(2 * m)}, và mua đôi chỉ đáng khi giá <b>dưới ${num(2 * m)}</b>.`, `A plain copy costs <b>${numE(m)}</b>, so two items cost ${numE(2 * m)}. A double pays off only <b>below ${numE(2 * m)}</b>.`], { d: true, m: true, b: true, lines: [1] });
    push(2, ["Giữ lại các loại mua đôi có lợi", "Keep the worthwhile doubles"], G.length ? [`Còn loại ${G.map((i) => i + 1).join(", ")}, xếp theo giá.${dear >= 0 ? ` Loại ${dear + 1} giá ${num(A[dear][1])} bị bỏ.` : ""}`, `Kind${es(G.length)} ${G.map((i) => i + 1).join(", ")} remain${G.length === 1 ? "s" : ""}, in order of price.${dear >= 0 ? ` Kind ${dear + 1} at ${numE(A[dear][1])} is dropped.` : ""}`] : ["Không loại nào mua đôi có lợi, nên <b>chỉ mua lẻ</b>.", "No double is worthwhile, so <b>buy plain copies only</b>."], { d: true, m: true, u: true, b: true, lines: [2] });
    log.slice(0, 6).forEach((l, q) => push(2, [`Loại ${l.i + 1}: mua ${num(l.t)} đôi`, `Kind ${l.i + 1}: ${numE(l.t)} double${es(l.t)}`], [`${num(l.t)} × ${num(A[l.i][1])} = ${num(l.t * A[l.i][1])}, được ${num(2 * l.t)} món. Còn <b>${num(l.rem)}</b> đồng${l.short ? ", không đủ mua hết đôi" : ""}.`, `${numE(l.t)} × ${numE(A[l.i][1])} = ${numE(l.t * A[l.i][1])}, bringing ${numE(2 * l.t)} items. <b>${numE(l.rem)}</b> left${l.short ? ", not enough for all its doubles" : ""}.`], { d: true, m: true, u: true, cur: l.i, bought: log.slice(0, q + 1).map((x) => x.i), rem: l.rem, got: 2 * l.dbl, lines: [3] }));
    push(2, ["Tiền dư mua lẻ", "Spend the rest on plain copies"], [plain ? `Còn ${num(rem)} đồng, mua thêm <b>${num(plain)}</b> món giá ${num(m)}. Tổng ${num(answer)} món.` : `Còn ${num(rem)} đồng, <b>không đủ</b> mua món giá ${num(m)}. Tổng ${num(answer)} món.`, plain ? `${numE(rem)} left buys <b>${numE(plain)}</b> more at ${numE(m)}. ${numE(answer)} item${es(answer)} in all.` : `${numE(rem)} left is <b>not enough</b> for one at ${numE(m)}. ${numE(answer)} item${es(answer)} in all.`], { d: true, m: true, u: true, cur: im, bought: log.map((x) => x.i), rem: rem - plain * m, got: answer, lines: [all ? 4 : 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> món.`, `The most is <b>${numE(answer)}</b> item${es(answer)}.`], ["Đếm bội của mọi hệ số: khoảng <b>1,2 triệu</b> bước với 100.000 loại.", "Counting multiples of every factor: about <b>1.2 million</b> steps for 100,000 kinds."], ["Đổi luật rắc rối thành <b>giá của từng món đáng giá 1 hay 2</b>, rồi mua cái rẻ trước.", "Turn a fussy rule into <b>prices for items worth 1 or 2</b>, then buy the cheap ones first."], { d: true, m: true, u: true, bought: log.map((x) => x.i), lines: [all ? 4 : 5] });
    return { answer, steps, A, B, D, m, im, use, n };
  },

  draw(st, g, { A, B, D, m, im, use, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rows = [A.map((t) => t[0]), A.map((t) => t[1])], side = [["hệ số", "factor"], ["giá", "price"]]; if (st.d) { rows.push(D); side.push(["số đôi", "doubles"]); }
    const bt = (j) => st.bought && st.bought.includes(j); table("t", rows, (v, i, j) => { const o = j === st.cur ? "!" : ""; if (st.u && !use[j] && !(st.m && j === im)) return "-"; if (i === 1 && st.m && j === im) return "g1" + o; if (bt(j)) return "g2" + o; if (i === 2) return D[j] ? "g0" + o : o; return st.u && use[j] ? "g0" + o : o; }, { top: A.map((_, i) => [`loại ${i + 1}`, `kind ${i + 1}`]), side, sw: 54, max: 58, h: 38 });
    if (st.m) note("mn", [`cam: rẻ nhất, mua lẻ giá ${m}`, `orange: the cheapest, plain copies at ${m}`], { size: 13 }); if (st.u) note("un", ["mờ: mua đôi không lợi", "faded: doubles not worthwhile"], { size: 13 });
    if (st.b) chips("b", [[`ngân sách ${B}`, `budget ${B}`]], () => "g3"); if (st.rem !== undefined) chips("r", [[`còn ${st.rem} đồng`, `${st.rem} left`], [`đã có ${st.got} món`, `${st.got} item${st.got === 1 ? "" : "s"}`]], (v, i) => (i ? "g2" : "g3"));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
