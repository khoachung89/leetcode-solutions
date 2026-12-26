const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3226, Number of Bit Changes to Make Two Integers Equal. A 1 may become 0 but never the other way round, so every 1 of k must already be a 1 in n. If so, the answer is the number of places where they differ. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of numbers below 64.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [44, 37] },
    ex1: { name: ["Làm được", "It works"], input: [13, 4] },
    ex2: { name: ["Đã bằng nhau", "Already equal"], input: [21, 21] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(9, 63), k = r(0, 2) ? n & r(1, 63) : r(1, n); return [n, k || n];
  },
  code: [
    "def minChanges(n, k):",
    "    if n & k != k:",
    "        return -1",
    "    return bin(n ^ k).count(\"1\")",
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const w = Math.max(n, k).toString(2).length, N = [...n.toString(2).padStart(w, "0")], K = [...k.toString(2).padStart(w, "0")], diff = N.filter((v, i) => v !== K[i]).length, no = N.findIndex((v, i) => v === "0" && K[i] === "1"), plain = no >= 0 ? -1 : N.filter((v) => v === "1").length - K.filter((v) => v === "1").length, m = (x) => String(x).replace("-", "−"), and = N.map((v, i) => (v === "1" && K[i] === "1" ? "1" : "0")).join(""), an = parseInt(and, 2);
    const mk = (i) => (N[i] === K[i] ? "=" : N[i] === "1" ? "→0" : "✗"), M = Array(w).fill("");
    push(0, [`Biến ${num(n)} thành ${num(k)}`, `Turn ${numE(n)} into ${numE(k)}`], ["Mỗi lần chỉ được đổi một bit <b>1 thành 0</b> trong n. Cần ít nhất mấy lần? Không được thì trả về −1.", "Each change turns one bit of n from <b>1 to 0</b>. How many changes are needed? Return −1 if it cannot be done."], { M: [...M] });
    push(0, plain < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Cần ${plain} lần đổi`, `${plain} change${es(plain)} needed`], plain < 0 ? ["Có một bit của k là 1 mà ở n lại là 0 (dấu ✗).", "Some bit is 1 in k but 0 in n (marked ✗)."] : plain ? [`Có <b>${plain}</b> bit phải tắt, các bit khác đã giống nhau.`, `<b>${plain}</b> bit${es(plain)} must be switched off; the others already match.`] : ["Hai số vốn đã bằng nhau.", "The two numbers are already equal."], { M: N.map((_, i) => mk(i)) });
    push(1, ["Chỉ đếm số bit khác nhau?", "Just count the bits that differ?"], no >= 0 ? [`Có ${diff} bit khác nhau, nhưng trả lời ${diff} là <b>sai</b>: có chỗ cần đổi <b>0 thành 1</b>, điều không được phép.`, `${diff} bit${es(diff)} differ${diff === 1 ? "s" : ""}, but answering ${diff} is <b>wrong</b>: one place needs a <b>0 to become 1</b>, which is not allowed.`] : [`Lần này ${diff} là đúng. Nhưng nếu có chỗ cần đổi <b>0 thành 1</b> thì không làm được, dù vẫn đếm ra một số.`, `Here ${diff} is right. But if some place needed a <b>0 to become 1</b>, it could not be done, though the count would still give a number.`], { M: N.map((v, i) => (v !== K[i] ? "≠" : "")), bad: no >= 0 });
    push(1, ["Bit chỉ đi một chiều", "Bits go one way only"], ["1 có thể tắt, 0 không thể bật. Vậy mọi bit 1 của k phải <b>có sẵn</b> trong n: tức là <b>n &amp; k = k</b>.", "A 1 can be switched off, a 0 cannot be switched on. So every 1 of k must <b>already be</b> in n: that is <b>n &amp; k = k</b>."], { M: [...M] });
    push(2, ["Xếp hai số thẳng cột", "Line the two numbers up"], ["Xem từng cột từ trái sang phải.", "Look at each column from left to right."], { M: [...M], lines: [0] });
    let cnt = 0, stop = 0; const big = w > 8;
    for (let i = 0; i < w && !stop; i++) { M[i] = mk(i); const c = M[i]; if (c === "→0") cnt++; if (c === "✗") stop = 1; if (big) continue; const pw = 2 ** (w - 1 - i);
      push(2, c === "=" ? [`Bit ${pw}: đã giống nhau`, `Bit ${pw}: already the same`] : c === "✗" ? [`Bit ${pw}: cần 0 thành 1, không được`, `Bit ${pw}: 0 would have to become 1`] : [`Bit ${pw}: tắt đi`, `Bit ${pw}: switch it off`], c === "=" ? [`Cả hai đều là ${N[i]}, để yên. Số lần đổi: ${cnt}.`, `Both are ${N[i]}, leave it. Changes: ${cnt}.`] : c === "✗" ? ["k có bit này mà n không có. Các lần đổi khác cũng <b>vô ích</b>.", "k has this bit and n does not. The other changes are <b>useless</b> too."] : [`n có 1, k có 0. Số lần đổi: <b>${cnt}</b>.`, `n has 1, k has 0. Changes: <b>${cnt}</b>.`], { M: [...M], i, cnt, lines: c === "✗" ? [1, 2] : c === "=" ? [1] : [1, 3] }); }
    const answer = stop ? -1 : cnt; if (answer !== plain) throw new Error("differs");
    push(2, stop ? [`n & k = ${num(an)}, khác ${num(k)}`, `n & k = ${numE(an)}, not ${numE(k)}`] : [`n & k = ${num(k)}: làm được`, `n & k = ${numE(k)}: possible`], stop ? ["Phép &amp; chỉ giữ bit có ở <b>cả hai</b> số. Kết quả thiếu bit của k nên trả về −1.", "&amp; keeps only the bits found in <b>both</b> numbers. It lacks a bit of k, so return −1."] : [`Khi đó các bit 1 của <b>n ^ k</b> chính là những bit phải tắt: ${cnt}.`, `Then the 1s of <b>n ^ k</b> are exactly the bits to switch off: ${cnt}.`], { M: N.map((_, i) => mk(i)), and: 1, lines: stop ? [1, 2] : [1, 3] });
    end([stop ? "Không thể: <b>−1</b>." : `Cần <b>${answer}</b> lần đổi.`, stop ? "It cannot be done: <b>−1</b>." : `<b>${answer}</b> change${es(answer)}.`], ["Vài phép toán bit trên khoảng 20 bit: coi như <b>O(1)</b>.", "A few bit operations on about 20 bits: effectively <b>O(1)</b>."], ["“Mọi bit của k có trong n” viết là <b>n &amp; k == k</b>. Đếm chỗ khác nhau là đếm bit 1 của <b>n ^ k</b>, như bài 461 và 2220.", "“Every bit of k is in n” is <b>n &amp; k == k</b>. Counting differences is counting the 1s of <b>n ^ k</b>, as in problems 461 and 2220."], { M: N.map((_, i) => mk(i)), lines: stop ? [2] : [3] });
    return { answer, steps, n, k, w, N, K, and, as: m(answer) };
  },

  draw(st, g, { n, k, w, N, K, and, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const f = (v, i, j) => (st.i === j ? (v === "1" ? "g1#" : "g1") : v === "1" ? "g0" : "line"), P = N.map((_, i) => 2 ** (w - 1 - i));
    const R = table("t", [N, K], f, { max: 48, h: 42, side: ["n", "k"], sw: 30, size: 20, top: w > 8 ? undefined : P });
    y += 4;
    table("m", [st.M], (v) => (v === "✗" ? "red#" : v === "→0" ? "g2#" : v === "≠" ? (st.bad ? "red" : "g1") : v ? "soft" : "line"), { max: 48, h: 38, side: [" "], sw: 30, size: 16 });
    if (st.and) { y += 4; table("d", [[...and]], (v) => (v === "1" ? "g3" : "line"), { max: 48, h: 38, side: ["&"], sw: 30, size: 18 }); }
    note("n", st.bad !== undefined ? ["≠ hai bit khác nhau", "≠ the bits differ"] : ["= giữ nguyên, →0 tắt đi, ✗ không làm được", "= keep, →0 switch off, ✗ impossible"], { size: 13 });
    note("v", `n = ${n}, k = ${k}`, { size: 15, bold: true, c: "g0" });
    if (st.done) ans(as);
    g.text("floor", 0, y, "");
  },
};
