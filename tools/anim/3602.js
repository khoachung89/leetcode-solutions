const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3602, Hexadecimal and Hexatrigesimal Conversion. In base b the last digit of x is x mod b, and dividing by b removes it. The digits come out from last to first. The same loop serves base 16 and base 36, with letters standing for 10 to 35. Viewers play, pause, step or scrub, switch language, change speed and try random values of n from 2 to 60.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [15] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    ex1: { name: ["Có chữ số 0 ở cuối", "Zeros at the end"], input: [36] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 60)];
  },
  code: [
    "digits = \"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ\"",
    "def to_base(x, b):",
    "    out = \"\"",
    "    while x > 0:",
    "        out = digits[x % b] + out",
    "        x //= b",
    "    return out",
    "return to_base(n ** 2, 16) + to_base(n ** 3, 36)",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sq = n * n, cu = n ** 3, A = sq.toString(16).toUpperCase(), Z = cu.toString(36).toUpperCase(), answer = A + Z, back = (s) => [...s].reverse().join(""), DG = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", rv = back(A) + back(Z), full = { a: A, z: Z };
    push(0, [`Viết ${num(sq)} ở hệ 16, ${num(cu)} ở hệ 36`, `Write ${numE(sq)} in base 16, ${numE(cu)} in base 36`], [`n = ${num(n)}: lấy <b>n²</b> viết ở hệ 16, <b>n³</b> viết ở hệ 36, rồi nối hai chuỗi. Các giá trị từ 10 trở lên dùng chữ A, B, C, …`, `n = ${numE(n)}: write <b>n²</b> in base 16 and <b>n³</b> in base 36, then join the two. Values from 10 up use the letters A, B, C, …`], { a: "", z: "" });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`${num(sq)} viết là <b>${A}</b>, ${num(cu)} viết là <b>${Z}</b>.`, `${numE(sq)} is written <b>${A}</b>, and ${numE(cu)} is written <b>${Z}</b>.`], { ...full, ok: true });
    push(1, ["Chia dần rồi viết từ trái sang phải?", "Divide and write from left to right?"], rv === answer ? [`Lần này vẫn ra ${rv} vì đọc xuôi hay ngược đều như nhau. Số khác thì sẽ bị <b>ngược</b>.`, `This time it still gives ${rv}, because it reads the same both ways. Other numbers come out <b>backwards</b>.`] : [`Phép chia cho chữ số <b>cuối</b> ra trước. Viết xuôi sẽ được <b>${rv}</b>, bị ngược.`, `Division yields the <b>last</b> digit first. Writing left to right gives <b>${rv}</b>, which is backwards.`], { a: back(A), z: back(Z), bad: rv !== answer });
    push(1, ["Số dư là chữ số cuối", "The remainder is the last digit"], ["Ở hệ b, <b>x mod b</b> là chữ số cuối, chia x cho b (bỏ dư) là xóa nó đi. Lặp lại tới khi x = 0, mỗi chữ số mới đặt vào <b>bên trái</b>.", "In base b, <b>x mod b</b> is the last digit, and whole division by b drops it. Repeat until x = 0, putting each new digit on the <b>left</b>."], { a: "", z: "", lines: [0] });
    const got = [];
    [[sq, 16, "n²"], [cu, 36, "n³"]].forEach(([v, b, nm], w) => { let x = v, out = ""; const R = []; push(2, [`Đổi ${nm} = ${num(v)} sang hệ ${b}`, `Turn ${nm} = ${numE(v)} into base ${b}`], w ? ["Vẫn vòng lặp đó, chỉ thay 16 bằng <b>36</b>.", "The same loop, with <b>36</b> in place of 16."] : ["Chia liên tiếp cho <b>16</b>.", "Divide by <b>16</b> again and again."], { a: w ? A : "", z: "", b, w, R: [], x, lines: [7, 1, 2] });
    while (x > 0) { const d = x % b, q = Math.floor(x / b); out = DG[d] + out; R.push([num(x), num(q), String(d), DG[d]]); push(2, [`${num(x)} chia ${b}: dư ${d}, viết ${DG[d]}`, `${numE(x)} divided by ${b}: remainder ${d}, write ${DG[d]}`], [`${d > 9 ? `${d} ứng với chữ <b>${DG[d]}</b>. ` : ""}${q ? `Còn lại <b>${num(q)}</b>, chia tiếp.` : "Thương bằng 0, dừng."}`, `${d > 9 ? `${d} stands for the letter <b>${DG[d]}</b>. ` : ""}${q ? `<b>${numE(q)}</b> is left, so go on.` : "The quotient is 0, so stop."}`], { a: w ? A : out, z: w ? out : "", b, w, R: R.map((r) => [...r]), x: q, lines: [3, 4, 5] }); x = q; } got.push(out); });
    if (got.join("") !== answer) throw new Error("recorded run differs from toString");
    push(2, [`Nối lại: ${A} + ${Z}`, `Join them: ${A} + ${Z}`], ["Phần hệ 16 đứng trước, phần hệ 36 đứng sau.", "The base 16 part comes first, the base 36 part after it."], { ...full, ok: true, lines: [7] });
    end([`Kết quả: <b>${answer}</b>.`, `The result: <b>${answer}</b>.`], ["Mỗi chữ số một phép chia: <b>O(log n)</b>. Với n = 1.000 cũng chỉ 11 chữ số.", "One division per digit: <b>O(log n)</b>. Even n = 1,000 gives only 11 digits."], ["Đổi cơ số: <b>lấy dư, chia, lặp lại</b>, rồi đọc ngược. Bài 504 làm vậy với hệ 7, bài 405 với hệ 16.", "To change base: <b>remainder, divide, repeat</b>, then read backwards. Problem 504 does it for base 7, problem 405 for base 16."], { ...full, ok: true, lines: [7] });
    return { answer, steps, n, sq, cu, A, Z };
  },

  draw(st, g, { n, sq, cu, A, Z, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const dot = (v, s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".")) => [s, s.replace(/\./g, ",")];
    const row = (k, words, s, len, w) => { note(k + "h", words, { size: 14, bold: true, c: w ? "g3" : "g0" }); const L = Array.from({ length: len }, (_, i) => (st.bad || s.length === len ? s[i] : s[i - (len - s.length)]) ?? ""); cells(k, L, (v, i) => (v === "" ? "line~" : st.bad ? "red" : st.ok ? "g2#" : st.w === w && st.R.length && i === len - s.length ? "g1#" : w ? "g3" : "g0"), { idx: false, max: 44, h: 34 }); y += 2; };
    row("a", [`n² = ${dot(sq)[0]}, hệ 16`, `n² = ${dot(sq)[1]}, base 16`], st.a, A.length, 0);
    row("z", [`n³ = ${dot(cu)[0]}, hệ 36`, `n³ = ${dot(cu)[1]}, base 36`], st.z, Z.length, 1);
    if (st.R) { y += 4; const T = [...st.R]; if (T.length < (st.w ? Z : A).length) T.push([st.x.toLocaleString("en-US").replace(/,/g, "."), "", "", ""]); const c = Math.min(90, (W - 8) / 4), hd = [["số x", "x"], [`x chia ${st.b}`, `x div ${st.b}`], ["dư", "remainder"], ["chữ số", "digit"]]; hd.forEach((t, j) => g.text("hd" + j, W / 2 + (j - 1.5) * c, y + 8, t, { size: 13 })); y += 18; const loc = T.map((r) => r.map((v) => [v, v.replace(/\./g, ",")])); loc.forEach((r, i) => { r.forEach((v, j) => g.box("t" + i + "_" + j, W / 2 + (j - 1.5) * c, y + 15, c - 4, 28, { t: v, size: 15, bold: true, r: 6, ...look(v[0] === "" ? "line~" : i === st.R.length - 1 ? (j === 3 ? "g1#" : "g1") : "line") })); y += 31; }); }
    if (st.done) { y += 4; ans(answer); }
    g.text("floor", 0, y, "");
  },
};
