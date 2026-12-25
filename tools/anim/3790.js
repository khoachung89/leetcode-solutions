const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3790, Smallest All-Ones Multiple. Never build the long number, only its remainder: appending a 1 turns r into (10r + 1) mod k. With k free of 2 and 5 the remainders walk a circle back to 0, so an answer always exists within k steps. Viewers play, pause, step or scrub, switch language, change speed and try random values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Tận cùng bằng 1 thì không chia hết cho 5", "A number ending in 1 is no multiple of 5"], input: [15] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60)];
  },
  code: [
    ["nếu k chia hết cho 2 hoặc 5:", "if k is divisible by 2 or 5:"],
    ["    return −1", "    return −1"],
    ["dư = 0", "rem = 0"],
    ["với độ dài = 1 → k:", "for length = 1 → k:"],
    ["    dư = (dư · 10 + 1) mod k", "    rem = (rem · 10 + 1) mod k"],
    ["    nếu dư = 0:   return độ dài", "    if rem = 0:   return length"],
  ],

  record([k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bad = k % 2 === 0 || k % 5 === 0, L = []; let answer = -1, x = 0; if (!bad) for (let n = 1; n <= k; n++) { const p = x; x = (x * 10 + 1) % k; L.push([p, x]); if (!x) { answer = n; break; } } const one = (n) => (n <= 12 ? "1".repeat(n) : `111…1 (${n})`), rs = [0, ...L.map((q) => q[1])];
    push(0, ["Số chỉ gồm chữ số 1", "Numbers made only of ones"], [`1, 11, 111, … Tìm số <b>nhỏ nhất chia hết cho ${num(k)}</b>, trả về số chữ số.`, `1, 11, 111, … Find the <b>smallest one divisible by ${numE(k)}</b> and return its number of digits.`], { t: 0 });
    push(0, answer < 0 ? ["Không có số nào", "There is none"] : [`Đáp án: ${num(answer)} chữ số`, `Answer: ${numE(answer)} digit${es(answer)}`], answer < 0 ? ["Khi đó trả về <b>−1</b>.", "Then return <b>−1</b>."] : answer <= 12 ? [`<b>${"1".repeat(answer)}</b> = ${num(k)} · ${num(+"1".repeat(answer) / k)}.`, `<b>${"1".repeat(answer)}</b> = ${numE(k)} · ${numE(+"1".repeat(answer) / k)}.`] : ["Số này quá dài để viết ra.", "The number itself is too long to write out."], { t: 0 });
    push(1, ["Dựng số thật rồi chia?", "Build the number and divide?"], ["Đáp án có thể dài hàng chục nghìn chữ số. Quá 19 chữ số là <b>tràn số</b>.", "The answer may have tens of thousands of digits. Beyond 19 digits it <b>overflows</b>."], { t: 0 });
    push(1, ["Biết dừng khi nào?", "When do we give up?"], ["Chỉ có <b>k số dư</b> khác nhau, nên đi quá k bước là vô ích.", "There are only <b>k different remainders</b>, so more than k steps are useless."], { t: 0 });
    if (bad) push(2, [`${num(k)} chia hết cho ${k % 2 ? 5 : 2}`, `${numE(k)} is divisible by ${k % 2 ? 5 : 2}`], [`Bội của ${num(k)} phải tận cùng bằng ${k % 2 ? "0 hoặc 5" : "chữ số chẵn"}, còn số của ta <b>tận cùng bằng 1</b>. Vô nghiệm.`, `Multiples of ${numE(k)} end in ${k % 2 ? "0 or 5" : "an even digit"}, while ours <b>end in 1</b>. No solution.`], { t: 0, lines: [0, 1] });
    else { push(2, [`${num(k)} không chia hết cho 2 hay 5`, `${numE(k)} has no factor 2 or 5`], ["Vậy <b>chắc chắn có đáp án</b> trong k bước.", "So <b>an answer surely exists</b> within k steps."], { t: 0, lines: [0] });
    push(2, ["Chỉ giữ số dư", "Keep only the remainder"], ["Viết thêm một chữ số 1 nghĩa là <b>nhân 10 rồi cộng 1</b>. Số dư cũng làm y như vậy.", "Appending a 1 means <b>times 10, plus 1</b>. The remainder follows the same rule."], { t: 0, lines: [2] });
    const m = Math.min(L.length, 12); for (let i = 1; i <= m; i++) { const [p, q] = L[i - 1], v = p * 10 + 1; push(2, q ? [`${i} chữ số: dư ${num(q)}`, `${i} digit${es(i)}: remainder ${numE(q)}`] : [`${i} chữ số: dư 0, xong!`, `${i} digit${es(i)}: remainder 0, done!`], [`${num(p)} · 10 + 1 = ${num(v)} → chia ${num(k)} dư <b>${num(q)}</b>.`, `${numE(p)} · 10 + 1 = ${numE(v)} → mod ${numE(k)} is <b>${numE(q)}</b>.`], { t: i, lines: q ? [3, 4] : [3, 4, 5] }); }
    if (L.length > m) push(2, [`Đi tiếp tới ${num(answer)} chữ số`, `Go on to ${numE(answer)} digits`], ["Ở đó số dư <b>quay về 0</b>.", "There the remainder <b>returns to 0</b>."], { t: L.length, lines: [3, 4, 5] });
    push(2, ["Vì sao luôn quay về 0?", "Why does it always return to 0?"], ["Mỗi số dư chỉ có <b>đúng một</b> số dư đứng trước nó, nên các số dư nối thành <b>vòng tròn</b> qua 0.", "Every remainder has <b>exactly one</b> predecessor, so they form a <b>circle</b> through 0."], { t: L.length, lines: [4] }); }
    end(answer < 0 ? ["Không tồn tại: <b>−1</b>.", "None exists: <b>−1</b>."] : [`Cần <b>${num(answer)}</b> chữ số 1.`, `It takes <b>${numE(answer)}</b> one${es(answer)}.`], ["Nhiều nhất <b>k bước</b>, chỉ nhớ một số dư.", "At most <b>k steps</b>, remembering one remainder."], ["Số khổng lồ và phép chia hết? <b>Chỉ theo dõi số dư</b>.", "Huge numbers and divisibility? <b>Track only the remainder</b>."], { t: L.length, lines: [answer < 0 ? 1 : 5] });
    return { answer, steps, k, rs, bad, answer };
  },

  draw(st, g, { k, rs, bad, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`k = ${k}`], () => "g3"); const m = rs.length;
    if (bad) { note("bn", ["các số toàn chữ số 1", "the numbers made of ones"], { size: 13 }); chips("b", ["1", "11", "111", "1111", "11111", "…"], () => "", { size: 16 }); note("bm", [`chữ số cuối luôn là 1, bội của ${k} thì ${k % 2 ? "0 hoặc 5" : "chẵn"}`, `the last digit is always 1; multiples of ${k} end in ${k % 2 ? "0 or 5" : "an even digit"}`], { size: 14 }); }
    else { const t = st.t; note("tn", t ? [`số đang xét: ${t <= 14 ? "1".repeat(t) : `${t} chữ số 1`}`, `current number: ${t <= 14 ? "1".repeat(t) : `${t} ones`}`] : ["số dư bắt đầu từ 0", "the remainder starts at 0"], { size: 15, bold: true }); note("rn", ["vòng các số dư", "the circle of remainders"], { size: 13 });
    const N = m - 1; if (N <= 16) ring("r", rs.slice(0, N), (v, i) => (i === t % N && t ? (v ? "g1!" : "g2#") : i === 0 ? "g2" : i <= t ? "g0" : "-"), { R: Math.min(96, 34 + N * 8), r: 17 }); else { const L = rs.slice(0, 25); chips("c", L.map((v) => v).concat(m > 25 ? ["…", 0] : []), (v, i) => (i === t || (t >= 25 && i === L.length + 1) ? (v ? "g1!" : "g2#") : i < t ? "g0" : "-"), { size: 13, h: 25, min: 34 }); } }
    if (st.done) ans(answer < 0 ? ["đáp án −1", "answer −1"] : [`${answer} chữ số`, `${answer} digit${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
