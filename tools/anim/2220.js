const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2220, Minimum Bit Flips to Convert Number. Each bit position is independent: where the two numbers agree nothing is needed, where they differ one flip is needed. XOR marks exactly the differing positions, so count its ones. Viewers play, pause, step or scrub, switch language, change speed and try random two numbers from 0 to 63.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [45, 23] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10, 7] },
    ex1: { name: ["Hai số giống nhau", "Equal numbers"], input: [5, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 63), r(0, 63)];
  },
  code: [
    "diff = start ^ goal",
    "count = 0",
    "while diff:",
    "    diff &= diff - 1    # drop the lowest 1",
    "    count += 1",
    "return count",
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const len = Math.max(3, Math.max(a, b).toString(2).length), bin = (v) => v.toString(2).padStart(len, "0"), pop = (v) => [...v.toString(2)].filter((c) => c === "1").length, F = []; let x = a ^ b, cur = a, count = 0; const x0 = x; while (x) { const low = x & -x, was = x; x &= x - 1; cur ^= low; count++; F.push({ p: Math.round(Math.log2(low)), was: bin(was), bit: bin(a)[len - 1 - Math.round(Math.log2(low))], x: bin(x), cur: bin(cur), v: cur, count }); } const answer = count;
    if (cur !== b || answer !== [...bin(a)].filter((c, i) => c !== bin(b)[i]).length) throw new Error("differs from comparing the binary strings");
    const w = Math.abs(pop(a) - pop(b)), base = { cur: bin(a), v: a };
    push(0, [`Biến ${num(a)} thành ${num(b)}`, `Turn ${numE(a)} into ${numE(b)}`], ["Mỗi lần được <b>đảo một bit</b>: 0 thành 1, hoặc 1 thành 0. Cần ít nhất bao nhiêu lần?", "Each move <b>flips one bit</b>: 0 to 1, or 1 to 0. What is the smallest number of moves?"], { ...base });
    push(0, [`Đáp án: ${answer} lần`, `The answer: ${answer} flip${es(answer)}`], answer ? [`Hai số khác nhau ở <b>${answer} cột</b>.`, `The numbers differ in <b>${answer} column${es(answer)}</b>.`] : ["Hai số đã giống nhau.", "The numbers are already equal."], { ...base, mark: 1 });
    push(1, ["So số lượng bit 1?", "Compare how many ones they have?"], w !== answer ? [`${num(a)} có ${pop(a)} bit 1, ${num(b)} có ${pop(b)}: chỉ chênh <b>${w}</b>, mà đáp án là ${answer}. Bit 1 còn phải nằm <b>đúng chỗ</b>.`, `${numE(a)} has ${pop(a)} one${es(pop(a))}, ${numE(b)} has ${pop(b)}: a difference of only <b>${w}</b>, but the answer is ${answer}. The ones must also be in the <b>right places</b>.`] : [`Ở đây tình cờ cũng ra ${answer}. Nhưng 1 và 2 đều có một bit 1 mà vẫn cần 2 lần đảo: bit 1 phải nằm <b>đúng chỗ</b>.`, `Here it happens to give ${answer} too. But 1 and 2 have one 1 each and still need 2 flips: the ones must be in the <b>right places</b>.`], { ...base });
    push(1, ["Mỗi cột tính riêng, XOR chỉ ra chỗ khác", "Columns are independent; XOR marks the differences"], ["Cột giống nhau: không đụng tới. Cột khác nhau: đảo <b>đúng một lần</b>. XOR cho 1 ở đúng những cột <b>khác nhau</b>.", "Equal column: leave it. Different column: flip it <b>exactly once</b>. XOR gives 1 exactly where the columns <b>differ</b>."], { ...base });
    push(2, [`${num(a)} XOR ${num(b)} = ${num(x0)}`, `${numE(a)} XOR ${numE(b)} = ${numE(x0)}`], x0 ? ["Chỉ còn việc <b>đếm các số 1</b> ở hàng cuối.", "All that is left is to <b>count the ones</b> in the last row."] : ["Không có số 1 nào: không cần đảo gì.", "There are no ones: nothing needs flipping."], { ...base, x: bin(x0), c: 0, lines: [0, 1] });
    F.forEach((f) => push(2, [`Đảo cột ${f.p}: ${f.bit} thành ${1 - f.bit}`, `Flip column ${f.p}: ${f.bit} to ${1 - f.bit}`], [`<b>x &amp; (x − 1)</b> xoá số 1 bên phải nhất: ${f.was} còn ${f.x}. Đếm được <b>${f.count}</b>.`, `<b>x &amp; (x − 1)</b> clears the rightmost 1: ${f.was} becomes ${f.x}. Count: <b>${f.count}</b>.`], { cur: f.cur, v: f.v, x: f.x, now: f.p, c: f.count, lines: [2, 3, 4] }));
    if (answer) push(2, [`Hàng cuối toàn 0: đã thành ${num(b)}`, `The last row is all zeros: we have ${numE(b)}`], ["Hết số 1 thì dừng.", "With no ones left, stop."], { cur: bin(b), v: b, x: bin(0), c: answer, lines: [2] });
    end([`Cần <b>${answer}</b> lần đảo.`, `It takes <b>${answer}</b> flip${es(answer)}.`], [`Số vòng lặp bằng số bit 1 của XOR, ở đây là ${answer}, nhiều nhất khoảng 30: <b>O(1)</b>.`, `The loop runs once per 1 in the XOR, here ${answer} time${es(answer)}, at most about 30: <b>O(1)</b>.`], ["“Khác nhau ở bao nhiêu bit” là <b>XOR rồi đếm số 1</b>, còn gọi là khoảng cách Hamming (bài 461).", "“How many bits differ” means <b>XOR, then count the ones</b>. This is the Hamming distance (problem 461)."], { ...base, mark: 1, x: bin(x0), lines: [5] });
    return { answer, steps, B: bin(b), A: bin(a), b, len };
  },

  draw(st, g, { A, B, b, len, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4; const c = Math.min(42, (W - 104) / len), x0 = (W - 100 - len * c) / 2 + 100, X = (i) => x0 + (i + .5) * c, row = (k, bits, f) => [...bits].forEach((d, i) => g.box(k + i, X(i), y + 20, c - Math.min(5, c * .2), 36, { t: d, size: Math.min(18, c * .7), bold: true, r: Math.min(6, c / 4), ...look(f(d, i)) })), lab = (k, t, v, col) => { g.text(k, 2, y + 20, g.t(t), { size: 13.5, a: "start" }); if (v !== undefined) g.text(k + "v", x0 - 8, y + 20, v, { size: 16, bold: true, a: "end", c: col || "ink" }); }, N = len - 1 - (st.now ?? -9);
    if (len <= 12) { for (let i = 0; i < len; i++) g.text("i" + i, X(i), y + 8, len - 1 - i, { size: 12.5 }); g.text("il", 2, y + 8, g.t(["cột", "column"]), { size: 13, a: "start" }); y += 18; }
    lab("a", st.x && !st.done ? ["đang có", "now"] : ["đầu", "start"], len <= 12 ? st.v : undefined); row("a", st.cur, (d, i) => (i === N ? "g1#" : st.mark && d !== B[i] ? "g1#" : "g0")); y += 44;
    lab("b", ["đích", "goal"], len <= 12 ? b : undefined); row("b", B, (d, i) => (st.mark && A[i] !== d ? "g1#" : i === N ? "g1" : "g0")); y += 44;
    if (st.x) { g.line("sep", x0, y + 1, X(len - 1) + c / 2, y + 1, { c: "soft", w: 2 }); y += 6; lab("x", ["XOR", "XOR"]); row("x", st.x, (d, i) => (i === N ? "g2" : d === "1" ? "g2#" : "line")); y += 46; }
    if (st.mark && !st.x) note("lg", ["cam: cột khác nhau", "orange: the columns that differ"], { size: 13 });
    if (st.c !== undefined && !st.done) note("ct", [`đã đảo: ${st.c}`, `flips: ${st.c}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
