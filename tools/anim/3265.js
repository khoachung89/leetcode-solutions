const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3265, Count Almost Equal Pairs I. Sort the numbers first, since only the longer one can swap a zero to the front. Then list everything a number can become with one swap and look those values up among the numbers already seen. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[21, 102, 12, 210, 120]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 12, 30, 17, 21]] },
    ex1: { name: ["Giống hệt nhau", "All identical"], input: [[7, 7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = String(r(1, 3)) + r(0, 3) + (r(0, 1) ? r(0, 3) : ""), sw = (s) => { const d = [...s], i = r(0, d.length - 1), j = r(0, d.length - 1); [d[i], d[j]] = [d[j], d[i]]; return String(Math.max(1, +d.join(""))); }; return [arr(r(4, 6), () => (r(0, 3) ? +sw(r(0, 1) ? a : sw(a)) : r(1, 40)))];
  },
  code: [
    ["sắp xếp tăng dần,     đã gặp = bảng đếm rỗng", "sort upward,     seen = empty count table"],
    ["với mỗi số x:", "for each number x:"],
    ["    biến thể = { x và mọi số có được khi đổi chỗ 2 chữ số của x }", "    variants = { x and every number made by swapping 2 digits of x }"],
    ["    với mỗi v trong biến thể:   đáp án += đã gặp[v]", "    for each v in variants:   answer += seen[v]"],
    ["    đã gặp[x] += 1", "    seen[x] += 1"],
    ["trả về đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), n = S.length, C = new Map(), sm = n <= 8 && S[n - 1] < 10000, T = [], E = []; let answer = 0; S.forEach((x, i) => { const d = [...String(x)], V = new Set([x]); for (let p = 0; p < d.length; p++) for (let q = p + 1; q < d.length; q++) { [d[p], d[q]] = [d[q], d[p]]; V.add(+d.join("")); [d[p], d[q]] = [d[q], d[p]]; } let c = 0; for (const v of V) c += C.get(v) || 0; answer += c; C.set(x, (C.get(x) || 0) + 1); if (sm) { const M = []; for (let j = 0; j < i; j++) if (V.has(S[j])) { M.push(j); E.push([j, i]); } T.push({ i, V: [...V], hit: [...V].filter((v) => S.slice(0, i).includes(v)), M, c: answer, k: M.length }); } });
    push(0, ["Gần bằng nhau: đổi chỗ một lần là bằng", "Almost equal: one swap makes them match"], ["Được đổi chỗ <b>hai chữ số</b> trong một trong hai số, nhiều nhất một lần. 03 được coi là 3.", "You may swap <b>two digits</b> in one of the numbers, at most once. 03 counts as 3."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)} pair${es(answer)}`], E.length ? [`Ví dụ ${S[E[0][0]]} và ${S[E[0][1]]}.`, `For example ${S[E[0][0]]} and ${S[E[0][1]]}.`] : ["Không cặp nào hoặc quá nhiều để kể.", "None, or too many to list."], { so: true, E });
    push(1, ["Với mỗi cặp, thử đổi ở cả hai số?", "For each pair, try swaps in both?"], ["Được, nhưng <b>làm hai lần cùng một việc</b>: đổi ở số này hay số kia như nhau.", "It works but <b>does the same job twice</b>: swapping in either one is equivalent."], {});
    push(2, ["Sắp xếp, chỉ đổi ở số đứng sau", "Sort, and swap only in the later one"], ["30 đổi thành 03 = 3 được, còn <b>3 không thể thành 30</b>. Nên số lớn hơn là số phải đổi.", "30 can become 03 = 3, but <b>3 can never become 30</b>. So the larger number does the swap."], { so: true, i: -1, lines: [0] });
    T.forEach((t) => push(2, [`Số ${num(S[t.i])}: thêm ${num(t.k)} cặp`, `Number ${numE(S[t.i])}: ${numE(t.k)} more pair${es(t.k)}`], t.k ? [`Trong các biến thể, <b>${t.hit.join(", ")}</b> đã gặp ở phía trước.`, `Among its variants, <b>${t.hit.join(", ")}</b> ${t.hit.length === 1 ? "was" : "were"} seen earlier.`] : ["Chưa gặp biến thể nào ở phía trước.", "None of its variants was seen earlier."], { ...t, so: true, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Mỗi số vài chục biến thể", "A few dozen variants per number"], ["Tra từng biến thể trong bảng đếm.", "Look each one up in the count table."], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp gần bằng nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> almost equal pair${es(answer)}.`], ["Mỗi số thử mọi cặp chữ số: <b>O(n log n + n·D²)</b>.", "Every digit pair of each number: <b>O(n log n + n·D²)</b>."], ["So từng cặp thì chậm? <b>Sinh ra các dạng có thể</b> rồi tra bảng.", "Pairwise checks too slow? <b>Generate the possible forms</b> and look them up."], { so: true, E, lines: [5] });
    return { answer, steps, A, S, sm };
  },

  draw(st, g, { A, S, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const L = st.so ? S : A, E = st.M ? st.M.map((j) => [j, st.i]) : st.E || []; note("n", st.so ? ["đã sắp xếp:", "sorted:"] : ["mảng:", "array:"], { size: 13 }); y += st.so ? 40 : 4; const X = cells("a", L, (_, i) => (st.M ? (i === st.i ? "g1!" : st.M.includes(i) ? "g2!" : i < st.i ? "g0" : "") : E.some((e) => e.includes(i)) ? "g2" : ""), { idx: false, max: 58, h: 36 }); E.forEach(([a, b], q) => g.line("e" + a + "_" + b, X.X(a) + 4, X.y - 20, X.X(b) - 4, X.y - 20, { c: "g2", w: 2.5, bend: 10 + 5 * (b - a) }));
    if (st.V) { note("vn", [`các biến thể của ${S[st.i]}:`, `variants of ${S[st.i]}:`], { size: 13 }); chips("v", st.V, (v) => (st.hit.includes(v) ? "g2!" : ""), { size: 15, min: 40 }); chips("z", [[`đếm: ${st.c}`, `count: ${st.c}`]], () => "g4"); } }
    if (st.done) ans([`${answer} cặp`, `${answer} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
