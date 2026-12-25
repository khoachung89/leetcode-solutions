const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3776, Minimum Moves to Balance Circular Array. Only one place is short, and a unit d steps away costs exactly d moves. So collect from the nearest places on both sides first, ring after ring, until the hole is filled. Viewers play, pause, step or scrub, switch language, change speed and try random balances.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 0, 1, -9, 2, 3, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, -5, 2]] },
    ex1: { name: ["Tổng âm: không thể", "Negative total: impossible"], input: [[-3, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), A = arr(n, () => r(0, 5)); if (r(0, 5)) A[r(0, n - 1)] = -r(1, 12); return [A];
  },
  code: [
    ["nếu tổng < 0:   return −1", "if the sum < 0:   return −1"],
    ["nếu không có số âm:   return 0", "if there is no negative:   return 0"],
    ["thiếu = −balance[âm],   số bước = 0", "need = −balance[neg],   moves = 0"],
    ["với khoảng cách d = 1, 2, …  khi còn thiếu:", "for distance d = 1, 2, …  while need > 0:"],
    ["    lấy = min(thiếu, số có ở hai chỗ cách d)", "    take = min(need, what the two places at distance d hold)"],
    ["    số bước += lấy · d,   thiếu −= lấy", "    moves += take · d,   need −= take"],
    ["return số bước", "return moves"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = A.reduce((a, b) => a + b, 0), z = A.findIndex((v) => v < 0), B = [...A], L = []; let need = z < 0 ? 0 : -A[z], mv = 0; if (sum >= 0 && z >= 0) for (let d = 1; need > 0; d++) { const P = [...new Set([(z - d + n) % n, (z + d) % n])], got = []; for (const p of P) { const t = Math.min(need, B[p]); if (t > 0) { got.push([p, t]); B[p] -= t; B[z] += t; need -= t; mv += t * d; } } L.length < 40 && L.push({ d, P, got, need, mv, B: [...B], tk: got.reduce((a, q) => a + q[1], 0) }); } const answer = sum < 0 ? -1 : mv;
    push(0, ["Một vòng tròn, một chỗ bị âm", "A circle with one negative place"], ["Mỗi bước chuyển <b>một đơn vị</b> sang chỗ kề bên. Cần mọi chỗ đều không âm.", "Each move carries <b>one unit</b> to a neighbour. Every place must end non-negative."], { B: A });
    push(0, answer < 0 ? ["Không thể: −1", "Impossible: −1"] : [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} move${es(answer)}`], answer < 0 ? [`Tổng là ${num(sum)}, chuyển qua lại <b>không đổi tổng</b>.`, `The sum is ${numE(sum)}, and moving units <b>never changes it</b>.`] : z < 0 ? ["Không có chỗ nào âm, <b>khỏi làm gì</b>.", "Nothing is negative: <b>nothing to do</b>."] : [`Sau đó chỗ âm được bù đủ <b>${num(-A[z])}</b> đơn vị.`, `Then the negative place has received <b>${numE(-A[z])}</b> units.`], { B: answer < 0 ? A : B });
    push(1, ["Lấy từ chỗ có nhiều nhất?", "Take from the richest place?"], ["Chỗ đó có thể ở xa. Đơn vị cách d bước tốn <b>đúng d bước</b>, nên gần mới rẻ.", "It may be far. A unit d steps away costs <b>exactly d moves</b>, so near is cheap."], { B: A });
    push(1, ["Mô phỏng từng bước chuyển?", "Simulate every move?"], ["Giá trị tới <b>1 tỉ</b>, phải tính cả nhóm đơn vị một lần.", "Values reach <b>1 billion</b>; whole groups must move at once."], { B: A });
    push(2, [`Tổng = ${num(sum)}`, `Sum = ${numE(sum)}`], sum < 0 ? ["Âm, nên <b>không bao giờ</b> hết chỗ âm.", "Negative, so a negative place <b>always</b> remains."] : ["Không âm, nên <b>luôn làm được</b>.", "Not negative, so it <b>can always be done</b>."], { B: A, lines: [0] });
    if (sum >= 0 && z < 0) push(2, ["Không có số âm", "No negative value"], ["Trả về <b>0</b>.", "Return <b>0</b>."], { B: A, lines: [1] });
    if (sum >= 0 && z >= 0) { push(2, [`Vị trí ${z} thiếu ${num(-A[z])}`, `Place ${z} is short by ${numE(-A[z])}`], ["Loang ra hai phía, <b>gần trước xa sau</b>.", "Spread out both ways, <b>nearest first</b>."], { B: A, nd: -A[z], mv: 0, lines: [2] });
    L.slice(0, 12).forEach((q) => push(2, [`Khoảng cách ${q.d}: lấy ${num(q.tk)}`, `Distance ${q.d}: take ${numE(q.tk)}`], q.tk ? [`Tốn ${num(q.tk)} · ${q.d} = <b>${num(q.tk * q.d)}</b> bước. ${q.need ? `Còn thiếu ${num(q.need)}` : "Đã đủ"}.`, `That costs ${numE(q.tk)} · ${q.d} = <b>${numE(q.tk * q.d)}</b> move${es(q.tk * q.d)}. ${q.need ? `Still short by ${numE(q.need)}` : "Filled"}.`] : [`${q.P.length > 1 ? "Hai chỗ này" : "Chỗ này"} không có gì để lấy.`, `Nothing to take there.`], { B: q.B, P: q.P, got: q.got, nd: q.need, mv: q.mv, lines: [3, 4, 5] })); }
    end(answer < 0 ? ["Không làm được: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Tổng cộng <b>${num(answer)}</b> bước.`, `<b>${numE(answer)}</b> move${es(answer)} in total.`], ["Mỗi vị trí được xét <b>một lần</b>: thời gian tuyến tính.", "Each place is looked at <b>once</b>: linear time."], ["Giá tỉ lệ với khoảng cách? Tham lam: <b>lấy chỗ gần nhất trước</b>.", "Cost grows with distance? Be greedy: <b>nearest first</b>."], { B: answer < 0 ? A : B, lines: [answer < 0 ? 0 : z < 0 ? 1 : 6] });
    return { answer, steps, A, z, n };
  },

  draw(st, g, { A, z, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), R = n === 1 ? 4 : Math.min(88, 40 + n * 6), q = (y += 14, ring("r", st.B.map(M), (v, i) => (i === z ? (st.B[i] < 0 ? "red!" : "g2!") : st.got && st.got.some((o) => o[0] === i) ? "g1!" : st.P && st.P.includes(i) ? "g1" : st.B[i] < A[i] ? "g0" : ""), { R, r: 19 })); st.B.forEach((v, i) => { const [a, b] = q.at(i, R + 29); g.text("ix" + i, a, b, i, { size: 12.5 }); }); y += 14;
    if (st.got) st.got.forEach(([p, t], j) => { const [a, b] = q.at(p), [c, d] = q.at(z), l = Math.hypot(c - a, d - b), ux = (c - a) / l, uy = (d - b) / l; g.line("m" + j, a + ux * 20, b + uy * 20, c - ux * 23, d - uy * 23, { c: "g1", w: 2.5, arrow: true, layer: 2 }); });
    if (st.got && st.got.length) { note("tk", [st.got.map(([p, t]) => `từ chỗ ${p}: ${t}`).join(";  "), st.got.map(([p, t]) => `from place ${p}: ${t}`).join(";  ")], { size: 14, bold: true }); }
    if (st.nd != null) chips("s", [[`còn thiếu: ${st.nd}`, `still short: ${st.nd}`], [`số bước: ${st.mv}`, `moves: ${st.mv}`]], (v, i) => (i ? "g0" : st.nd ? "red" : "g2")); if (st.done) ans([answer < 0 ? "đáp án −1" : `${answer} bước`, answer < 0 ? "answer −1" : `${answer} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
