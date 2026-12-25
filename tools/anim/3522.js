const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3522, Calculate Score After Performing Instructions. Follow the instructions exactly and mark each one you run. The program could only run forever by repeating an instruction, and repeating is precisely where it must stop. Viewers play, pause, step or scrub, switch language, change speed and try random programs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["jump", "add", "add", "jump", "add", "jump", "add"], [2, 1, 3, 1, -2, -3, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["add", "jump", "add"], [5, -1, 9]] },
    ex1: { name: ["Nhảy ra ngoài", "Jumps outside"], input: [["jump", "add", "add"], [3, 1, 1]] },
    ex2: { name: ["Đứng yên một chỗ", "Jumping in place"], input: [["jump"], [0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 8); return [arr(n, () => (r(0, 1) ? "add" : "jump")), arr(n, () => { const v = r(-3, 4); return v || 2; })];
  },
  code: [
    ["điểm = 0,   i = 0,   chưa lệnh nào được đánh dấu", "score = 0,   i = 0,   nothing marked"],
    ["khi i còn trong danh sách và lệnh i chưa đánh dấu:", "while i is in the list and instruction i is unmarked:"],
    ["    đánh dấu lệnh i", "    mark instruction i"],
    ["    nếu là add:   điểm += giá trị,   i += 1", "    if it is add:   score += value,   i += 1"],
    ["    nếu là jump:   i += giá trị", "    if it is jump:   i += value"],
    ["trả về điểm", "return score"],
  ],

  record([I, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = I.length, se = Array(n).fill(false), T = [], sm = n <= 9; let answer = 0, i = 0; while (i >= 0 && i < n && !se[i]) { se[i] = true; const f = i, ad = I[i] === "add"; if (ad) { answer += V[i]; i++; } else i += V[i]; if (T.length < 14) T.push({ f, to: i, ad, s: answer }); } const cnt = se.filter((x) => x).length, out = i < 0 || i >= n;
    push(0, ["Chạy một chương trình nhỏ", "Run a small program"], ["<b>add</b>: cộng giá trị rồi sang lệnh kế. <b>jump</b>: nhảy đi một khoảng bằng giá trị.", "<b>add</b>: add the value, go to the next one. <b>jump</b>: move by the value."], {});
    push(0, [`Điểm cuối: ${num(answer)}`, `Final score: ${numE(answer)}`], ["Dừng khi <b>ra khỏi danh sách</b> hoặc <b>quay lại lệnh đã chạy</b>.", "Stop on <b>leaving the list</b> or <b>returning to an instruction already run</b>."], { t: T.length, e: true });
    push(1, ["Chương trình có thể chạy mãi không?", "Could it run forever?"], ["Nhảy ngược có thể tạo <b>vòng lặp</b>. Không đánh dấu thì không bao giờ dừng.", "Backward jumps can make a <b>loop</b>. Without marks it never stops."], {});
    push(1, ["Dừng khi điểm lặp lại?", "Stop when the score repeats?"], ["Sai chỗ cần nhìn. Điều quyết định là <b>vị trí</b>, không phải điểm.", "Wrong thing to watch. What decides is the <b>position</b>, not the score."], {});
    push(2, ["Bắt đầu ở lệnh 0, điểm 0", "Start at instruction 0, score 0"], ["Mỗi lệnh chạy nhiều nhất một lần, nên có <b>tối đa n bước</b>.", "Each instruction runs at most once, so there are <b>at most n steps</b>."], { t: 0, lines: [0] });
    if (sm) T.forEach((t, k) => push(2, t.ad ? [`Lệnh ${t.f}: cộng ${num(V[t.f])}`, `Instruction ${t.f}: add ${numE(V[t.f])}`] : [`Lệnh ${t.f}: nhảy ${num(V[t.f])}`, `Instruction ${t.f}: jump ${numE(V[t.f])}`], t.ad ? [`Điểm thành <b>${num(t.s)}</b>, đi tiếp sang ${t.to < n ? "lệnh " + t.to : "ngoài danh sách"}.`, `The score becomes <b>${numE(t.s)}</b>; go on to ${t.to < n ? "instruction " + t.to : "outside the list"}.`] : [`${t.f} ${V[t.f] < 0 ? "−" : "+"} ${Math.abs(V[t.f])} = <b>${num(t.to)}</b>. Điểm không đổi.`, `${t.f} ${V[t.f] < 0 ? "−" : "+"} ${Math.abs(V[t.f])} = <b>${numE(t.to)}</b>. The score stays.`], { t: k + 1, cur: t.f, lines: [1, 2, t.ad ? 3 : 4] }));
    push(2, out ? [`Vị trí ${num(i)}: ra ngoài, dừng`, `Position ${numE(i)}: outside, stop`] : [`Lệnh ${i} đã chạy rồi, dừng`, `Instruction ${i} already ran, stop`], [`Đã chạy ${num(cnt)} trên ${num(n)} lệnh.`, `${numE(cnt)} of ${numE(n)} instruction${es(n)} ran.`], { t: T.length, e: true, lines: [1, 5] });
    end([`Điểm: <b>${num(answer)}</b>.`, `Score: <b>${numE(answer)}</b>.`], ["Mỗi lệnh nhiều nhất một lần: <b>O(n)</b>.", "Each instruction at most once: <b>O(n)</b>."], ["Sợ lặp vô hạn? <b>Đánh dấu trạng thái đã qua</b>.", "Afraid of an endless loop? <b>Mark the states you have visited</b>."], { t: T.length, e: true, lines: [5] });
    return { answer, steps, I, V, T, sm, last: i };
  },

  draw(st, g, { I, V, T, sm, last, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lệnh để vẽ)", "(too many instructions to draw)"]); else { const n = I.length, t = st.t ?? 0, L = last < 0, R = last >= n, c = Math.min(56, (W - 6) / (n + (L || R ? 1 : 0))), x0 = W / 2 - (n - 1 + (R ? 1 : 0) - (L ? 1 : 0)) * c / 2, X = (i) => x0 + (i < 0 ? -1 : i >= n ? n : i) * c, md = Math.max(1, ...T.map((q) => Math.abs((X(q.to) - X(q.f)) / c))); y += 18 + md * 7; const v = y + 20, bw = c - 6, done = new Map(T.slice(0, t).map((q) => [q.f, q])), nx = t ? T[t - 1].to : st.t === 0 ? 0 : null;
    I.forEach((w, i) => { const a = w === "add"; g.box("c" + i, X(i), v, bw, 38, { t: V[i], size: 17, bold: true, r: 7, ...look(done.has(i) ? (a ? "g0" : "g1") + (st.cur === i ? "!" : "") : "") }); g.text("o" + i, X(i), v + 30, w, { size: 13, bold: done.has(i), c: done.has(i) ? (a ? "g0" : "g1") : undefined }); g.text("i" + i, X(i), v + 46, i, { size: 12 }); });
    if (L || R) g.box("out", X(last), v, bw, 38, { t: ["ra", "out"], size: 13, r: 7, ...look(st.e ? "red!" : "~") });
    T.slice(0, t).forEach((q, k) => { const a = X(q.f), b = X(q.to); if (a === b) return; const d = Math.abs(b - a) / c, s = b > a ? 1 : -1; g.line("l" + k, a + s * 5, v - 20, b - s * 5, v - 22, { c: q.ad ? "g0" : "g1", w: k === t - 1 && !st.done ? 4 : 2, arrow: true, bend: s * (10 + 7 * d), layer: 2 }); });
    y = v + 60; note("n", ["xanh: đã cộng; cam: đã nhảy", "blue: added; orange: jumped"], { size: 13 }); if (st.t != null && !st.done) { const s = t ? T[t - 1].s : 0; chips("z", [[`điểm: ${s}`, `score: ${s}`], [`i = ${nx}`, `i = ${nx}`]], (_, j) => (j ? (st.e ? "red" : "g4") : "g2"), { size: 15 }); } }
    if (st.done) ans([`${answer} điểm`, `score ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
