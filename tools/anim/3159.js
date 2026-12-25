const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3159, Find Occurrences of an Element in an Array. Every query asks about the same value x, so scan the array once and list its positions. The q-th occurrence is then simply entry q − 1 of that list. Viewers play, pause, step or scrub, switch language, change speed and try random a short array with a repeated value.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 4, 7, 4, 2, 4], [2, 4, 1, 5], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 1, 7], [1, 3, 2, 4], 1] },
    ex1: { name: ["x không có trong mảng", "x is not in the array"], input: [[1, 2, 3], [1, 2], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const x = r(1, 9); return [arr(r(4, 9), () => (r(0, 1) ? x : r(1, 9))), arr(r(2, 5), () => r(1, 6)), x];
  },
  code: [
    ["vị trí = các chỉ số i có số[i] = x,   theo thứ tự", "positions = all i with nums[i] = x,   in order"],
    ["với mỗi truy vấn q:", "for each query q:"],
    ["    q ≤ số vị trí:   trả lời vị trí[q − 1]", "    q ≤ number of positions:   answer positions[q − 1]"],
    ["    nếu không:   trả lời −1", "    otherwise:   answer −1"],
  ],

  record([A, Q, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [], sm = A.length <= 10 && Q.length <= 8 && A.every((v) => v < 1000); for (let i = 0; i < A.length; i++) if (A[i] === x) P.push(i); const answer = Q.map((q) => (q <= P.length ? P[q - 1] : -1)), SP = sm ? P : [], f = (v) => (v < 0 ? "−1" : "" + v);
    push(0, [`Số ${num(x)} xuất hiện lần thứ q ở đâu?`, `Where is ${numE(x)} for the q-th time?`], ["Mỗi truy vấn cho một q. Không đủ q lần thì trả lời <b>−1</b>.", "Each query gives one q. If there are fewer than q, answer <b>−1</b>."], {});
    push(0, [`${num(Q.length)} truy vấn, ${num(Q.length)} câu trả lời`, `${numE(Q.length)} quer${Q.length === 1 ? "y" : "ies"}, ${numE(Q.length)} answer${es(Q.length)}`], [`Số ${num(x)} có mặt ${num(P.length)} lần.`, `${numE(x)} appears ${numE(P.length)} time${es(P.length)}.`], { mk: true, k: Q.length });
    push(1, ["Mỗi truy vấn lại quét cả mảng?", "Scan the array for every query?"], ["Tốn <b>O(n · q)</b>, tới 10 tỉ bước.", "That is <b>O(n · q)</b>, up to 10 billion steps."], {});
    push(2, [`Quét một lần, ghi các vị trí của ${num(x)}`, `Scan once and list where ${numE(x)} is`], ["Mọi truy vấn hỏi <b>cùng một số</b>, nên danh sách này dùng chung.", "All queries ask about <b>the same number</b>, so they share this list."], { mk: true, P: SP, lines: [0] });
    if (sm) Q.forEach((q, i) => push(2, answer[i] < 0 ? [`q = ${q}: không đủ, trả lời −1`, `q = ${q}: too few, answer −1`] : [`q = ${q}: trả lời ${answer[i]}`, `q = ${q}: answer ${answer[i]}`], answer[i] < 0 ? [`Danh sách chỉ có <b>${P.length}</b> vị trí.`, `The list has only <b>${P.length}</b> position${es(P.length)}.`] : [`Xem ngay ô thứ <b>${q}</b> của danh sách.`, `Just read entry number <b>${q}</b> of the list.`], { mk: true, P: SP, i, q, k: i + 1, lines: answer[i] < 0 ? [1, 3] : [1, 2] })); else push(2, ["Mỗi truy vấn đọc một ô", "Each query reads one entry"], ["Không cần quét lại.", "No more scanning."], { lines: [1, 2, 3] });
    end(sm ? [`Đáp án: <b>${answer.map(f).join(", ")}</b>.`, `The answer: <b>${answer.map(f).join(", ")}</b>.`] : [`Có <b>${num(answer.length)}</b> câu trả lời.`, `There are <b>${numE(answer.length)}</b> answers.`], ["Quét một lần, mỗi truy vấn một bước: <b>O(n + q)</b>.", "One scan, then one step per query: <b>O(n + q)</b>."], ["Nhiều truy vấn? Làm <b>phần việc chung</b> trước, một lần duy nhất.", "Many queries? Do the <b>shared work</b> first, just once."], { mk: true, P: SP, k: Q.length, lines: [1, 2, 3] });
    return { answer, steps, A, Q, x, sm, R: sm ? answer.map(f) : [], cnt: num(Q.length), cntE: numE(Q.length) };
  },

  draw(st, g, { A, Q, x, sm, R, cnt, cntE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const hot = st.q && st.P && st.q <= st.P.length ? st.P[st.q - 1] : -1; cells("a", A, (v, i) => (i === hot ? "g2!" : st.mk && v === x ? "g1" : ""), { max: 42, h: 34 }); if (st.P) { note("pn", [`vị trí của ${x}:`, `positions of ${x}:`], { size: 13 }); const N = Math.max(st.P.length, st.q && st.q <= 6 ? st.q : 0, 1), L = Array.from({ length: N }, (_, i) => (i < st.P.length ? st.P[i] : "")); const u = 42, y0 = y + 14; L.forEach((v, i) => { const X = W / 2 + (i - (N - 1) / 2) * u; g.box("p" + i, X, y0, u - 6, 28, { t: v, size: 16, bold: true, r: 5, ...look(st.q === i + 1 ? (v === "" ? "red~" : "g2!") : v === "" ? "~" : "g1") }); g.text("pl" + i, X, y0 + 23, [`lần ${i + 1}`, `#${i + 1}`], { size: 11, c: "soft" }); }); y = y0 + 36; } note("qn", ["truy vấn q → trả lời:", "query q → answer:"], { size: 13 }); chips("q", Q.map((q, i) => (i < (st.k || 0) ? `${q} → ${R[i]}` : `${q}`)), (_, i) => (i < (st.k || 0) ? (R[i] === "−1" ? "red" : "g2") + (i === st.i ? "!" : "") : ""), { size: 14, min: 34 }); }
    if (st.done) ans(sm ? [`[${R.join(", ")}]`, `[${R.join(", ")}]`] : [`${cnt} câu trả lời`, `${cntE} answers`]);
    g.text("floor", 0, y, "");
  },
};
