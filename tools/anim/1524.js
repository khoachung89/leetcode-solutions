const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1524, Number of Sub-arrays With Odd Sum. A stretch has an odd sum exactly when the running sums at its two ends differ in parity. So each new running sum pairs up with every earlier one of the other kind. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 4, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 5]] },
    ex1: { name: ["Toàn số chẵn", "All even"], input: [[2, 4, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    ["chẵn = 1,     lẻ = 0,     đếm = 0          (tổng rỗng là 0, chẵn)", "even = 1,     odd = 0,     count = 0          (the empty sum is 0, even)"],
    ["với mỗi số x:     dồn + x", "for each number x:     running + x"],
    ["    dồn lẻ:     đếm + chẵn,     lẻ + 1", "    running is odd:     count + even,     odd + 1"],
    ["    dồn chẵn:     đếm + lẻ,     chẵn + 1", "    running is even:     count + odd,     even + 1"],
    ["trả về đếm mod 1.000.000.007", "return count mod 1,000,000,007"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, F = [0], T = [], sm = n <= 8; let e = 1, o = 0, tot = 0, p = 0; A.forEach((x, i) => { p += x; F.push(p); const odd = p % 2, add = odd ? e : o; tot += add; if (sm) T.push({ i, x, p, odd, add, e, o, tot }); if (odd) o++; else e++; }); const answer = tot % 1000000007, ods = A.filter((x) => x % 2).length;
    push(0, ["Đoạn có tổng lẻ", "Stretches with an odd sum"], ["Có mấy <b>đoạn liền nhau</b> mà tổng các số là số lẻ?", "How many <b>consecutive stretches</b> have an odd sum?"], { k: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} stretch${answer === 1 ? "" : "es"}`], answer ? [`Trong ${num((n * (n + 1)) / 2)} đoạn tất cả${tot > answer ? ", lấy dư theo 1.000.000.007" : ""}.`, `Out of ${numE((n * (n + 1)) / 2)} in total${tot > answer ? ", taken mod 1,000,000,007" : ""}.`] : ["Toàn số chẵn thì tổng nào cũng chẵn.", "With only even numbers every sum is even."], { k: 0 });
    push(1, ["Cộng từng đoạn một?", "Add up each stretch?"], ["Mảng 100.000 số có khoảng <b>5 tỉ</b> đoạn. Cộng hết thì quá lâu.", "An array of 100,000 numbers has about <b>5 billion</b> stretches. Far too many to add up."], { k: 0 });
    push(2, ["Nhìn tổng cộng dồn ở hai đầu", "Look at the running sums at both ends"], ["Tổng một đoạn = dồn ở cuối − dồn ở đầu. Hiệu là lẻ khi <b>một bên chẵn, một bên lẻ</b>. Chỉ cần nhớ chẵn hay lẻ.", "A stretch's sum = running sum at its end − at its start. That is odd when <b>one is even and the other odd</b>. Parity is all that matters."], { k: 1, e: 1, o: 0, t: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.odd ? [`Dồn ${t.p}, lẻ: ghép với ${t.e} tổng chẵn`, `Running ${t.p}, odd: pairs with ${t.e} even`] : [`Dồn ${t.p}, chẵn: ghép với ${t.o} tổng lẻ`, `Running ${t.p}, even: pairs with ${t.o} odd`], t.add ? [`Mỗi đường cong là một đoạn kết thúc ở số ${t.x} có tổng lẻ: thêm <b>${t.add}</b>.`, `Each curve is a stretch ending at this ${t.x} with an odd sum: <b>${t.add}</b> more.`] : ["Chưa có tổng nào khác loại, không thêm đoạn nào.", "None of the other kind yet, nothing to add."], { k: t.i + 2, now: t.i + 1, e: t.e + (t.odd ? 0 : 1), o: t.o + (t.odd ? 1 : 0), t: t.tot, lines: t.odd ? [1, 2] : [1, 3] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Mỗi số chỉ sửa hai bộ đếm.", "Each number updates two counters."], { k: 0, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Một lượt, hai bộ đếm: <b>O(n)</b>.", "One pass, two counters: <b>O(n)</b>."], ["Hỏi tính chất của <b>tổng đoạn</b>? Chuyển thành hỏi về <b>hai tổng cộng dồn</b>.", "A question about <b>stretch sums</b>? Turn it into one about <b>two running sums</b>."], { k: n + 1, e, o, t: tot, lines: [4] });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, F, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(52, (W - 44) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, P = (j) => x0 + j * u, y0 = y + 22, y1 = y0 + 50; A.forEach((v, i) => g.box("a" + i, X(i), y0, u - 9, 36, { t: String(v), size: 17, bold: true, r: 7, c: "line", fill: "pane", on: st.now === i + 1 })); y = y0 + 26; if (st.k) { F.forEach((v, j) => { const sh = j < st.k, od = v % 2; g.box("f" + j, P(j), y1, Math.min(34, u - 6), 30, { t: sh ? String(v) : "", size: 14.5, bold: true, r: 9, c: sh ? (od ? "g1" : "g0") : "line", fill: sh ? "tint" : "pane", dash: !sh, on: st.now === j }); }); if (st.now) for (let j = 0; j < st.now; j++) if (F[j] % 2 !== F[st.now] % 2) g.line("ar" + j, P(j), y1 + 18, P(st.now), y1 + 18, { c: "g2", w: 2.6, bend: -(12 + (st.now - j) * 34 / n) }); y = y1 + 20 + 50; chips("kc", [g.t(["chẵn: ", "even: "]) + st.e, g.t(["lẻ: ", "odd: "]) + st.o, g.t(["đếm: ", "count: "]) + st.t], (v, i) => (["g0", "g1", "g2"])[i], { size: 15.5, h: 32 }); } }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
