const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3982, Sum of Integers with Maximum Digit Range. Keep the largest digit range seen so far and the sum of the numbers that have it. A larger range starts the sum again; an equal range adds to it. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[231, 5724, 88, 350]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5724, 111, 350]] },
    ex1: { name: ["Chữ số 0 cũng tính", "Zeros count too"], input: [[90, 900]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => (r(0, 2) ? r(10, 999) : r(1000, 99999)))];
  },
  code: [
    "best, total = -1, 0",
    "for x in nums:",
    "    r = max(digits(x)) - min(digits(x))",
    "    if r > best:",
    "        best, total = r, x",
    "    elif r == best:",
    "        total += x",
    "return total",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = A.map((v) => String(v).split("").map(Number)), R = D.map((d) => Math.max(...d) - Math.min(...d)), S = []; let best = -1, total = 0, loose = 0; A.forEach((v, i) => { const k = R[i] > best ? 1 : R[i] === best ? 2 : 0; if (k) loose += v; if (k === 1) { best = R[i]; total = v; } else if (k === 2) total += v; S.push({ k, best, total }); });
    const answer = total, most = Math.max(...A.map((v) => { let lo = 9, hi = 0; for (let q = v; q; q = Math.floor(q / 10)) { lo = Math.min(lo, q % 10); hi = Math.max(hi, q % 10); } return hi - lo; })), win = A.filter((_, i) => R[i] === most); if (win.reduce((a, v) => a + v, 0) !== answer) throw new Error("recorded run differs from the two-pass way");
    const all = A.length;
    push(0, ["Biên độ = chữ số lớn nhất − nhỏ nhất", "Range = largest digit − smallest digit"], ["Tìm biên độ lớn nhất trong mảng, rồi <b>cộng mọi số</b> có biên độ đó.", "Find the largest range in the array, then <b>add up every number</b> that has it."], { k: 0 });
    push(0, [`Biên độ lớn nhất ${most}, tổng ${num(answer)}`, `The largest range is ${most}, the sum ${numE(answer)}`], [win.length > 1 ? `${win.slice(0, 9).map(num).join(" + ")} = <b>${num(answer)}</b>.` : `Chỉ có <b>${num(answer)}</b> đạt biên độ này.`, win.length > 1 ? `${win.slice(0, 9).map(numE).join(" + ")} = <b>${numE(answer)}</b>.` : `Only <b>${numE(answer)}</b> has this range.`], { k: all, res: 1 });
    push(1, ["Cứ bằng hoặc hơn kỷ lục là cộng?", "Add whenever it ties or beats the best?"], loose !== answer ? [`Được <b>${num(loose)}</b>, thừa ${num(loose - answer)}: những số cộng vào lúc đầu có biên độ <b>nhỏ hơn</b> kỷ lục sau này.`, `That gives <b>${numE(loose)}</b>, ${numE(loose - answer)} too much: numbers added early have a <b>smaller</b> range than the later best.`] : [`Lần này vẫn đúng, vì kỷ lục có ngay từ số đầu tiên. Kỷ lục mới xuất hiện muộn hơn thì tổng bị thừa.`, `It is right this time, as the first number already holds the best. If a better one came later, the sum would be too large.`], { k: all, loose, lose: loose !== answer });
    push(1, ["Kỷ lục mới thì bỏ tổng cũ", "A new best throws the old sum away"], ["Nhớ hai thứ: <b>biên độ lớn nhất</b> và <b>tổng</b>. Biên độ lớn hơn thì tổng bắt đầu lại từ số này; bằng thì cộng thêm.", "Remember two things: the <b>best range</b> and the <b>sum</b>. A larger range restarts the sum from this number; an equal one adds to it."], { k: 0 });
    A.forEach((v, i) => { const q = S[i], hi = Math.max(...D[i]), lo = Math.min(...D[i]), p = i ? S[i - 1] : { best: -1, total: 0 }; push(2, [`${num(v)}: ${hi} − ${lo} = ${R[i]}, ${["bỏ qua", "kỷ lục mới", "bằng kỷ lục"][q.k]}`, `${numE(v)}: ${hi} − ${lo} = ${R[i]}, ${["skip it", "a new best", "ties the best"][q.k]}`], [q.k === 1 ? `${i ? `${R[i]} > ${p.best}, bỏ tổng cũ ${num(p.total)}. ` : "Số đầu tiên. "}Tổng là <b>${num(v)}</b>.` : q.k ? `Cộng thêm: ${num(p.total)} + ${num(v)} = <b>${num(q.total)}</b>.` : `${R[i]} < ${p.best}, tổng giữ nguyên <b>${num(q.total)}</b>.`, q.k === 1 ? `${i ? `${R[i]} > ${p.best}, so drop the old sum ${numE(p.total)}. ` : "The first number. "}The sum is <b>${numE(v)}</b>.` : q.k ? `Add it: ${numE(p.total)} + ${numE(v)} = <b>${numE(q.total)}</b>.` : `${R[i]} < ${p.best}, so the sum stays <b>${numE(q.total)}</b>.`], { k: i + 1, now: 1, s: q, lines: [[1, 2], [1, 2, 3, 4], [1, 2, 5, 6]][q.k] }); });
    end([`Tổng cần tìm: <b>${num(answer)}</b>.`, `The sum asked for: <b>${numE(answer)}</b>.`], ["Mỗi số có tối đa 6 chữ số, đi qua mảng một lần: <b>O(n)</b>, bộ nhớ O(1).", "Each number has at most 6 digits, and one pass is enough: <b>O(n)</b>, O(1) memory."], ["Cần gom mọi phần tử đạt lớn nhất trong <b>một lượt</b>: hơn thì làm lại từ đầu, bằng thì gom thêm.", "To collect everything that ties for the maximum in <b>one pass</b>: greater restarts, equal adds."], { k: all, res: 1, lines: [7] });
    return { answer, steps, A, D, R, S, most };
  },

  draw(st, g, { A, D, R, S, most, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = (v) => [String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."), String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",")], len = Math.max(...D.map((d) => d.length)), c = Math.min(34, (W - 118) / len), tw = len * c + 100, x0 = (W - tw) / 2 + len * c, h = 40;
    g.text("hr", x0 + 54, 12, ["biên độ", "range"], { size: 13.5 }); y = 24;
    D.forEach((d, i) => {
      const on = i < st.k, now = st.now && i === st.k - 1, hi = d.indexOf(Math.max(...d)), lo = d.lastIndexOf(Math.min(...d)), win = st.res && R[i] === most, out = st.res && !win || st.s && on && !now && R[i] < st.s.best, keep = st.s && on && !now && R[i] === st.s.best, added = st.loose !== undefined && S[i].k, extra = st.lose && added && R[i] < most, tone = extra ? "red" : added || win || keep ? "g2" : now ? "g1" : "g0", yy = y + h / 2;
      d.forEach((v, j) => g.box(`d${i}_${j}`, x0 - (d.length - j - .5) * c, yy, c - 4, 32, { t: v, size: 18, bold: true, r: 5, c: out ? "line" : tone, fill: now && (j === hi || j === lo) ? "solid" : "tint", ink: now && (j === hi || j === lo) ? undefined : "ink", dim: out }));
      if (on) g.text("r" + i, x0 + 54, yy, `${d[hi]} − ${d[lo]} = ${R[i]}`, { size: 16, bold: true, c: out ? "soft" : tone });
      y += h;
    });
    y += 8;
    if (st.s) { const v = L(st.s.total); chips("st", [[`biên độ lớn nhất: ${st.s.best}`, `best range: ${st.s.best}`], [`tổng: ${v[0]}`, `sum: ${v[1]}`]], (q, i) => (i ? "g2#" : "g2"), { h: 32 }); }
    if (st.loose !== undefined) { const v = L(st.loose); note("lo", [`tổng: ${v[0]}`, `sum: ${v[1]}`], { size: 17, bold: true, c: st.lose ? "red" : "g2" }); }
    if (st.done) ans(L(answer));
    g.text("floor", 0, y, "");
  },
};
