const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3796, Find Maximum Value in a Constrained Sequence. Compute how high each place may ever be: every cap spreads to its neighbours, one pass right and one pass left. The caps themselves form a valid sequence, so the highest cap is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[2, 3], [5, 1]], [4, 2, 3, 2, 2, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [8, [[3, 2]], [3, 5, 2, 1, 4, 2, 2]] },
    ex1: { name: ["Không có giới hạn nào", "No restriction"], input: [4, [], [2, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), S = []; for (let i = 1; i < n; i++) if (!r(0, 2)) S.push([i, r(1, 8)]); return [n, S, arr(n - 1, () => r(1, 4))];
  },
  code: [
    ["trần[0] = 0,   trần[idx] = maxVal ở chỗ bị giới hạn,   còn lại = ∞", "cap[0] = 0,   cap[idx] = maxVal where restricted,   others = ∞"],
    ["với i = 0 → n − 2:   trần[i + 1] = min(trần[i + 1], trần[i] + diff[i])", "for i = 0 → n − 2:   cap[i + 1] = min(cap[i + 1], cap[i] + diff[i])"],
    ["với i = n − 2 → 0:   trần[i] = min(trần[i], trần[i + 1] + diff[i])", "for i = n − 2 → 0:   cap[i] = min(cap[i], cap[i + 1] + diff[i])"],
    ["return max(trần)", "return max(cap)"],
  ],

  record([n, Q, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = Array(n).fill(null); C[0] = 0; Q.forEach(([i, v]) => (C[i] = C[i] === null ? v : Math.min(C[i], v))); const lim = [...C], s0 = [...C], L1 = [], L2 = []; for (let i = 0; i < n - 1; i++) { const v = C[i] + D[i], o = C[i + 1], ch = o === null || v < o; if (ch) C[i + 1] = v; if (i < 10) L1.push({ i: i + 1, f: i, v, o, ch, C: [...C] }); } for (let i = n - 2; i >= 0; i--) { const v = C[i + 1] + D[i], o = C[i], ch = v < o; if (ch) { C[i] = v; if (L2.length < 9) L2.push({ i, f: i + 1, v, o, C: [...C] }); } } const answer = Math.max(...C), at = C.indexOf(answer), greedy = Math.max(...L1.map((l) => l.C[l.i]), 0);
    push(0, ["Dựng một dãy bắt đầu từ 0", "Build a sequence starting at 0"], ["Hai số kề nhau lệch nhau không quá <b>diff</b> ở giữa chúng. Một số chỗ có <b>giới hạn trên</b> riêng.", "Neighbours may differ by at most <b>the diff</b> between them. Some places have their own <b>upper limit</b>."], { C: lim });
    push(0, [`Số lớn nhất có thể đạt: ${num(answer)}`, `The largest value possible: ${numE(answer)}`], [`Đạt được ở vị trí <b>${at}</b>.`, `It is reached at place <b>${at}</b>.`], { C, best: at });
    push(1, ["Cứ tăng hết cỡ từ trái sang?", "Rise as fast as possible from the left?"], greedy > answer ? [`Sẽ ra ${greedy}, sai. Một giới hạn nhỏ ở phía sau <b>kéo các số phía trước xuống</b>.`, `That reaches ${greedy}, which is wrong. A low limit further right <b>pulls earlier values down</b>.`] : ["Có thể sai: một giới hạn nhỏ ở phía sau <b>kéo các số phía trước xuống</b>.", "It can fail: a low limit further right <b>pulls earlier values down</b>."], { C: lim });
    push(1, ["Thử dựng mọi dãy?", "Try every sequence?"], ["Quá nhiều. Hãy hỏi riêng từng vị trí: <b>cao nhất được bao nhiêu</b>?", "Too many. Ask each place on its own: <b>how high can it be</b>?"], { C: lim });
    push(2, ["Trần ban đầu", "The initial caps"], ["Vị trí 0 là 0, chỗ bị giới hạn lấy giới hạn của nó, chỗ khác là <b>∞</b>.", "Place 0 has 0, restricted places take their limit, all others <b>∞</b>."], { C: s0, lines: [0] });
    L1.forEach((l) => push(2, [`Sang phải: vị trí ${l.i}`, `Going right: place ${l.i}`], l.ch ? [`${l.C[l.f]} + ${D[l.f]} = <b>${l.v}</b>${l.o === null ? "" : ` < ${l.o}`}: trần mới là ${l.v}.`, `${l.C[l.f]} + ${D[l.f]} = <b>${l.v}</b>${l.o === null ? "" : ` < ${l.o}`}: the new cap is ${l.v}.`] : [`${l.C[l.f]} + ${D[l.f]} = ${l.v}, không thấp hơn ${l.o}: <b>giữ nguyên</b>.`, `${l.C[l.f]} + ${D[l.f]} = ${l.v}, not below ${l.o}: <b>no change</b>.`], { C: l.C, at: l.i, fr: l.f, lines: [1] }));
    if (L2.length) L2.forEach((l) => push(2, [`Sang trái: vị trí ${l.i} bị kéo xuống`, `Going left: place ${l.i} is pulled down`], [`${l.C[l.f]} + ${D[l.i]} = <b>${l.v}</b> < ${l.o}: trần mới là ${l.v}.`, `${l.C[l.f]} + ${D[l.i]} = <b>${l.v}</b> < ${l.o}: the new cap is ${l.v}.`], { C: l.C, at: l.i, fr: l.f, lines: [2] })); else push(2, ["Sang trái: không ai bị kéo xuống", "Going left: nobody is pulled down"], ["Mọi trần đã khớp với bên phải.", "All caps already agree with their right side."], { C, lines: [2] });
    push(2, ["Dãy trần cũng là một dãy hợp lệ", "The caps are a valid sequence"], ["Hai trần kề nhau lệch không quá diff. Không ai vượt trần, và <b>chính trần đạt được</b>.", "Neighbouring caps differ by at most diff. Nobody exceeds a cap, and <b>the caps themselves work</b>."], { C, best: at, lines: [3] });
    end([`Trần cao nhất là <b>${num(answer)}</b>.`, `The highest cap is <b>${numE(answer)}</b>.`], ["Hai lượt đi qua: <b>thời gian tuyến tính</b>.", "Two passes: <b>linear time</b>."], ["Giới hạn ảnh hưởng hai phía? Lan truyền <b>một lượt sang phải, một lượt sang trái</b>.", "Limits act both ways? Spread them <b>once right, once left</b>."], { C, best: at, lines: [3] });
    return { answer, steps, n, D, lim, tp: Math.max(4, ...L1.map((l) => l.C[l.i] || 0), ...lim.map((v) => v || 0)) };
  },

  draw(st, g, { n, D, lim, tp, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 130, bs = y + H + 6, bw = Math.min(34, c - 12); st.C.forEach((v, i) => { const inf = v === null, h = inf ? H : 5 + (H - 5) * v / tp; g.box("b" + i, X(i), bs - h / 2, bw, h, { r: 4, ...look(inf ? "~" : i === st.best ? "g2#" : i === st.at ? "g1!" : i === st.fr ? "g0!" : lim[i] !== null ? "g3" : "g0") }); g.text("v" + i, X(i), bs + 14, inf ? "∞" : v, { size: 15, bold: true, c: "ink" }); g.text("i" + i, X(i), bs + 31, i, { size: 12.5 }); if (i) { const on = st.at != null && Math.min(st.at, st.fr) === i - 1; g.box("d" + i, (X(i) + X(i - 1)) / 2, bs + 54, 28, 20, { t: "±" + D[i - 1], size: 13, bold: on, r: 5, ...look(on ? "g1!" : "") }); } });
    y = bs + 70; note("n", ["tím: chỗ có giới hạn; ±: mức lệch cho phép", "purple: restricted; ±: allowed difference"], { size: 13 }); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
