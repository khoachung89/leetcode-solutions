const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2829, Determine the Minimum Sum of a k-avoiding Array. Walk 1, 2, 3, … and take a number unless its partner to k is already taken. Each step shows the partner by an arc. The pattern that appears, a low run and then everything from k up, gives a formula. Viewers play, pause, step or scrub, switch language, change speed and try random small n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, 4] },
    ex1: { name: ["Đủ trước khi gặp số cấm", "Done before any ban"], input: [3, 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 7), r(1, 9)];
  },
  code: [
    ["với x = 1, 2, 3, …     đến khi đủ n số:", "for x = 1, 2, 3, …     until n numbers are taken:"],
    ["    k − x đã được lấy:   bỏ x          (cộng lại sẽ ra k)", "    k − x already taken:   skip x          (they would add to k)"],
    ["    nếu không:   lấy x,     tổng += x", "    otherwise:   take x,     total += x"],
    ["công thức:   m = min(n, k / 2 làm tròn xuống),     còn = n − m", "formula:   m = min(n, k / 2 rounded down),     rest = n − m"],
    ["tổng = m(m + 1) / 2   +   còn × k   +   còn(còn − 1) / 2", "total = m(m + 1) / 2   +   rest × k   +   rest(rest − 1) / 2"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = new Set(), T = []; let s = 0; for (let x = 1; S.size < n; x++) { const q = k - x, bad = q !== x && S.has(q); if (!bad) { S.add(x); s += x; } T.push({ x, q, bad, s, S: [...S] }); } const answer = s, A = [...S], top = A.at(-1), sm = top <= 14, m = Math.min(n, Math.floor(k / 2)), z = n - m;
    push(0, [`${n} số khác nhau, không cặp nào cộng ra ${k}`, `${n} different number${es(n)}, no two adding to ${k}`], ["Các số nguyên dương. Tìm <b>tổng nhỏ nhất</b>.", "All positive integers. Find the <b>smallest total</b>."], {});
    push(0, [`Tổng nhỏ nhất là ${num(answer)}`, `The smallest total is ${numE(answer)}`], sm ? [`Chọn <b>${A.join(", ")}</b>.`, `Take <b>${A.join(", ")}</b>.`] : ["Một dãy số nhỏ rồi tới các số từ k trở lên.", "A low run, then numbers from k up."], { S: A });
    push(1, [`Lấy luôn 1 … ${n}?`, `Just take 1 … ${n}?`], n + n - 1 >= k && k > 2 ? [`Trong đó có thể có hai số cộng ra <b>${k}</b>, ví dụ ${Math.max(1, k - n)} và ${Math.min(n, k - 1)}.`, `Two of them add to <b>${k}</b>, such as ${Math.max(1, k - n)} and ${Math.min(n, k - 1)}.`] : [`Ở đây thì được, vì không hai số nào cộng ra ${k}.`, `Fine here: no two of them add to ${k}.`], { S: Array.from({ length: n }, (_, i) => i + 1), raw: true, pr: n + n - 1 >= k && k > 2 ? [Math.max(1, k - n), Math.min(n, k - 1)] : null });
    push(2, ["Đi từ số nhỏ nhất", "Go up from the smallest"], ["Trong mỗi cặp cộng ra k chỉ giữ được một số, và <b>số nhỏ hơn luôn rẻ hơn</b>.", "Only one of each pair adding to k can stay, and <b>the smaller is always cheaper</b>."], { S: [], lines: [0] });
    (T.length > 11 ? [...T.slice(0, 5), ...T.slice(-3)] : T).forEach((t) => push(2, t.bad ? [`Bỏ ${t.x}`, `Skip ${t.x}`] : [`Lấy ${t.x}: tổng ${t.s}`, `Take ${t.x}: total ${t.s}`], t.bad ? [`${t.q} + ${t.x} = ${k}, mà <b>${t.q} đã lấy</b>.`, `${t.q} + ${t.x} = ${k}, and <b>${t.q} is taken</b>.`] : t.q === t.x ? [`${t.x} + ${t.x} = ${k}, nhưng chỉ có <b>một</b> số ${t.x}.`, `${t.x} + ${t.x} = ${k}, but there is only <b>one</b> ${t.x}.`] : t.q <= 0 ? [`Từ ${k} trở lên <b>không còn bạn dương</b> nào.`, `From ${k} up there is <b>no positive partner</b>.`] : [`Bạn của nó là ${t.q}, <b>chưa lấy</b>.`, `Its partner is ${t.q}, <b>not taken</b>.`], { ...t, on: true, pr: t.q > 0 && t.q !== t.x ? [Math.min(t.q, t.x), Math.max(t.q, t.x)] : null, lines: t.bad ? [0, 1] : [0, 2] }));
    push(2, ["Hai dãy liên tiếp", "Two consecutive runs"], [`${m ? `1 … ${m}` : "Không có số nhỏ"}${z ? `, rồi ${k} … ${k + z - 1}` : ""}. Có <b>công thức</b> ngay, không cần vòng lặp.`, `${m ? `1 … ${m}` : "No small numbers"}${z ? `, then ${k} … ${k + z - 1}` : ""}. That gives a <b>formula</b>, no loop needed.`], { S: A, lines: [3, 4] });
    end([`Tổng nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest total: <b>${numE(answer)}</b>.`], ["Dùng công thức: <b>O(1)</b>.", "With the formula: <b>O(1)</b>."], ["Mô phỏng tham lam trước, rồi <b>nhìn ra quy luật</b> của kết quả.", "Simulate the greedy first, then <b>spot the pattern</b> in its result."], { S: A, lines: [4] });
    return { answer, steps, n, k, sm, top: Math.max(top, k - 1, 3), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { n, k, sm, top, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm || top > 14) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { y += 62; const Y0 = y, C = cells("a", Array.from({ length: top }, (_, i) => i + 1), (v) => (st.on && v === st.x ? (st.bad ? "red!" : "g2!") : st.raw && st.pr && st.pr.includes(v) ? "red!" : st.S && st.S.includes(v) ? "g2" : st.on && v < st.x ? "red~" : st.S && !st.on && !st.raw && st.S.length ? "-" : ""), { max: 42, idx: false }); if (st.pr && st.pr[1] <= top) { const d = C.X(st.pr[1] - 1) - C.X(st.pr[0] - 1); g.line("p", C.X(st.pr[0] - 1), Y0 - 2, C.X(st.pr[1] - 1), Y0 - 2, { c: st.bad || st.raw ? "red" : "soft", w: 2.4, dash: !st.bad && !st.raw, bend: Math.min(54, 12 + d * 0.22) }); } chips("z", [`k = ${k}`, ...(st.on ? [[`đã lấy ${st.S.length} / ${n}`, `taken ${st.S.length} / ${n}`], [`tổng ${st.s}`, `total ${st.s}`]] : [])], (_, i) => ["soft", "", "g2"][i], { size: 13 }); }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
