const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4058, Maximum Pulse Value After One Subarray Rotation. The pulse is a sum with alternating signs, and one stretch may be rotated left by one. Everything in it changes sign except the number that jumps to the end, so each right end only needs the best left end so far. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 1, 6, 3, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 2]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[-3, 8, -1, 7, 2, -6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(-5, 9))];
  },
  code: [
    ["W = nhịp của phần đầu, tính tới từng vị trí", "W = pulse of the prefix up to each position"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    lời(l, r) = −2·(W[r] − W[l]) + (dấu(r) − dấu(l))·nums[l]", "    gain(l, r) = −2·(W[r] − W[l]) + (sign(r) − sign(l))·nums[l]"],
    ["    lấy l tốt nhất đã gặp, tính riêng theo chẵn và lẻ", "    take the best l seen so far, kept by parity"],
    ["    tốt = max(tốt, lời)          # ban đầu 0", "    best = max(best, gain)          # starts at 0"],
    ["return nhịp ban đầu + tốt", "return original pulse + best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sg = (i) => (i % 2 ? -1 : 1), W = []; let s = 0; A.forEach((x, i) => { s += sg(i) * x; W.push(s); }); const f = (x) => String(x || 0).replace("-", "−"), par = (x) => (x < 0 ? `(${f(x)})` : f(x)), key = (l, p) => 2 * W[l] + (p - sg(l)) * A[l], best = { 1: null, "-1": null }; let gain = 0, win = null; const log = [];
    for (let r = 0; r < n; r++) { const p = sg(r); let b = best[p]; if (r) { const v = key(b, p) - 2 * W[r]; if (v > gain) { gain = v; win = [b, r]; } if (r < 13) log.push({ r, l: b, v, gain }); } for (const q of [1, -1]) if (best[q] === null || key(r, q) > key(best[q], q)) best[q] = r; }
    const answer = W[n - 1] + gain, rot = ([l, r]) => [...A.slice(0, l), ...A.slice(l + 1, r + 1), A[l], ...A.slice(r + 1)], F = win ? rot(win) : A, pulse = (a) => a.reduce((t, x, i) => t + sg(i) * x, 0); if (pulse(F) !== answer) throw new Error("the rotated array has another pulse"); const ex = (a) => (a.length < 10 ? a.map((x, i) => (i ? (i % 2 ? " − " : " + ") : "") + par(x)).join("") + " = " : "");
    push(0, ["Nhịp: cộng, trừ, cộng, trừ", "The pulse: plus, minus, plus, minus"], [`${ex(A)}<b>${num(W[n - 1])}</b>.`, `${ex(A)}<b>${numE(W[n - 1])}</b>.`], { v: A });
    push(0, ["Được xoay một đoạn", "One stretch may be rotated"], win ? [`Số đầu đoạn nhảy xuống cuối đoạn, các số khác lùi một ô. Tốt nhất: ${ex(F)}<b>${num(answer)}</b>.`, `The first number of the stretch jumps to its end, the others move back one. Best: ${ex(F)}<b>${numE(answer)}</b>.`] : [`Số đầu đoạn nhảy xuống cuối đoạn. Ở đây không xoay gì vẫn tốt nhất: <b>${num(answer)}</b>.`, `The first number of the stretch jumps to its end. Here doing nothing is best: <b>${numE(answer)}</b>.`], { v: F, win });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["100.000 số có <b>5 tỉ</b> đoạn, mỗi đoạn lại phải tính nhịp.", "100,000 numbers have <b>5 billion</b> stretches, each needing its pulse."], { v: A });
    push(2, ["Xoay làm gì với các dấu?", "What does rotating do to the signs?"], ["Các số trong đoạn lùi một ô nên <b>đều đổi dấu</b>. Riêng số nhảy xuống cuối nhận dấu của ô cuối.", "The numbers in the stretch move one cell, so <b>all flip their sign</b>. Only the jumping number takes the sign of the last cell."], { v: win ? F : A, win, lines: [0] });
    push(2, ["Tách phần của l ra khỏi phần của r", "Separate l from r"], ["Mức lời là một phần chỉ dính tới r, trừ một phần chỉ dính tới l. Vậy với mỗi r chỉ cần nhớ <b>l tốt nhất đã đi qua</b>, riêng cho r chẵn và r lẻ.", "The gain is a part that depends on r minus a part that depends on l. So for each r just remember <b>the best l so far</b>, one for even r and one for odd."], { v: A, lines: [2, 3] });
    log.forEach((q) => push(2, [`Đầu phải ${q.r}: tốt nhất là l = ${q.l}`, `Right end ${q.r}: best l = ${q.l}`], [`Xoay đoạn ${q.l}…${q.r}: nhịp thành ${f(W[n - 1] + q.v)}, ${q.v > 0 ? `lời <b>${f(q.v)}</b>` : `thay đổi <b>${f(q.v)}</b>`}. Lời nhiều nhất tới giờ: ${f(q.gain)}.`, `Rotating ${q.l}…${q.r} makes the pulse ${f(W[n - 1] + q.v)}, a change of <b>${f(q.v)}</b>. Best gain so far: ${f(q.gain)}.`], { v: rot([q.l, q.r]), win: [q.l, q.r], q, lines: [1, 2, 3, 4] }));
    end([`${num(W[n - 1])} + ${num(gain)} = <b>${num(answer)}</b>.`, `${numE(W[n - 1])} + ${numE(gain)} = <b>${numE(answer)}</b>.`], ["Một lượt đi qua, nhớ vài con số: <b>O(n)</b>.", "One pass with a few numbers remembered: <b>O(n)</b>."], ["Công thức có hai đầu mút? Hãy <b>tách thành phần của l và phần của r</b>, rồi quét một đầu và nhớ đầu kia tốt nhất.", "A formula with two ends? <b>Split it into an l part and an r part</b>, sweep one end and remember the best other."], { v: F, win, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => String(x || 0).replace("-", "−"), w = st.win, inn = (i) => w && i >= w[0] && i <= w[1]; note("on", ["ban đầu", "original"]);
    const a = cells("a", A.map(f), (v, i) => (w ? (i === w[0] ? "g1!" : inn(i) ? "g0" : "") : i % 2 ? "" : "g2"), { idx: false }), ya = y - 8; y += w ? 20 : 0;
    if (w) { const b = cells("b", st.v.map(f), (v, i) => (i === w[1] ? "g1!" : inn(i) ? "g0" : ""), { idx: false }); g.line("j", a.X(w[0]), ya, b.X(w[1]), b.y - 21, { c: "g1", w: 3, arrow: true }); for (let i = w[0] + 1; i <= w[1]; i++) g.line("m" + i, a.X(i), ya, b.X(i - 1), b.y - 21, { c: "g0", w: 1.5 }); }
    y -= 4; cells("s", A.map((_, i) => (i % 2 ? "−" : "+")), (v) => (v === "+" ? "g2" : "red"), { idx: false, h: 24, size: 17 }); const p = st.v.reduce((t, x, i) => t + (i % 2 ? -x : x), 0);
    chips("p", [[`nhịp ${f(p)}`, `pulse ${f(p)}`], ...(st.q ? [[`lời nhất ${f(st.q.gain)}`, `best gain ${f(st.q.gain)}`]] : [])], (v, i) => (i ? "g2" : ""));
    if (st.done) ans([`đáp án ${f(answer)}`, `answer ${f(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
