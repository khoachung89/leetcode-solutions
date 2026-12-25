const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3752, Lexicographically Smallest Negated Permutation that Sums to Target. Flipping a sign lowers the sum by twice the number, so the negated numbers must add up to half the surplus. Take them greedily from the largest, then list everything in increasing order. Viewers play, pause, step or scrub, switch language, change speed and try random n and target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 0] },
    ex1: { name: ["Lệch lẻ thì không được", "An odd surplus is impossible"], input: [4, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 8), S = n * (n + 1) / 2; return [n, r(0, 4) ? S - 2 * r(0, S) : r(-S - 2, S + 2)];
  },
  code: [
    ["S = n · (n + 1) / 2,   dư = S − target", "S = n · (n + 1) / 2,   diff = S − target"],
    ["nếu dư < 0  hoặc  dư > 2S  hoặc  dư lẻ:   return [ ]", "if diff < 0  or  diff > 2S  or  diff is odd:   return [ ]"],
    ["cần = dư / 2", "rem = diff / 2"],
    ["với v = n → 1:", "for v = n → 1:"],
    ["    nếu v ≤ cần:   đổi v thành −v,   cần −= v", "    if v ≤ rem:   turn v into −v,   rem −= v"],
    ["return các số âm rồi các số dương,  sắp tăng dần", "return negatives then positives,  in increasing order"],
  ],

  record([n, tg]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = n * (n + 1) / 2, df = S - tg, bad = df < 0 || df > 2 * S || Math.abs(df) % 2 === 1; let rem = bad ? 0 : df / 2; const need = rem, neg = [], L = []; if (!bad) for (let v = n; v >= 1; v--) { const tk = rem > 0 && v <= rem, was = rem; if (tk) { neg.push(v); rem -= v; } L.length < 30 && L.push({ v, tk, was, rem, neg: [...neg] }); } const isN = new Set(neg), answer = bad ? [] : [...neg.map((v) => -v), ...Array.from({ length: n }, (_, i) => i + 1).filter((v) => !isN.has(v))], show = (A) => A.slice(0, 9).map((v) => String(v).replace("-", "−")).join(", ") + (A.length > 9 ? ", …" : "");
    push(0, [`Các số 1 đến ${num(n)}, tự chọn dấu`, `Numbers 1 to ${numE(n)}, signs of your choice`], [`Tổng phải bằng <b>${num(tg)}</b>. Trong các cách, lấy mảng <b>nhỏ nhất theo thứ tự từ điển</b>.`, `The sum must be <b>${numE(tg)}</b>. Among all ways take the <b>lexicographically smallest</b> array.`], { ng: [] });
    push(0, bad ? ["Không làm được: [ ]", "Impossible: [ ]"] : ["Mảng nhỏ nhất", "The smallest array"], bad ? ["Không có cách đặt dấu nào đạt tổng này.", "No choice of signs reaches this sum."] : [`<b>[${show(answer)}]</b>`, `<b>[${show(answer)}]</b>`], { ng: bad ? [] : neg, res: !bad });
    push(1, ["Thử mọi cách đặt dấu?", "Try all signs?"], ["Có <b>2ⁿ</b> cách, chưa kể thứ tự.", "There are <b>2ⁿ</b> ways, before even ordering them."], { ng: [] });
    push(1, ["Thứ tự thì sao?", "What about the order?"], ["Đã chọn xong dấu thì <b>sắp tăng dần</b> luôn là nhỏ nhất. Chỉ còn việc chọn số nào mang dấu âm.", "Once signs are set, <b>increasing order</b> is always smallest. Only the choice of negatives remains."], { ng: [] });
    push(2, [`Tất cả dương: tổng ${num(S)}`, `All positive: sum ${numE(S)}`], [`Phải giảm đi ${num(S)} − ${tg < 0 ? `(${num(tg)})` : num(tg)} = <b>${num(df)}</b>.`, `It must drop by ${numE(S)} − ${tg < 0 ? `(${numE(tg)})` : numE(tg)} = <b>${numE(df)}</b>.`], { ng: [], lines: [0] });
    if (bad) push(2, ["Kiểm tra: không thể", "Check: impossible"], df < 0 ? ["Phải giảm một lượng âm: tổng <b>đã là lớn nhất</b> rồi.", "The drop is negative: the sum is <b>already the largest</b>."] : df > 2 * S ? [`Giảm nhiều nhất là ${num(2 * S)}, khi mọi số đều âm. <b>Vẫn chưa đủ</b>.`, `The largest drop is ${numE(2 * S)}, with everything negative. <b>Still not enough</b>.`] : ["Mỗi lần đổi dấu làm tổng giảm một số <b>chẵn</b>, mà lượng cần giảm lại <b>lẻ</b>.", "Every flip lowers the sum by an <b>even</b> amount, but the drop is <b>odd</b>."], { ng: [], lines: [1] });
    else { push(2, ["Đổi v thành −v làm tổng giảm 2v", "Turning v into −v lowers the sum by 2v"], [`Vậy các số bị đổi dấu phải có tổng ${num(df)} / 2 = <b>${num(need)}</b>.`, `So the negated numbers must add up to ${numE(df)} / 2 = <b>${numE(need)}</b>.`], { ng: [], nd: num(need), lines: [1, 2] });
    if (need) { push(2, ["Muốn số đầu nhỏ nhất có thể", "Make the first number as small as possible"], ["Nên ưu tiên đổi dấu <b>số lớn nhất</b> trước.", "So negate <b>the largest</b> numbers first."], { ng: [], nd: num(need), lines: [3] }); for (const q of L.slice(0, 12)) { push(2, [`v = ${num(q.v)}: ${q.tk ? "đổi dấu" : "bỏ qua"}`, `v = ${numE(q.v)}: ${q.tk ? "negate" : "skip"}`], q.tk ? [`${num(q.v)} ≤ ${num(q.was)}. Còn cần ${num(q.was)} − ${num(q.v)} = <b>${num(q.rem)}</b>.`, `${numE(q.v)} ≤ ${numE(q.was)}. Still needed: ${numE(q.was)} − ${numE(q.v)} = <b>${numE(q.rem)}</b>.`] : [`${num(q.v)} > ${num(q.was)}, <b>lấy thì quá</b>.`, `${numE(q.v)} > ${numE(q.was)}: <b>too much</b>.`], { ng: q.neg, at: q.v, nd: num(q.rem), lines: q.tk ? [3, 4] : [3] }); if (!q.rem) break; }
    push(2, ["Vì sao không bao giờ kẹt?", "Why does it never get stuck?"], ["Từ các số 1 đến v ghép được <b>mọi tổng</b> từ 0 đến v(v+1)/2, nên phần còn lại luôn bù được.", "Numbers 1 to v can form <b>every sum</b> from 0 to v(v+1)/2, so the rest can always be made up."], { ng: neg, nd: "0", lines: [4] }); }
    else push(2, ["Không cần đổi dấu số nào", "Nothing needs a flip"], ["Tổng đã đúng.", "The sum is right already."], { ng: [], nd: "0", lines: [3] });
    push(2, ["Sắp tăng dần", "List in increasing order"], ["Các số âm đứng trước, <b>số lớn nhất đứng đầu</b>, rồi tới các số dương.", "Negatives first, <b>the largest one leading</b>, then the positives."], { ng: neg, res: true, lines: [5] }); }
    end([bad ? "Trả về mảng rỗng <b>[ ]</b>." : `<b>[${show(answer)}]</b>`, bad ? "Return the empty array <b>[ ]</b>." : `<b>[${show(answer)}]</b>`], ["Đi một lượt từ n xuống 1: <b>thời gian tuyến tính</b>.", "One walk from n down to 1: <b>linear time</b>."], ["Đổi dấu để đạt tổng? Quy về <b>chọn tập có tổng cho trước</b>.", "Signs to hit a sum? Turn it into <b>a subset with a given sum</b>."], { ng: neg, res: !bad, lines: [bad ? 1 : 5] });
    return { answer, steps, n, S, tg };
  },

  draw(st, g, { n, S, tg, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), ng = new Set(st.ng), V = Array.from({ length: Math.min(n, 9) }, (_, i) => Math.min(n, 9) - i), sum = V.reduce((a, v) => a + (ng.has(v) ? -v : v), 0);
    chips("k", [`target = ${M(tg)}`], () => "g3", { size: 14 }); note("vn", ["các số từ n xuống 1 (đỏ: mang dấu âm)", "numbers from n down to 1 (red: negated)"], { size: 13 });
    const mx = V[0], c = Math.min(46, (W - 8) / V.length), H = 78, base = y + H + 4, X = (i) => W / 2 + (i - (V.length - 1) / 2) * c; V.forEach((v, i) => { const h = 8 + (H - 8) * v / mx, a = ng.has(v); g.box("b" + i, X(i), base - h / 2, c - 8, h, { r: 4, ...look((a ? "red" : st.at != null && v > st.at ? "" : "g0") + (v === st.at ? "!" : "")) }); g.text("v" + i, X(i), base + 14, (a ? "−" : "") + v, { size: 16, bold: true, c: a ? "red" : "ink" }); }); y = base + 28;
    if (st.nd != null && !st.done) chips("s", [[`tổng = ${M(sum)}`, `sum = ${M(sum)}`], [`còn cần đổi: ${st.nd}`, `still to negate: ${st.nd}`]], (v, i) => (i ? (st.nd === "0" ? "g2" : "g1") : "g0")); else if (!st.done && !st.res) chips("s", [[`tổng = ${M(sum)}`, `sum = ${M(sum)}`]], () => (sum === tg ? "g2" : "g0"));
    if (st.res) { note("rn", ["kết quả, sắp tăng dần", "the result, in increasing order"], { size: 13 }); cells("z", answer.slice(0, 9).map(M), (v, i) => (answer[i] < 0 ? "red" : "g0"), { max: 44, h: 34, idx: false }); } if (st.done) ans(answer.length ? "[" + answer.slice(0, 9).map(M).join(", ") + "]" : "[ ]");
    g.text("floor", 0, y, "");
  },
};
