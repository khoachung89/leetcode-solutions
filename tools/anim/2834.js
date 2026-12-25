const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2834, Find the Minimum Possible Sum of a Beautiful Array. Numbers below the target come in forbidden pairs, drawn as nested arcs; keep the smaller of each. Then continue from the target itself upward. Both parts are runs of consecutive numbers, so formulas replace the loop. Viewers play, pause, step or scrub, switch language, change speed and try random small n and target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 3] },
    ex1: { name: ["Đủ số nhỏ, không cần vượt đích", "Small numbers are enough"], input: [3, 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 7), r(1, 9)];
  },
  code: [
    ["m = min(n,   đích / 2 làm tròn xuống)          (lấy 1, 2, …, m)", "m = min(n,   target / 2 rounded down)          (take 1, 2, …, m)"],
    ["còn = n − m          (lấy tiếp đích, đích + 1, …)", "rest = n − m          (go on with target, target + 1, …)"],
    ["tổng = m(m + 1) / 2   +   còn × đích   +   còn(còn − 1) / 2", "total = m(m + 1) / 2   +   rest × target   +   rest(rest − 1) / 2"],
    ["trả về tổng mod 1.000.000.007", "return total mod 1,000,000,007"],
  ],

  record([n, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const h = Math.floor(t / 2), m = Math.min(n, h), q = n - m, B = BigInt, big = (B(m) * B(m + 1)) / 2n + B(q) * B(t) + (B(q) * B(q - 1)) / 2n, answer = Number(big % 1000000007n), top = Math.max(t - 1, q ? t + q - 1 : m), sm = top <= 14, A = [...Array.from({ length: Math.min(m, 20) }, (_, i) => i + 1), ...Array.from({ length: Math.min(q, 20) }, (_, i) => t + i)], s1 = (B(m) * B(m + 1)) / 2n, s2 = big - s1, f = (v) => v.toString().replace(/\B(?=(\d{3})+$)/g, "."), fe = (v) => v.toString().replace(/\B(?=(\d{3})+$)/g, ",");
    push(0, [`${num(n)} số khác nhau, không cặp nào cộng ra ${num(t)}`, `${numE(n)} different number${es(n)}, no two adding to ${numE(t)}`], ["Các số nguyên dương. Tìm <b>tổng nhỏ nhất</b>.", "All positive integers. Find the <b>smallest total</b>."], {});
    push(0, [`Tổng nhỏ nhất là ${num(answer)}`, `The smallest total is ${numE(answer)}`], sm ? [`Chọn <b>${A.join(", ")}</b>.`, `Take <b>${A.join(", ")}</b>.`] : ["Lấy phần dư khi chia 1.000.000.007.", "Taken modulo 1,000,000,007."], { S: A });
    push(1, ["Chọn từng số một?", "Pick the numbers one by one?"], ["n tới <b>1.000.000.000</b>: cần công thức, không phải vòng lặp.", "n reaches <b>1,000,000,000</b>: we need a formula, not a loop."], {});
    push(2, h && t > 2 ? [`Các cặp cấm cộng ra ${num(t)}`, `Forbidden pairs adding to ${numE(t)}`] : ["Không có cặp cấm nào", "There are no forbidden pairs"], h && t > 2 ? [`Mỗi số x dưới ${num(t)} có bạn là ${num(t)} − x. Mỗi cặp chỉ giữ được <b>một</b>: giữ số nhỏ.`, `Each x below ${numE(t)} has the partner ${numE(t)} − x. A pair keeps only <b>one</b>: the smaller.`] : ["Hai số dương khác nhau không thể cộng ra số bé như vậy.", "Two different positive numbers cannot add to so little."], { arc: true, lines: [0] });
    push(2, [`Lấy ${m ? (m > 1 ? `1 … ${num(m)}` : "số 1") : "0 số nhỏ"}`, `Take ${m ? (m > 1 ? `1 … ${numE(m)}` : "the number 1") : "no small number"}`], [`min(${num(n)}, ${num(h)}) = <b>${num(m)}</b> số, tổng <b>${f(s1)}</b>.`, `min(${numE(n)}, ${numE(h)}) = <b>${numE(m)}</b> number${es(m)}, total <b>${fe(s1)}</b>.`], { arc: true, S: A.slice(0, m), lines: [0] });
    push(2, q ? [`Còn ${num(q)} số: đi tiếp từ ${num(t)}`, `${numE(q)} more: continue from ${numE(t)}`] : ["Đã đủ số", "That is enough"], q ? [`Từ ${num(t)} trở lên <b>không còn cặp cấm</b>. Thêm tổng <b>${f(s2)}</b>.`, `From ${numE(t)} up there are <b>no forbidden pairs</b>. This adds <b>${fe(s2)}</b>.`] : ["Không cần số nào lớn hơn.", "No larger numbers are needed."], { arc: true, S: A, lines: q ? [1, 2] : [1] });
    push(2, ["Cộng hai dãy liên tiếp", "Add the two runs"], [`${f(s1)} + ${f(s2)} = <b>${f(big)}</b>. Tổng có thể rất lớn, cần số nguyên 64 bit.`, `${fe(s1)} + ${fe(s2)} = <b>${fe(big)}</b>. The total may be huge and needs 64-bit integers.`], { S: A, lines: [2, 3] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest total: <b>${numE(answer)}</b>.`], ["Chỉ vài phép tính: <b>O(1)</b>.", "Just a few operations: <b>O(1)</b>."], ["Lựa chọn tạo thành các <b>dãy liên tiếp</b>? Dùng công thức tổng cấp số cộng.", "The choice forms <b>consecutive runs</b>? Use the arithmetic sum formula."], { S: A, lines: [3] });
    return { answer, steps, n, t, sm, top, m, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, t, sm, top, m, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { y += 66; const Y0 = y, C = cells("a", Array.from({ length: Math.max(top, 3) }, (_, i) => i + 1), (v) => (st.S ? (st.S.includes(v) ? (v >= t ? "g3!" : "g2!") : v < t && st.S.includes(t - v) ? "red~" : "-") : v === t ? "g1" : ""), { max: 42, idx: false }); if (st.arc) for (let x = 1; 2 * x < t; x++) { const d = C.X(t - x - 1) - C.X(x - 1); g.line("p" + x, C.X(x - 1), Y0 - 2, C.X(t - x - 1), Y0 - 2, { c: "red", w: 1.8, dash: true, bend: Math.min(58, 10 + d * 0.24) }); } if (st.S) note("nn", ["lục: phần nhỏ; tím: từ đích trở lên; đỏ: bị cấm", "green: small part; purple: from target up; red: banned"], { size: 12 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
