const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3516, Find Closest Person. Both people walk at the same speed, so the one who is closer arrives first. The distance is the absolute value of the difference, whichever side they start on. Viewers play, pause, step or scrub, switch language, change speed and try random positions from 1 to 12.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [2, 9, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 7, 4] },
    ex1: { name: ["Tới cùng lúc", "They arrive together"], input: [1, 5, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 12), r(1, 12), r(1, 12)];
  },
  code: [
    "d1 = abs(x - z)",
    "d2 = abs(y - z)",
    "if d1 == d2:",
    "    return 0",
    "return 1 if d1 < d2 else 2",
  ],

  record([A, B, Z]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let p = A, q = B, answer = -1; while (answer < 0) { if (p === Z && q === Z) answer = 0; else if (p === Z) answer = 1; else if (q === Z) answer = 2; else { p += Math.sign(Z - p); q += Math.sign(Z - q); } }
    const a = Math.abs(A - Z), b = Math.abs(B - Z), T = Math.min(a, b), wk = (s) => s + Math.sign(Z - s) * Math.min(T, Math.abs(Z - s)), wrong = A - Z === B - Z ? 0 : A - Z < B - Z ? 1 : 2, m = (x) => String(x).replace("-", "−");
    if ((a === b ? 0 : a < b ? 1 : 2) !== answer) throw new Error("comparing distances differs from walking");
    const who = [["Hai người tới cùng lúc", "They arrive together"], ["Người 1 tới trước", "Person 1 arrives first"], ["Người 2 tới trước", "Person 2 arrives first"]];
    push(0, ["Ai tới chỗ người thứ ba trước?", "Who reaches the third person first?"], [`Người 1 đứng ở ${A}, người 2 ở ${B}, người thứ ba ở ${Z} và đứng yên. Hai người đi <b>nhanh như nhau</b>.`, `Person 1 stands at ${A}, person 2 at ${B}, and the third at ${Z} stays put. Both walk at the <b>same speed</b>.`], { p: A, q: B });
    push(0, [`${who[answer][0]}: ${answer}`, `${who[answer][1]}: ${answer}`], ["Trả về 1 hoặc 2 tùy ai tới trước, và 0 nếu cùng lúc.", "Return 1 or 2 for whoever is first, and 0 for a tie."], { p: A, q: B, win: 1 });
    push(1, ["So sánh x − z với y − z?", "Compare x − z with y − z?"], [`${A} − ${Z} = ${m(A - Z)} và ${B} − ${Z} = ${m(B - Z)}. ` + (wrong !== answer ? `Số nhỏ hơn cho đáp án <b>${wrong}</b>, sai. Dấu trừ chỉ nói người đó đứng <b>bên trái</b>.` : "Lần này tình cờ đúng. Nhưng số âm chỉ nói người đó đứng <b>bên trái</b>, không nói gần hay xa."), `${A} − ${Z} = ${m(A - Z)} and ${B} − ${Z} = ${m(B - Z)}. ` + (wrong !== answer ? `Taking the smaller one gives <b>${wrong}</b>, which is wrong. The minus sign only says that someone stands on the <b>left</b>.` : "It happens to be right here. But a negative number only says that someone stands on the <b>left</b>, not how far away.")], { p: A, q: B });
    push(1, ["Đi nhanh như nhau: gần hơn là tới trước", "Same speed: the closer one is first"], ["Khoảng cách là <b>trị tuyệt đối</b> của hiệu. Đi từ bên trái hay bên phải đều như nhau.", "The distance is the <b>absolute value</b> of the difference. Walking from the left or the right makes no difference."], { p: A, q: B });
    push(2, [`Người 1 cách ${a}`, `Person 1 is ${a} away`], [`|${A} − ${Z}| = <b>${a}</b>.`, `|${A} − ${Z}| = <b>${a}</b>.`], { p: A, q: B, k: 1, lines: [0] });
    push(2, [`Người 2 cách ${b}`, `Person 2 is ${b} away`], [`|${B} − ${Z}| = <b>${b}</b>.`, `|${B} − ${Z}| = <b>${b}</b>.`], { p: A, q: B, k: 2, lines: [1] });
    push(2, a === b ? [`${a} = ${b}: hòa`, `${a} = ${b}: a tie`] : [`${a} ${a < b ? "<" : ">"} ${b}: người ${answer} gần hơn`, `${a} ${a < b ? "<" : ">"} ${b}: person ${answer} is closer`], [a === b ? "Hai quãng đường dài bằng nhau." : `Người ${answer} đi ít hơn ${Math.abs(a - b)} bước.`, a === b ? "Both walks are equally long." : `Person ${answer} walks ${Math.abs(a - b)} step${es(Math.abs(a - b))} less.`], { p: A, q: B, k: 2, win: 1, lines: a === b ? [2, 3] : [2, 4] });
    push(2, [`Đi thử ${T} bước`, `Let them walk ${T} step${es(T)}`], [a === b ? "Cả hai cùng tới nơi." : `Người ${answer} đã tới, người ${3 - answer} còn cách <b>${Math.abs(a - b)}</b>.`, a === b ? "Both have arrived." : `Person ${answer} is there, person ${3 - answer} still has <b>${Math.abs(a - b)}</b> to go.`], { p: wk(A), q: wk(B), k: 2, win: 1, walk: 1, lines: a === b ? [2, 3] : [2, 4] });
    end([`${who[answer][0]}: <b>${answer}</b>.`, `${who[answer][1]}: <b>${answer}</b>.`], ["Hai phép trừ và một phép so sánh: <b>O(1)</b>.", "Two subtractions and one comparison: <b>O(1)</b>."], ["Cùng tốc độ thì “ai tới trước” là “ai <b>gần hơn</b>”. Trên trục số, khoảng cách luôn là <b>|a − b|</b>.", "At equal speed, “who is first” means “who is <b>closer</b>”. On a number line the distance is always <b>|a − b|</b>."], { p: A, q: B, k: 2, win: 1 });
    return { answer, steps, A, B, Z, a, b };
  },

  draw(st, g, { A, B, Z, a, b, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.min(A, B, Z) - 1, hi = Math.max(A, B, Z) + 1, u = (W - 40) / (hi - lo), X = (v) => 20 + (v - lo) * u, L = 92, w1 = st.win && answer === 1, w2 = st.win && answer === 2, tie = st.win && !answer, col = (i) => (i === 1 ? (w1 || tie ? "g2" : "g0") : w2 || tie ? "g2" : "g3");
    g.line("ax", 8, L, W - 8, L, { c: "line", w: 2 }); const stp = Math.ceil((hi - lo) / Math.floor(W / 26)); for (let v = lo; v <= hi; v += stp) if (v > 0) { g.line("tk" + v, X(v), L - 5, X(v), L + 5, { c: "line", w: 1.5 }); }
    [[1, A, st.p, L - 42, -1, a], [2, B, st.q, L + 42, 1, b]].forEach(([i, s, at, yy, d, len]) => { const c = col(i), sh = st.k >= i; if (sh && s !== Z) g.line("w" + i, X(s), yy, X(Z), yy, { c, w: 5 }); if (sh && s !== Z) g.line("e" + i, X(Z), yy - 8, X(Z), yy + 8, { c, w: 3 }); if (sh) g.text("l" + i, Math.max(40, Math.min(W - 40, (X(s) + X(Z)) / 2)), yy + d * 28, [`cách ${len}`, `${len} away`], { size: 14.5, bold: true, c }); g.box("p" + i, X(at), yy, 28, 28, { t: String(i), size: 16, bold: true, r: 14, c, fill: "solid" }); });
    g.box("z", X(Z), L, 30, 26, { t: "3", size: 16, bold: true, r: 6, c: "g1", fill: "solid" });
    for (const v of new Set([A, B, Z])) if (v !== Z) g.text("n" + v, X(v), v === A ? L + 16 : L - 15, v, { size: 14, bold: true, c: "ink" }); g.text("nz", B > Z ? Math.max(12, X(Z) - 25) : Math.min(W - 12, X(Z) + 25), L - 13, Z, { size: 14, bold: true, c: "g1" });
    y = L + 84; note("lg", [`người 1 ở ${A}, người 2 ở ${B}, người thứ ba ở ${Z}`, `person 1 at ${A}, person 2 at ${B}, the third at ${Z}`], { size: 13.5 }); y += 6;
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
