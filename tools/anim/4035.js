const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4035, Maximum Valid Split Positions I. Try every single removal, and score each array in one pass: running gcds from the left meet gcds prepared from the right, and a cut counts when the two agree. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 18, 7, 30, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 30, 15, 10]] },
    ex1: { name: ["Không xóa cũng tốt", "Removing nothing works"], input: [[6, 6, 6, 6]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const b = r(1, 6); return [arr(r(2, 6), () => (r(0, 3) ? b * r(1, 5) : r(1, 20)))];
  },
  code: [
    ["điểm(a):   đếm các chỗ cắt hợp lệ của mảng a", "score(a):   count the valid cuts of array a"],
    ["    phải[i] = gcd của a[i..], tính từ cuối về đầu", "    right[i] = gcd of a[i..], computed from the end"],
    ["    trái = 0;   đếm = 0", "    left = 0;   count = 0"],
    ["    với mỗi chỗ cắt sau i:   trái = gcd(trái, a[i])", "    for each cut after i:   left = gcd(left, a[i])"],
    ["        nếu trái == phải[i+1]:   đếm += 1", "        if left == right[i+1]:   count += 1"],
    ["tốt = điểm(nums)", "best = score(nums)"],
    ["với mỗi j:   tốt = max(tốt, điểm(nums bỏ số thứ j))", "for each j:   best = max(best, score(nums without j))"],
    ["return tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const gcd = (a, b) => (b ? gcd(b, a % b) : a), n = A.length;
    const score = (j) => { const B = A.map((v, i) => ({ v, i })).filter((t) => t.i !== j), m = B.length, R = Array(m + 1).fill(0), L = []; for (let i = m - 1; i >= 0; i--) R[i] = gcd(B[i].v, R[i + 1]); B.forEach((t, i) => (L[i] = gcd(i ? L[i - 1] : 0, t.v))); const ok = []; for (let i = 0; i < m - 1; i++) if (L[i] === R[i + 1]) ok.push(i); return { j, B: B.map((t) => t.v), L, R: R.slice(0, m), ok, c: ok.length }; };
    const T = [-1, ...A.map((_, j) => j)].map(score); let best = 0; T.forEach((t) => { best = Math.max(best, t.c); t.best = best; });
    const answer = best, w = T.findIndex((t) => t.c === answer), W0 = T[w];
    const name = (t) => (t.j < 0 ? ["không xóa", "removing nothing"] : [`xóa số ${A[t.j]}`, `removing ${A[t.j]}`]), cap = (s) => s[0].toUpperCase() + s.slice(1);
    push(0, ["Cắt mảng sao cho hai bên cùng gcd", "Cut so both sides have the same gcd"], [`Một chỗ cắt là <b>hợp lệ</b> khi ước chung lớn nhất (gcd) của phần trái bằng của phần phải. Ở đây đang có <b>${T[0].c}</b> chỗ.`, `A cut is <b>valid</b> when the greatest common divisor (gcd) of the left part equals that of the right part. Right now there ${T[0].c === 1 ? "is" : "are"} <b>${T[0].c}</b>.`], { t: 0, cuts: true });
    push(0, ["Được xóa nhiều nhất một số", "You may remove at most one number"], [`${cap(name(W0)[0])} thì được <b>${answer}</b> chỗ cắt hợp lệ, nhiều nhất có thể.`, `With ${name(W0)[1]}, there ${answer === 1 ? "is" : "are"} <b>${answer}</b> valid cut${es(answer)}, the most possible.`], { t: w, cuts: true });
    push(1, ["Tính lại gcd cho từng chỗ cắt?", "Recompute both gcds for each cut?"], ["1.000 cách xóa, mỗi cách 1.000 chỗ cắt, mỗi chỗ quét lại 1.000 số: <b>một tỉ</b> lần tính gcd.", "1,000 removals, 1,000 cuts each, and 1,000 numbers rescanned per cut: <b>a billion</b> gcds."], { t: 0 });
    push(1, ["Xóa số lẻ loi nhất?", "Remove the odd one out?"], ["Không rõ số nào là \"lẻ loi\": xóa một số có thể làm chỗ cắt này hợp lệ nhưng <b>làm hỏng chỗ khác</b>. Cứ thử hết cho chắc.", "It is unclear which one that is: a removal may fix one cut and <b>break another</b>. Trying them all is safe."], { t: 0 });
    push(2, ["Chuẩn bị gcd từ phía phải", "Prepare gcds from the right"], ["Đi từ cuối về đầu, mỗi ô ghi gcd của <b>mọi số từ đó tới hết</b>. Mỗi ô chỉ cần một phép gcd với ô bên cạnh.", "Walk from the end to the start; each cell holds the gcd of <b>everything from there on</b>. Each takes one gcd with its neighbour."], { t: 0, right: true, lines: [0, 1] });
    push(2, ["Gom gcd từ phía trái", "Collect gcds from the left"], ["Đi từ đầu tới cuối, cũng gom dần. Chỗ cắt sau ô i hợp lệ khi <b>trái[i] bằng phải[i+1]</b>.", "Walk from the start and collect in the same way. The cut after cell i is valid when <b>left[i] equals right[i+1]</b>."], { t: 0, right: true, left: true, lines: [2, 3, 4] });
    T.forEach((t, k) => push(2, [`${cap(name(t)[0])}: ${t.c} chỗ`, `${cap(name(t)[1])}: ${t.c} cut${es(t.c)}`], [t.c ? `Trái và phải bằng nhau ở <b>${t.c}</b> chỗ (gcd ${t.L[t.ok[0]]}). Tốt nhất tới giờ: ${t.best}.` : `Không chỗ nào trái bằng phải. Tốt nhất tới giờ: ${t.best}.`, t.c ? `Left and right agree at <b>${t.c}</b> cut${es(t.c)} (gcd ${t.L[t.ok[0]]}). Best so far: ${t.best}.` : `Left and right never agree. Best so far: ${t.best}.`], { t: k, right: true, left: true, cuts: true, best: t.best, lines: k ? [6] : [5] }));
    end([`Nhiều nhất <b>${answer}</b> chỗ cắt hợp lệ, khi ${name(W0)[0]}.`, `At most <b>${answer}</b> valid cut${es(answer)}, by ${name(W0)[1]}.`], ["1.000 cách xóa, mỗi cách đi hai lượt: khoảng <b>2 triệu</b> phép gcd.", "1,000 removals with two passes each: about <b>2 million</b> gcds."], ["So sánh <b>bên trái với bên phải</b> của mọi chỗ cắt: chuẩn bị sẵn một mảng từ mỗi phía.", "To compare <b>left against right</b> at every cut, prepare one array from each side."], { t: w, cuts: true, right: true, left: true, lines: [7] });
    return { answer, steps, A, T };
  },

  draw(st, g, { A, T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const t = T[st.t]; cells("a", A, (v, i) => (i === t.j ? "red~" : ""), { idx: false, max: 48 });
    note("an", t.j < 0 ? ["không xóa số nào", "nothing removed"] : [`đã xóa số ${A[t.j]}`, `${A[t.j]} removed`], t.j < 0 ? {} : { c: "red" });
    const rows = [t.B], side = [["số", "nums"]]; if (st.left) { rows.push(t.L); side.push(["trái", "left"]); } if (st.right) { rows.push(t.R); side.push(["phải", "right"]); }
    const top = y, q = table("b", rows, (v, i, j) => (i === 0 ? "" : side[i][1] === "left" ? (st.cuts && t.ok.includes(j) ? "g0!" : "g0") : st.cuts && t.ok.includes(j - 1) ? "g1!" : "g1"), { side, sw: 42, max: 50, h: 38 });
    if (st.cuts) { t.ok.forEach((i) => g.line("c" + i, q.X(i) + q.c / 2, top - 2, q.X(i) + q.c / 2, top + rows.length * 38 + 6, { c: "g2", w: 4 })); note("cn", t.c ? ["vạch xanh: chỗ cắt hợp lệ", "green line: a valid cut"] : ["không có chỗ cắt hợp lệ", "no valid cut"]); }
    if (st.best !== undefined) chips("m", [[`tốt nhất ${st.best}`, `best ${st.best}`]], () => (st.best === answer ? "g2" : ""));
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
