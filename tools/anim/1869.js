const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1869, Longer Contiguous Segments of Ones than Zeros. The run ending at a character is one longer than before if the character repeats, otherwise it starts again at one. Keep the longest run of ones and of zeros. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 10 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["101100011"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1101"] },
    ex1: { name: ["Dài bằng nhau", "A tie"], input: ["111000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => r(0, 1)).join("")];
  },
  code: [
    "best = {\"0\": 0, \"1\": 0}",
    "run = 0",
    "for i, ch in enumerate(s):",
    "    same = i > 0 and s[i-1] == ch",
    "    run = run + 1 if same else 1",
    "    best[ch] = max(best[ch], run)",
    "return best[\"1\"] > best[\"0\"]",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, lg = (c) => Math.max(0, ...s.split(c === "1" ? "0" : "1").map((t) => t.length)), P = [lg("0"), lg("1")], tot = [[...s].filter((c) => c === "0").length, [...s].filter((c) => c === "1").length], plain = P[1] > P[0], naive = tot[1] > tot[0], o = { i: -1 };
    const at = (c) => { const i = s.indexOf(c.repeat(P[+c])); return P[+c] ? [i, i + P[+c] - 1] : null; }, best = [at("0"), at("1")], cmp = P[1] > P[0] ? [`${num(P[1])} > ${num(P[0])}`, `${numE(P[1])} > ${numE(P[0])}`] : P[1] === P[0] ? [`${num(P[1])} = ${num(P[0])}`, `${numE(P[1])} = ${numE(P[0])}`] : [`${num(P[1])} < ${num(P[0])}`, `${numE(P[1])} < ${numE(P[0])}`];
    push(0, ["Đoạn số 1 có dài hơn đoạn số 0?", "Is the longest run of 1s longer?"], ["So <b>đoạn liền nhau dài nhất</b> toàn số 1 với đoạn dài nhất toàn số 0. Phải <b>dài hơn hẳn</b> mới tính.", "Compare the <b>longest contiguous run</b> of 1s with the longest run of 0s. It must be <b>strictly longer</b>."], o);
    push(0, plain ? ["Có, dài hơn", "Yes, it is longer"] : P[1] === P[0] ? ["Không, chỉ bằng nhau", "No, it is only a tie"] : ["Không, ngắn hơn", "No, it is shorter"], [`Đoạn số 1 dài nhất: <b>${num(P[1])}</b>. Đoạn số 0 dài nhất: <b>${num(P[0])}</b>.`, `Longest run of 1s: <b>${numE(P[1])}</b>. Longest run of 0s: <b>${numE(P[0])}</b>.`], { ...o, b: P, mark: best });
    push(1, ["Đếm xem số nào nhiều hơn?", "Count which digit appears more?"], naive === plain ? [`Có ${num(tot[1])} số 1 và ${num(tot[0])} số 0. Ở đây đếm cũng ra đúng, nhưng 101100011 có nhiều số 1 hơn mà đoạn số 0 lại dài hơn.`, `There ${tot[1] === 1 ? "is" : "are"} ${numE(tot[1])} of digit 1 and ${numE(tot[0])} of digit 0. Counting works here, but 101100011 has more 1s and yet a longer run of 0s.`] : [`Có ${num(tot[1])} số 1 và ${num(tot[0])} số 0, nên cách này kết luận <b>${naive ? "có" : "không"}</b>. Sai, vì các số ${naive ? 1 : 0} nằm <b>rải rác</b>.`, `There ${tot[1] === 1 ? "is" : "are"} ${numE(tot[1])} of digit 1 and ${numE(tot[0])} of digit 0, so this says <b>${naive ? "yes" : "no"}</b>. Wrong: the ${naive ? 1 : 0}s are <b>scattered</b>.`], o);
    push(1, ["Chỉ cần nhìn chữ số ngay trước", "Just look at the digit before"], ["Giống nhau thì đoạn đang xét <b>dài thêm 1</b>. Khác nhau thì đoạn mới bắt đầu, <b>dài 1</b>. Không phải đếm lại từ đầu.", "If it is the same, the current run <b>grows by 1</b>. If not, a new run starts <b>at 1</b>. Nothing is counted twice."], o);
    push(2, ["Hai kỷ lục đều là 0", "Both records start at 0"], ["Giữ một kỷ lục cho số 1, một kỷ lục cho số 0, và độ dài của <b>đoạn đang xét</b>.", "Keep one record for 1s, one for 0s, and the length of the <b>current run</b>."], { ...o, b: [0, 0], lines: [0, 1] });
    const b = [0, 0]; let run = 0; [...s].forEach((c, i) => { const same = i > 0 && s[i - 1] === c; run = same ? run + 1 : 1; const up = run > b[+c]; if (up) b[+c] = run; if (n <= 24) push(2, same ? [`Lại là số ${c}: đoạn dài ${run}`, `Another ${c}: the run is ${run} long`] : [`${i ? "Đổi sang" : "Bắt đầu với"} số ${c}: đoạn mới dài 1`, `${i ? "Switch to" : "Start with"} ${c}: a new run of 1`], up ? [`Kỷ lục mới của số ${c}: <b>${run}</b>.`, `A new record for ${c}s: <b>${run}</b>.`] : run === b[+c] ? [`Chỉ bằng kỷ lục ${b[+c]} của số ${c}.`, `It only ties the record of ${b[+c]} for ${c}s.`] : [`Kỷ lục của số ${c} vẫn là ${b[+c]}.`, `The record for ${c}s is still ${b[+c]}.`], { i, run, b: [...b], up: up ? +c : -1, lines: [2, 3, 4, 5] }); });
    if (n > 24) push(2, ["Đi hết chuỗi", "Go through the string"], [`${num(n)} chữ số.`, `${numE(n)} digits.`], { ...o, b: [...b], lines: [2, 3, 4, 5] });
    const answer = b[1] > b[0]; if (answer !== plain || b[0] !== P[0] || b[1] !== P[1]) throw new Error("recorded run differs from splitting the string");
    end([`<b>${answer}</b>: ${cmp[0]}${P[1] === P[0] ? ", bằng nhau thì không tính" : ""}.`, `<b>${answer}</b>: ${cmp[1]}${P[1] === P[0] ? ", and a tie does not count" : ""}.`], ["Mỗi chữ số xem một lần: <b>O(n)</b>, chỉ nhớ ba con số.", "Each digit is seen once: <b>O(n)</b>, remembering only three numbers."], ["Đoạn liền nhau giống nhau dài nhất? Giữ <b>độ dài đoạn đang xét</b> và <b>kỷ lục</b>. Bài 485, 1446 cũng vậy.", "The longest run of equal items? Keep the <b>current run</b> and the <b>record</b>. Problems 485 and 1446 do the same."], { ...o, b: P, mark: best, lines: [6] });
    return { answer, steps, s, n, P };
  },

  draw(st, g, { s, n, P, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    const inM = (k, i) => st.mark && st.mark[k] && i >= st.mark[k][0] && i <= st.mark[k][1];
    cells("a", [...s], (v, i) => { const c = v === "1" ? "g0" : "g3"; if (st.mark) return inM(+v, i) ? c + "#" : c + "-"; if (st.i < 0) return c; return i > st.i ? "soft" : i > st.i - st.run ? c + "#" : c; }, { h: 42, max: 48, size: 20 });
    if (st.b) { y += 8; const u = Math.min(30, (W - 156) / Math.max(3, P[0], P[1])), x0 = 118 + Math.max(0, (W - 420) / 2); for (const k of [1, 0]) { const yy = y + 16; g.text("l" + k, x0 - 10, yy, [`số ${k} dài nhất`, `longest ${k}s`], { size: 13.5, bold: true, a: "end", c: k ? "g0" : "g3" }); for (let q = 0; q < st.b[k]; q++) g.box(`u${k}_${q}`, x0 + (q + 0.5) * u, yy, u - 3, 26, { t: String(k), size: Math.min(15, u * 0.6), bold: true, r: 4, c: k ? "g0" : "g3", fill: st.up === k ? "solid" : "tint", ink: st.up === k ? undefined : "ink" }); g.text("n" + k, x0 + st.b[k] * u + 14, yy, String(st.b[k]), { size: 17, bold: true, c: "ink" }); y += 36; } y += 4; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
