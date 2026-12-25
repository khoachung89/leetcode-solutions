const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2310, Sum of Numbers With Units Digit K. Every number ending in k is k plus some tens. So with i numbers take i copies of k and check that what remains is a multiple of 10, all of which one number can absorb. Ten tries are enough. Viewers play, pause, step or scrub, switch language, change speed and try random a target and a digit.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [34, 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [58, 9] },
    ex1: { name: ["Không thể được", "Impossible"], input: [37, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 70), r(0, 9)];
  },
  code: [
    ["num = 0:     trả về 0", "num = 0:     return 0"],
    ["với i từ 1 tới 10,   khi i × k ≤ num:", "for i from 1 to 10,   while i × k ≤ num:"],
    ["    num − i × k chia hết cho 10:     trả về i          (dồn hết phần chục vào một số)", "    num − i × k is a multiple of 10:     return i          (give all the tens to one number)"],
    ["trả về −1", "return −1"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let answer = -1; const T = []; if (n === 0) answer = 0; else for (let i = 1; i <= 10 && i * k <= n; i++) { const q = n - i * k, ok = q % 10 === 0; T.push([i, q, ok]); if (ok) { answer = i; break; } } const L = answer > 0 ? [...Array(answer - 1).fill(k), k + n - answer * k] : [], neg = (v) => (v < 0 ? "−1" : num(v)), negE = (v) => (v < 0 ? "−1" : numE(v)), jn = (f) => L.map(f).join(" + ");
    push(0, [`Ghép số ${num(n)} từ các số tận cùng ${k}`, `Build ${numE(n)} from numbers ending in ${k}`], [`Các số như ${k ? `${k}, ` : ""}${10 + k}, ${20 + k}… được dùng lại. Cần <b>ít nhất</b> mấy số?`, `Numbers like ${k ? `${k}, ` : ""}${10 + k}, ${20 + k}… may repeat. What is the <b>fewest</b> we need?`], { m: 0 });
    push(0, answer < 0 ? ["Không ghép được: −1", "It cannot be done: −1"] : answer === 0 ? ["Không cần số nào", "No number is needed"] : [`Cần ${num(answer)} số`, `${numE(answer)} number${es(answer)}`], answer > 0 ? [`<b>${num(n)} = ${jn(num)}</b>.`, `<b>${numE(n)} = ${jn(numE)}</b>.`] : answer === 0 ? ["Tập rỗng có tổng 0.", "An empty set adds up to 0."] : ["Tổng không bao giờ có đúng chữ số cuối.", "The last digit of the sum never fits."], { m: 0, fin: true });
    push(1, ["Coi như bài đổi tiền?", "Treat it as making change?"], ["Được, nhưng phải tính cho <b>mọi số tiền</b> từ 1 tới num. Ở đây chỉ <b>chữ số cuối</b> là quan trọng.", "It works, but computes <b>every amount</b> from 1 to num. Here only the <b>last digit</b> matters."], { m: 0 });
    push(2, [`Số tận cùng ${k} = ${k} + vài chục`, `A number ending in ${k} = ${k} + some tens`], ["Dùng i số thì có <b>i lần k</b>, phần còn lại phải là số <b>tròn chục</b>. Dồn hết phần chục vào một số là xong.", "With i numbers we have <b>i copies of k</b>, and the rest must be <b>whole tens</b>. Give all the tens to one number."], { m: 0, lines: [0] });
    T.forEach(([i, q, ok]) => push(2, [`${i} số: còn ${num(q)}`, `${i} number${es(i)}: ${numE(q)} left`], ok ? ["Tròn chục: <b>được</b>, và đây là số ít nhất.", "Whole tens: <b>it works</b>, and it is the fewest."] : [`${num(n)} − ${i} × ${k} = ${num(q)}, <b>không tròn chục</b>.`, `${numE(n)} − ${i} × ${k} = ${numE(q)}, <b>not whole tens</b>.`], { m: i, lines: [1, 2] }));
    if (answer < 0) push(2, ["Không i nào được", "No i works"], T.length === 10 ? ["Chữ số cuối của i × k <b>lặp lại sau 10 lần</b>, nên không cần thử tiếp.", "The last digit of i × k <b>repeats after 10</b>, so we can stop."] : [`Thêm một số nữa là vượt quá ${num(n)}.`, `One more number would exceed ${numE(n)}.`], { m: T.length, lines: [3] });
    end(answer < 0 ? ["Không ghép được: <b>−1</b>.", "It cannot be done: <b>−1</b>."] : [`Ít nhất <b>${num(answer)}</b> số.`, `At least <b>${numE(answer)}</b> number${es(answer)}.`], ["Thử tối đa 10 lần: <b>O(1)</b>.", "At most ten tries: <b>O(1)</b>."], ["Bài về tận cùng? Tách mỗi số thành <b>chục + đơn vị</b>.", "A last-digit problem? Split each into <b>tens + units</b>."], { m: T.length, fin: true, lines: [answer < 0 ? 3 : answer === 0 ? 0 : 2] });
    return { answer, steps, k0: k, T: T.map(([i, q, ok]) => [i, num(q), numE(q), ok]), LS: L.map((v) => [num(v), numE(v)]), nn: num(n), nE: numE(n), out: neg(answer), outE: negE(answer), answer };
  },

  draw(st, g, { k0, T, LS, nn, nE, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("n", [[`cần: ${nn}`, `target: ${nE}`], [`tận cùng: ${k0}`, `last digit: ${k0}`]], (_, i) => (i ? "g1" : "g0"), { size: 14, h: 28 });
    if (T.length) { const M = T.length, h = 29, s = Math.min(26, (W - 158) / M), x0 = W / 2 - (48 + M * s + 98) / 2, y0 = y + 14; for (let r = 0; r < M; r++) { const [i, q, qE, ok] = T[r], cy = y0 + r * h, on = r < st.m, cur = r === st.m - 1 && !st.done; g.text("r" + r, x0 + 20, cy, [i + " số", i + (i === 1 ? " item" : " items")], { size: 12.5, c: on ? "ink" : "line", bold: cur }); for (let j = 0; j < i; j++) g.box(`k${r}_${j}`, x0 + 48 + (j + 0.5) * s, cy, s - 3, 23, { t: on ? String(k0) : "", size: 13.5, bold: true, r: 5, c: on ? "g1" : "line", fill: on ? "tint" : "none", dash: !on }); g.box("q" + r, x0 + 48 + i * s + 44, cy, 78, 23, { t: on ? [`còn ${q}${ok ? " ✓" : " ✗"}`, `${qE} left${ok ? " ✓" : " ✗"}`] : "", size: 12.5, bold: true, r: 5, c: on ? (ok ? "g2" : "red") : "line", fill: on ? "tint" : "none", dash: !on, on: cur }); } y = y0 + M * h - 8; }
    if (st.fin && LS.length) chips("L", LS, () => "g2", { size: 14, h: 28 });
    if (st.done) ans(answer > 0 ? [`${out} số`, `${outE} number${answer === 1 ? "" : "s"}`] : [out, outE]);
    g.text("floor", 0, y, "");
  },
};
