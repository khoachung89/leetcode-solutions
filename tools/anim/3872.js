const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3872, Longest Arithmetic Sequence After Changing At Most One Element. Knowing the run that ends just before each place and the one that starts just after, the changed number either extends a run by one or bridges both; the bridge's step is forced. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 1, 4, 7, 20, 13, 16]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 7, 5, 10, 1]] },
    ex1: { name: ["Không cần sửa", "No change needed"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 9), d = r(-2, 3), s = r(8, 20); return [arr(n, (i) => s).map((v, i) => (r(0, 3) ? v + d * i : r(1, 30))).map((v) => Math.max(1, v))];
  },
  code: [
    ["trái[i] = độ dài dãy cách đều kết thúc ở i,   phải[i] = bắt đầu ở i", "left[i] = length of the even run ending at i,   right[i] = starting at i"],
    ["nối thêm một số ở mép:   trái[i] + 1,   phải[i] + 1", "extend a run by one at its edge:   left[i] + 1,   right[i] + 1"],
    ["với mỗi i ở giữa:   d = (nums[i + 1] − nums[i − 1]) / 2,  phải là số nguyên", "for each middle i:   d = (nums[i + 1] − nums[i − 1]) / 2,  must be whole"],
    ["    L = trái[i − 1] nếu dãy đó cách nhau d,  không thì 1", "    L = left[i − 1] if that run has step d,  otherwise 1"],
    ["    R = phải[i + 1] nếu dãy đó cách nhau d,  không thì 1", "    R = right[i + 1] if that run has step d,  otherwise 1"],
    ["    tốt nhất = max(tốt nhất, L + 1 + R)", "    best = max(best, L + 1 + R)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, L = Array(n).fill(1), R = Array(n).fill(1); for (let i = 1; i < n; i++) L[i] = i > 1 && A[i] - A[i - 1] === A[i - 1] - A[i - 2] ? L[i - 1] + 1 : 2; for (let i = n - 2; i >= 0; i--) R[i] = i + 2 < n && A[i + 1] - A[i] === A[i + 2] - A[i + 1] ? R[i + 1] + 1 : 2;
    let best = 0, w = null; const see = (len, o) => { if (len > best) { best = len; w = o; return true; } return false; };
    for (let i = 0; i < n; i++) { const s = i - L[i] + 1, d = A[i] - A[i - 1]; if (i + 1 < n) see(L[i] + 1, { s, e: i + 1, at: i + 1, v: i ? A[i] + d : A[i + 1] }); else see(L[i], { s, e: i, at: -1 }); if (i) see(R[i] + 1, { s: i - 1, e: i + R[i] - 1, at: i - 1, v: i + 1 < n ? 2 * A[i] - A[i + 1] : A[i - 1] }); else see(R[i], { s: 0, e: R[0] - 1, at: -1 }); }
    if (w.at >= 0 && w.v === A[w.at]) w = { ...w, at: -1 }; const edge = { ...w, len: best }, log = [];
    for (let i = 1; i < n - 1; i++) { const g = A[i + 1] - A[i - 1]; if (g % 2) { log.push({ i, g, odd: true, best }); continue; } const d = g / 2, l = i > 1 && A[i - 1] - A[i - 2] === d ? L[i - 1] : 1, q = i + 2 < n && A[i + 2] - A[i + 1] === d ? R[i + 1] : 1, o = { s: i - l, e: i + q, at: i, v: A[i - 1] + d }, up = see(l + 1 + q, o); log.push({ i, g, d, l, q, o, up, best }); }
    const answer = best, m = (v) => String(v).replace("-", "−"), seq = (o) => A.slice(o.s, o.e + 1).map((v, i) => m(i + o.s === o.at ? o.v : v)).slice(0, 9).join(", ");
    push(0, ["Dãy cách đều", "An evenly spaced run"], ["Một đoạn liền nhau mà <b>hiệu giữa hai số kề luôn bằng nhau</b>. Được sửa tối đa một số thành bất cứ số nguyên nào.", "A contiguous part where <b>neighbours always differ by the same amount</b>. You may change at most one number to any integer."], {});
    push(0, [`Dài nhất là ${answer}`, `The longest is ${answer}`], w.at < 0 ? [`Không cần sửa: ${seq(w)}.`, `No change needed: ${seq(w)}.`] : [`Sửa ${A[w.at]} thành <b>${m(w.v)}</b>: ${seq(w)}.`, `Change ${A[w.at]} to <b>${m(w.v)}</b>: ${seq(w)}.`], { w });
    push(1, ["Thử mọi cách sửa?", "Try every change?"], ["Giá trị mới thì <b>vô số</b>. Hãy hỏi: trong đoạn tốt nhất, số bị sửa nằm ở đâu?", "There are <b>endless</b> new values. Ask instead: where does the changed number sit in the best part?"], {});
    push(1, ["Sửa một số ở giữa thì tùy ý?", "Is a middle change free?"], ["Không. Hai số hai bên giữ nguyên, nên khoảng cách <b>bị ép</b> bằng nửa hiệu của chúng.", "No. Both neighbours stay, so the step is <b>forced</b>: half their difference."], {});
    push(2, ["Dãy kết thúc và bắt đầu ở mỗi chỗ", "Runs ending and starting at each place"], ["Tính sẵn hai hàng: <b>trái</b> đi từ đầu, <b>phải</b> đi từ cuối.", "Prepare two rows: <b>left</b> from the front, <b>right</b> from the back."], { rows: true, lines: [0] });
    push(2, [`Nối thêm ở mép: ${edge.len}`, `Extend at the edge: ${edge.len}`], edge.at < 0 ? [`Dãy sẵn có dài ${edge.len}: ${seq(edge)}.`, `An existing run has length ${edge.len}: ${seq(edge)}.`] : [`Sửa số ngay cạnh một dãy để nó dài thêm 1: ${seq(edge)}.`, `Change the number next to a run to make it one longer: ${seq(edge)}.`], { rows: true, w: edge, best: edge.len, lines: [1] });
    log.slice(0, 8).forEach((l) => push(2, l.odd ? [`Sửa vị trí ${l.i}: hiệu lẻ`, `Place ${l.i}: odd difference`] : [`Sửa vị trí ${l.i} thành ${m(l.o.v)}: dài ${l.l + 1 + l.q}`, `Place ${l.i} becomes ${m(l.o.v)}: length ${l.l + 1 + l.q}`], l.odd ? [`${A[l.i + 1]} − ${A[l.i - 1]} = ${m(l.g)}, không chia đôi được: <b>không làm cầu nối được</b>.`, `${A[l.i + 1]} − ${A[l.i - 1]} = ${m(l.g)} cannot be halved: <b>no bridge here</b>.`] : [`Khoảng cách ${m(l.d)}. Trái ${l.l} + 1 + phải ${l.q} = <b>${l.l + 1 + l.q}</b>${l.up ? ", tốt hơn" : ""}.`, `Step ${m(l.d)}. Left ${l.l} + 1 + right ${l.q} = <b>${l.l + 1 + l.q}</b>${l.up ? ", better" : ""}.`], { rows: true, w: l.odd ? null : l.o, x: l.odd ? l.i : null, best: l.best, lines: l.odd ? [2] : [2, 3, 4, 5] }));
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Ba lượt đi qua mảng: <b>thời gian tuyến tính</b>.", "Three passes over the array: <b>linear time</b>."], ["Được sửa một chỗ? Tính sẵn <b>phần trước</b> và <b>phần sau</b>, rồi thử nối ở từng chỗ.", "One change allowed? Precompute <b>before</b> and <b>after</b>, then try joining at each place."], { rows: true, w, best: answer, lines: [6] });
    return { answer, steps, A, L, R, n };
  },

  draw(st, g, { A, L, R, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const w = st.w, m = (v) => String(v).replace("-", "−"), inn = (i) => w && i >= w.s && i <= w.e;
    note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (i === st.x ? "red!" : w && i === w.at ? "g1!" : inn(i) ? "g2" : ""), { max: 48, h: 36 });
    if (w) { note("bn", ["sau khi sửa", "after the change"], { size: 13 }); const b = A.map((v, i) => (i === w.at ? w.v : v)); cells("b", b.map((v, i) => (inn(i) ? m(v) : "")), (v, i) => (i === w.at ? "g1!" : inn(i) ? "g2!" : ""), { max: 48, h: 36, idx: false }); note("dn", [`khoảng cách ${m(b[w.e] - b[w.e - 1])}`, `step ${m(b[w.e] - b[w.e - 1])}`], { size: 13.5 }); }
    if (st.rows) { const mid = w && w.at > w.s && w.at < w.e; table("r", [L, R], (v, i, j) => (mid && ((i === 0 && j === w.at - 1) || (i === 1 && j === w.at + 1)) ? "g3!" : i ? "g3" : "g0"), { side: [["trái", "left"], ["phải", "right"]], sw: 38, max: 44, h: 28 }); }
    if (st.best) chips("z", [[`tốt nhất: ${st.best}`, `best: ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
