const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3747, Count Distinct Integers After Removing Zeros. Deleting zeros from 1 to n yields exactly the numbers up to n that have no zero at all. Count those digit by digit: shorter lengths first, then every place where the number first drops below n. Viewers play, pause, step or scrub, switch language, change speed and try random values of n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3527] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["Gặp số 0 thì dừng", "A zero stops the count"], input: [2025] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 5) > 1 ? r(1, 9999) : r(10000, 999999)];
  },
  code: [
    ["L = số chữ số của n,   đếm = 0", "L = number of digits of n,   count = 0"],
    ["với độ dài d = 1 → L − 1:   đếm += 9^d", "for length d = 1 → L − 1:   count += 9^d"],
    ["với mỗi chữ số c của n, từ trái, còn p chữ số sau nó:", "for each digit c of n from the left, with p digits after it:"],
    ["    nếu c = 0:   return đếm", "    if c = 0:   return count"],
    ["    đếm += (c − 1) · 9^p", "    count += (c − 1) · 9^p"],
    ["return đếm + 1   (chính n)", "return count + 1   (n itself)"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const s = String(n), L = s.length, R = []; let c = 0, stop = -1; for (let d = 1; d < L; d++) { c += 9 ** d; R.push({ k: "s", d, a: 9 ** d, c }); } for (let i = 0; i < L; i++) { const v = +s[i], p = L - 1 - i; if (!v) { stop = i; R.push({ k: "z", i, a: 0, c }); break; } c += (v - 1) * 9 ** p; R.push({ k: "p", i, v, p, a: (v - 1) * 9 ** p, c }); } if (stop < 0) { c++; R.push({ k: "n", a: 1, c }); } const answer = c, zs = n >= 10 ? String(n - (n % 10)).length > 6 ? 101 : [101, 10].find((v) => v <= n) : null;
    push(0, ["Xóa hết chữ số 0", "Delete every digit 0"], [`Làm vậy với mọi số từ 1 đến ${num(n)}, rồi đếm <b>số kết quả khác nhau</b>.`, `Do so for every number from 1 to ${numE(n)}, then count the <b>different results</b>.`], { r: 0 });
    push(0, [`Có ${num(answer)} kết quả khác nhau`, `${numE(answer)} different result${es(answer)}`], n >= 10 ? ["Ví dụ 10 thành 1, <b>trùng</b> với số 1 có sẵn.", "For instance 10 becomes 1, <b>the same</b> as 1 itself."] : ["Không số nào có chữ số 0, nên <b>không số nào trùng</b>.", "None has a digit 0, so <b>none coincide</b>."], { r: 0 });
    push(1, ["Làm thật rồi bỏ vào tập hợp?", "Actually do it and use a set?"], ["n tới <b>10¹⁵</b>, không thể đi qua từng số.", "n goes up to <b>10¹⁵</b>; we cannot visit every number."], { r: 0 });
    push(1, ["Kết quả gồm những số nào?", "Which numbers come out?"], ["Kết quả nào cũng <b>không có chữ số 0</b> và ≤ n. Ngược lại số nào như vậy thì <b>tự nó</b> là một kết quả.", "Every result has <b>no digit 0</b> and is ≤ n. Conversely each such number comes out of <b>itself</b>."], { r: 0 });
    push(2, ["Vậy đếm số không có chữ số 0, ≤ n", "So count zero-free numbers ≤ n"], ["Mỗi chữ số tự do có <b>9</b> cách chọn, từ 1 đến 9.", "Each free digit has <b>9</b> choices, 1 to 9."], { r: 0, lines: [0] });
    R.forEach((q, i) => push(2, q.k === "s" ? [`Số có ${q.d} chữ số: ${num(q.a)}`, `Numbers of ${q.d} digit${es(q.d)}: ${numE(q.a)}`] : q.k === "p" ? [`Nhỏ hơn n ở chữ số thứ ${q.i + 1}: ${num(q.a)}`, `Below n at digit ${q.i + 1}: ${numE(q.a)}`] : q.k === "z" ? [`Chữ số thứ ${q.i + 1} của n là 0: dừng`, `Digit ${q.i + 1} of n is 0: stop`] : ["Còn chính n: + 1", "And n itself: + 1"], q.k === "s" ? [`Ngắn hơn n nên luôn nhỏ hơn: <b>9${q.d > 1 ? `^${q.d}` : ""}</b> = ${num(q.a)}.`, `Shorter than n, hence smaller: <b>9${q.d > 1 ? `^${q.d}` : ""}</b> = ${numE(q.a)}.`] : q.k === "p" ? [`${q.i ? "Giống n ở phía trước, c" : "C"}hữ số này từ 1 đến ${q.v - 1}: <b>${q.v - 1}</b> cách${q.p ? `, sau đó ${q.p} chữ số tự do: 9${q.p > 1 ? `^${q.p}` : ""}` : ""}.`.replace("từ 1 đến 0", "không còn lựa chọn"), `${q.i ? "Same as n before it; t" : "T"}his digit is 1 to ${q.v - 1}: <b>${q.v - 1}</b> choice${es(q.v - 1)}${q.p ? `, then ${q.p} free digit${es(q.p)}: 9${q.p > 1 ? `^${q.p}` : ""}` : ""}.`.replace("is 1 to 0", "has nothing below")] : q.k === "z" ? ["Số không có 0 <b>không thể giống n</b> tới đây, nên hết cách.", "A zero-free number <b>cannot match n</b> this far, so nothing more fits."] : ["n cũng <b>không có chữ số 0</b>, nên được tính.", "n has <b>no digit 0</b> either, so it counts."], { r: i + 1, lines: [{ s: 1, p: 4, z: 3, n: 5 }[q.k]].concat(q.k === "p" ? [2] : []) }));
    end([`Có <b>${num(answer)}</b> số khác nhau.`, `<b>${numE(answer)}</b> different number${es(answer)}.`], ["Chỉ đi qua <b>các chữ số của n</b>: tối đa 16 bước.", "Only <b>the digits of n</b> are visited: at most 16 steps."], ["Hỏi <b>tập kết quả là gì</b> trước khi mô phỏng.", "Ask <b>what the set of results is</b> before simulating."], { r: R.length, lines: [stop < 0 ? 5 : 3] });
    return { answer, steps, s, L, R, T: R.map((q) => num(q.a)), U: R.map((q) => numE(q.a)), Z: [num(answer), numE(answer)], C: R.map((q) => [num(q.c), numE(q.c)]) };
  },

  draw(st, g, { s, L, R, T, U, Z, C }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(42, (W - 96) / L), x0 = 8 + (W - 96 - c * L) / 2 + 0, X = (i) => x0 + (i + 0.5) * c; g.text("nl", W - 44, y + 20, "n", { size: 16, bold: true }); [...s].forEach((h, i) => g.box("n" + i, X(i), y + 20, c - 5, 36, { t: h, size: 18, bold: true, r: 6, ...look("g3" + (st.r && R[st.r - 1].i === i ? "!" : "")) })); y += 46;
    if (st.r) { note("rn", ["xanh: giống n; cam: nhỏ hơn n; trắng: 1 đến 9", "blue: same as n; orange: below n; white: 1 to 9"], { size: 13 }); R.slice(0, st.r).forEach((q, j) => { const yy = y + 15 + j * 32, on = j === st.r - 1 && !st.done; for (let i = 0; i < L; i++) { let t = null, l = ""; if (q.k === "s") { if (i < L - q.d) continue; t = "1-9"; } else if (q.k === "n") { t = s[i]; l = "g0"; } else if (i < q.i) { t = s[i]; l = "g0"; } else if (i === q.i) { t = q.k === "z" ? "✗" : q.v < 2 ? "✗" : q.v === 2 ? "1" : `1-${q.v - 1}`; l = q.k === "z" || q.v < 2 ? "red" : "g1"; } else { if (q.k === "z" || q.v < 2) continue; t = "1-9"; } g.box(`r${j}_${i}`, X(i), yy, c - 5, 26, { t, size: Math.max(11, Math.min(14, c * 0.42)), r: 5, bold: !!l, ...look(l + (on && l ? "!" : "")) }); } g.text("a" + j, W - 42, yy, ["+ " + T[j], "+ " + U[j]], { size: 15, bold: true, c: on ? "g1" : "ink" }); }); y += st.r * 32 + 6; if (!st.done) chips("c", [[`đếm = ${C[st.r - 1][0]}`, `count = ${C[st.r - 1][1]}`]], () => "g2"); }
    if (st.done) ans(Z);
    g.text("floor", 0, y, "");
  },
};
