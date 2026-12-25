const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3096, Minimum Levels to Gain More Points. The second player gets the total minus what the first one has, so one running sum is enough. Move the cut to the right and stop at the first place where the left side is ahead. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of levels.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 0, 1, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 1, 0]] },
    ex1: { name: ["Alice không bao giờ hơn", "Alice never gets ahead"], input: [[0, 0, 0, 1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 10), () => (r(0, 9) < 6 ? 1 : 0))];
  },
  code: [
    ["T = tổng điểm mọi màn          (màn 1 được +1,   màn 0 được −1)", "T = points of all levels          (a 1 gives +1,   a 0 gives −1)"],
    ["A = 0", "A = 0"],
    ["với i từ 1 tới n − 1:", "for i from 1 to n − 1:"],
    ["    A += điểm của màn thứ i          (Bob được T − A)", "    A += points of level number i          (Bob gets T − A)"],
    ["    A > T − A:   trả về i", "    A > T − A:   return i"],
    ["trả về −1", "return −1"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, sm = n <= 11, V = P.map((p) => (p ? 1 : -1)), T = V.reduce((a, b) => a + b, 0), L = [], f = (v) => (v < 0 ? "−" + -v : "" + v); let a = 0, answer = -1; for (let i = 1; i < n; i++) { a += V[i - 1]; const ok = a > T - a; if (sm) L.push({ i, a, b: T - a, ok }); if (ok) { answer = i; break; } }
    push(0, ["Alice chơi đoạn đầu, Bob chơi phần còn lại", "Alice plays first, Bob plays the rest"], ["Màn 1 được <b>+1</b>, màn 0 bị <b>−1</b>. Alice cần <b>hơn hẳn</b> Bob mà chơi ít màn nhất. Ai cũng phải chơi ít nhất một màn.", "A 1 gives <b>+1</b>, a 0 gives <b>−1</b>. Alice must be <b>strictly ahead</b> with the fewest levels. Each plays at least one."], {});
    push(0, answer < 0 ? ["Không có cách nào: −1", "There is no way: −1"] : [`Alice chơi ${num(answer)} màn`, `Alice plays ${numE(answer)} level${es(answer)}`], answer < 0 ? ["Cắt ở đâu Alice cũng không hơn.", "No cut puts Alice ahead."] : [`Alice được ${num(a)}, Bob được ${num(T - a)}.`, `Alice gets ${numE(a)}, Bob gets ${numE(T - a)}.`], answer < 0 ? {} : { i: answer, a, b: T - a, ok: true });
    push(1, ["Mỗi chỗ cắt lại cộng cả hai bên?", "Add up both sides for each cut?"], ["Tốn <b>O(n²)</b>.", "That costs <b>O(n²)</b>."], {});
    push(2, [`Tổng cả hàng là ${num(T)}`, `The whole row is worth ${numE(T)}`], [`Alice được A thì Bob được <b>${f(T)} − A</b>. Chỉ cần cộng dồn một bên.`, `If Alice has A, Bob has <b>${f(T)} − A</b>. One running sum is enough.`], { sg: true, i: 0, a: 0, b: T, lines: [0, 1] });
    L.forEach((t) => push(2, [`Alice chơi ${t.i} màn: ${num(t.a)} và ${num(t.b)}`, `Alice plays ${t.i}: ${numE(t.a)} against ${numE(t.b)}`], t.ok ? ["Alice <b>đã hơn</b>, dừng ngay ở đây.", "Alice <b>is ahead</b>, stop right here."] : t.a === t.b ? ["<b>Bằng nhau</b> thì chưa được.", "<b>A tie</b> is not enough."] : ["Alice <b>còn kém</b>, chơi thêm một màn.", "Alice <b>is behind</b>, play one more."], { ...t, sg: true, lines: t.ok ? [2, 3, 4] : [2, 3] })); if (!sm) push(2, ["Dời chỗ cắt sang phải", "Move the cut to the right"], ["Mỗi bước chỉ một phép cộng.", "Each step is one addition."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Alice chơi ít nhất <b>${num(answer)}</b> màn.`, `Alice plays at least <b>${numE(answer)}</b> level${es(answer)}.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["So hai phần của một hàng? Phần kia luôn bằng <b>tổng trừ phần này</b>.", "Comparing two parts of a row? The other part is always <b>the total minus this one</b>."], answer < 0 ? { lines: [5] } : { i: answer, a, b: T - a, ok: true, sg: true, lines: [4] });
    return { answer, steps, P, n, sm };
  },

  draw(st, g, { P, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const f = (v) => (v < 0 ? "−" + -v : "" + v), k = (i) => (st.i == null || !st.i && !st.sg ? "" : i < st.i ? "g0" + (i === st.i - 1 && !st.ok ? "!" : "") : "g1"), X = cells("p", P.map((p) => (st.sg ? (p ? "+1" : "−1") : p)), (_, i) => k(i), { max: 42, h: 36 }); if (st.i) g.line("cut", (X.X(st.i) + X.X(st.i - 1)) / 2, X.y - 24, (X.X(st.i) + X.X(st.i - 1)) / 2, X.y + 32, { c: "red", w: 2.6, dash: true, layer: 2 }); if (st.a != null) chips("z", [[`Alice: ${f(st.a)}`, `Alice: ${f(st.a)}`], [`Bob: ${f(st.b)}`, `Bob: ${f(st.b)}`]], (_, i) => (i ? "g1" : "g0") + (st.ok && !i ? "!" : ""), { size: 15 }); }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`${answer} màn`, `${answer} level${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
