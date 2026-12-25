const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2750, Ways to Split Array Into Good Subarrays. Every piece owns exactly one 1, so between two neighbouring ones there is exactly one cut, and it may go into any gap between them. The choices are independent, so they multiply. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 0, 0, 1, 0, 1, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 0, 1]] },
    ex1: { name: ["Không có số 1 nào", "No ones at all"], input: [[0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => (r(0, 9) < 4 ? 1 : 0))];
  },
  code: [
    ["đáp án = 1,     trước = −1          (vị trí số 1 gần nhất)", "answer = 1,     prev = −1          (place of the latest 1)"],
    ["với mỗi vị trí i có nums[i] = 1:", "for each place i with nums[i] = 1:"],
    ["    đã có số 1 trước đó:   đáp án = đáp án × (i − trước)", "    there was a 1 before:   answer = answer × (i − prev)"],
    ["    trước = i", "    prev = i"],
    ["trả về đáp án mod 1.000.000.007,     hoặc 0 nếu không có số 1", "return answer mod 1,000,000,007,     or 0 without any 1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = 1000000007, sm = n <= 12, T = []; let a = 1, p = -1, ones = 0; A.forEach((v, i) => { if (v !== 1) return; ones++; if (p >= 0) { const o = a; a = a * (i - p) % M; if (sm) T.push({ p, i, k: i - p, o, a }); } p = i; }); const answer = p >= 0 ? a : 0, ex = T.map((t) => t.p + 1 + Math.floor((t.k - 1) / 2));
    push(0, ["Cắt sao cho mỗi đoạn có đúng một số 1", "Cut so each piece has exactly one 1"], ["Đoạn liền nhau, phủ hết mảng. Có bao nhiêu cách cắt?", "Consecutive pieces covering the whole array. How many ways?"], {});
    push(0, answer ? [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is 1 way" : `are ${numE(answer)} ways`}`] : ["Không có cách nào", "There is no way"], answer ? (T.length ? ["Đây là một trong các cách đó.", "Here is one of them."] : ["Chỉ có một số 1: cả mảng là <b>một đoạn</b>.", "Only one 1: the whole array is <b>one piece</b>."]) : ["Không có số 1 nào, nên không đoạn nào hợp lệ.", "Without any 1, no piece is valid."], { ex: sm && answer ? ex : null });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], ["Có <b>2ⁿ⁻¹</b> cách cắt.", "There are <b>2ⁿ⁻¹</b> ways to cut."], {});
    push(2, ["Giữa hai số 1 kề nhau: đúng một nhát", "Between two ones: exactly one cut"], ["Không cắt thì đoạn có hai số 1; cắt hai nhát thì có đoạn <b>không có số 1</b> nào.", "No cut leaves two ones together; two cuts leave a piece <b>with no 1</b>."], { on1: true, lines: [0, 1] });
    T.forEach((t) => push(2, [`Giữa vị trí ${t.p} và ${t.i}: ${t.k} chỗ cắt`, `Between ${t.p} and ${t.i}: ${t.k} place${es(t.k)} to cut`], [`${t.i} − ${t.p} = ${t.k}. Chọn độc lập nên nhân: ${t.o} × ${t.k} = <b>${t.a}</b>.`, `${t.i} − ${t.p} = ${t.k}. Independent, so multiply: ${t.o} × ${t.k} = <b>${t.a}</b>.`], { on1: true, ...t, lines: [1, 2, 3] })); if (!T.length) push(2, sm ? [ones ? "Chỉ có một số 1" : "Không có số 1", ones ? "Just one 1" : "No ones"] : ["Nhân các khoảng cách", "Multiply the distances"], sm ? [ones ? "Không cần nhát cắt nào: 1 cách." : "Đáp án là 0.", ones ? "No cut is needed: 1 way." : "The answer is 0."] : ["Lấy phần dư sau mỗi lần nhân.", "Reduce after every multiplication."], { on1: true, lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Các lựa chọn <b>không ảnh hưởng nhau</b>? Nhân số cách của từng lựa chọn.", "Choices that <b>do not affect each other</b>? Multiply their counts."], { ex: sm && answer ? ex : null, lines: [4] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { y += 12; const top = y, pc = (i) => (st.ex ? st.ex.filter((e) => e <= i).length : 0), C = cells("a", A, (v, i) => (st.ex ? "g" + (pc(i) % 5) + (v ? "!" : "") : st.k ? (i === st.p || i === st.i ? "g1!" : i > st.p && i < st.i ? "" : v ? "g0" : "-") : v ? "g0!" : ""), { max: 44 }); const cut = (k, i, c, d) => { const x = (C.X(i - 1) + C.X(i)) / 2; g.line(k, x, top - 9, x, top + 43, { c, w: 3, dash: d }); }; if (st.ex) st.ex.forEach((e, q) => cut("x" + q, e, "red", false)); else if (st.k) for (let i = st.p + 1; i <= st.i; i++) cut("c" + i, i, "red", true); if (st.k) chips("z", [[`${st.k} chỗ cắt`, `${st.k} place${st.k === 1 ? "" : "s"}`], [`tích: ${st.a}`, `product: ${st.a}`]], (_, i) => (i ? "g2" : "red"), { size: 13 }); }
    if (st.done) ans([`${out} cách`, `${outE} way${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
