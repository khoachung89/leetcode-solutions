const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3761, Minimum Absolute Distance Between Mirror Pairs. Remember each earlier number under its reversed form, together with its latest place. Then one lookup tells whether the current number closes a mirror pair, and how near. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[120, 8, 36, 21, 63, 48, 84]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[12, 21, 45, 33, 54]] },
    ex1: { name: ["Quan hệ chỉ một chiều", "It works one way only"], input: [[21, 120]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => [r(1, 9), r(10, 13), 21, 31, 120, 210, 12][r(0, 6)])];
  },
  code: [
    ["gần = bảng băm rỗng   (số đã đảo → vị trí mới nhất)", "last = empty hash map   (reversed number → latest place)"],
    ["tốt nhất = ∞", "best = ∞"],
    ["với mỗi vị trí j:", "for each place j:"],
    ["    nếu nums[j] có trong bảng:   tốt nhất = min(tốt nhất, j − gần[nums[j]])", "    if nums[j] is in the map:   best = min(best, j − last[nums[j]])"],
    ["    gần[đảo(nums[j])] = j", "    last[reverse(nums[j])] = j"],
    ["return tốt nhất,  hoặc −1", "return best,  or −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rv = (v) => +[...String(v)].reverse().join(""), M = new Map(), L = []; let b = Infinity, bp = null; for (let j = 0; j < n; j++) { const i = M.has(A[j]) ? M.get(A[j]) : -1, was = [...M]; let up = false; if (i >= 0 && j - i < b) { b = j - i; bp = [i, j]; up = true; } M.set(rv(A[j]), j); L.push({ j, i, up, b, was, m: [...M] }); } const answer = b === Infinity ? -1 : b, z = A.find((v) => v % 10 === 0);
    push(0, ["Cặp gương", "Mirror pairs"], bp ? [`Đảo chữ số của số <b>bên trái</b> thì được số bên phải: ${A[bp[0]]} → <b>${A[bp[1]]}</b>.`, `Reversing the <b>left</b> number gives the right one: ${A[bp[0]]} → <b>${A[bp[1]]}</b>.`] : ["Đảo chữ số của số <b>bên trái</b> phải được đúng số bên phải.", "Reversing the <b>left</b> number must give exactly the right one."], bp ? { pr: bp } : {});
    push(0, answer < 0 ? ["Không có cặp nào: −1", "No pair: −1"] : [`Gần nhất: ${answer}`, `The closest: ${answer}`], answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Vị trí ${bp[0]} và ${bp[1]}, cách nhau <b>${answer}</b>.`, `Places ${bp[0]} and ${bp[1]}, <b>${answer}</b> apart.`], bp ? { pr: bp } : {});
    push(1, ["Xét mọi cặp?", "Check every pair?"], ["100.000 số là <b>5 tỉ</b> cặp.", "100,000 numbers make <b>5 billion</b> pairs."], {});
    push(1, ["Đổi chỗ hai số vẫn là cặp?", "Still a pair when swapped?"], ["Không chắc. 120 đảo ra <b>021 = 21</b>, nhưng 21 đảo ra <b>12</b>. Thứ tự trái phải quan trọng.", "Not always. 120 reverses to <b>021 = 21</b>, but 21 reverses to <b>12</b>. The order matters."], {});
    push(2, ["Nhớ các số đã qua dưới dạng đảo", "Store the numbers passed, reversed"], ["Với mỗi số đảo chỉ cần <b>vị trí mới nhất</b>, vì vị trí xa hơn không bao giờ tốt hơn.", "For each reversed value only the <b>latest place</b> matters; older ones are never closer."], { m: [], t: 0, lines: [0, 1] });
    L.slice(0, 12).forEach((q) => { const v = A[q.j]; push(2, q.i >= 0 ? [`${num(v)}: có trong bảng, vị trí ${q.i}`, `${numE(v)}: in the map, place ${q.i}`] : [`${num(v)}: không có trong bảng`, `${numE(v)}: not in the map`], q.i >= 0 ? [`Khoảng cách ${q.j} − ${q.i} = <b>${q.j - q.i}</b>${q.up ? ", tốt nhất tới giờ" : `, không hơn ${q.b}`}. Rồi lưu ${rv(v)} → ${q.j}.`, `Distance ${q.j} − ${q.i} = <b>${q.j - q.i}</b>${q.up ? ", the best so far" : `, no better than ${q.b}`}. Then store ${rv(v)} → ${q.j}.`] : [`Chưa thành cặp. Lưu dạng đảo: <b>${rv(v)} → ${q.j}</b>.`, `No pair here. Store it reversed: <b>${rv(v)} → ${q.j}</b>.`], { m: q.m, t: q.j, at: q.j, hit: q.i, nw: rv(v), pr: q.i >= 0 ? [q.i, q.j] : null, b: q.b === Infinity ? "∞" : q.b, lines: q.i >= 0 ? [2, 3, 4] : [2, 4] }); });
    end(answer < 0 ? ["Không có cặp: <b>−1</b>.", "No pair: <b>−1</b>."] : [`Khoảng cách nhỏ nhất: <b>${answer}</b>.`, `The smallest distance: <b>${answer}</b>.`], ["Một lượt duyệt với <b>bảng băm</b>.", "One pass with a <b>hash map</b>."], ["Cần biết đã gặp chưa, gần nhất ở đâu? <b>Bảng băm</b> giữ vị trí mới nhất.", "Seen before, and how recently? Keep the latest place in a <b>hash map</b>."], { ...(bp ? { pr: bp } : {}), lines: [5] });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pr = st.pr, y0 = y + 32, c = Math.min(50, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c; if (pr) { const same = pr[1] - pr[0]; g.line("arc", X(pr[0]), y0 - 19, X(pr[1]), y0 - 19, { c: "g2", w: 2.5, arrow: true, bend: 16 }); }
    A.forEach((v, i) => { g.box("a" + i, X(i), y0, c - 5, 36, { t: v, size: Math.min(16, (c - 9) / String(v).length * 1.75), bold: true, r: 6, ...look(pr && pr.includes(i) ? "g2!" : i === st.at ? "g1!" : st.m && i < st.t ? "g0" : st.m ? "-" : "") }); g.text("i" + i, X(i), y0 + 28, i, { size: 12.5 }); }); y = y0 + 42;
    if (st.m) { note("mn", st.m.length ? ["bảng: số đã đảo → vị trí", "map: reversed number → place"] : ["bảng đang rỗng", "the map is empty"], { size: 13 }); if (st.m.length) chips("m", st.m.map(([k, v]) => `${k} → ${v}`), (v, i) => (st.m[i][0] === st.nw ? "g1!" : A[st.at] === st.m[i][0] ? "g2!" : "g0"), { size: 14, min: 58 }); }
    if (st.b != null) chips("s", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) { const s = String(answer).replace("-", "−"); ans([`đáp án ${s}`, `answer ${s}`]); }
    g.text("floor", 0, y, "");
  },
};
