const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4021, Minimum Operations to Make a Rotated Palindrome I. Rotations can all be done first, so try each number of rotations and add the cheapest way round the alphabet for every mirrored pair of letters. Viewers play, pause, step or scrub, switch language, change speed and try random words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["gnogo"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc"] },
    ex1: { name: ["Đi vòng qua z", "Round past z"], input: ["yb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join("")];
  },
  code: [
    ["tốt = ∞", "best = ∞"],
    ["với xoay = 0 … n − 1:", "for rot = 0 … n − 1:"],
    ["    phí = xoay", "    cost = rot"],
    ["    với mỗi cặp chữ đối xứng (a, b) sau khi xoay:", "    for each mirrored pair (a, b) after rotating:"],
    ["        phí += min((a − b) mod 26, (b − a) mod 26)", "        cost += min((a − b) mod 26, (b − a) mod 26)"],
    ["    tốt = min(tốt, phí)", "    best = min(best, cost)"],
    ["return tốt", "return best"],
  ],

  record([S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, code = (x) => x.charCodeAt(0), md = (v) => ((v % 26) + 26) % 26; let best = 1e9;
    const T = [...S].map((_, k) => { const s = S.slice(k) + S.slice(0, k), P = []; for (let i = 0; i < n >> 1; i++) { const a = code(s[i]), b = code(s[n - 1 - i]); P.push(Math.min(md(a - b), md(b - a))); } const c = P.reduce((u, v) => u + v, 0); best = Math.min(best, k + c); return { k, s, P, c, sum: k + c, best }; });
    const answer = best, w = T.find((t) => t.sum === answer), fin = (t) => { const L = [...t.s]; for (let i = 0; i < n >> 1; i++) { const a = L[i], b = L[n - 1 - i]; if (md(code(b) - code(a)) <= md(code(a) - code(b))) L[i] = b; else L[n - 1 - i] = a; } return L.join(""); }, F = fin(w), t0 = T[0];
    push(0, ["Hai loại thao tác, mỗi loại tốn 1", "Two operations, each costs 1"], ["Tăng một chữ lên chữ kế tiếp (sau z là a), hoặc <b>xoay trái</b>: đưa chữ đầu xuống cuối.", "Raise one letter to the next (after z comes a), or <b>rotate left</b>: move the first letter to the end."], { t: 0 });
    push(0, ["Biến chuỗi thành palindrome", "Turn the string into a palindrome"], [`Rẻ nhất là <b>${answer}</b>: xoay ${w.k} lần được "${w.s}", rồi tăng chữ ${w.c} lần thành "<b>${F}</b>".`, `The cheapest way costs <b>${answer}</b>: rotate ${w.k} time${es(w.k)} to get "${w.s}", then raise letters ${w.c} time${es(w.c)} into "<b>${F}</b>".`], { t: w.k, fin: F });
    push(1, ["Không cần xoay?", "Skip the rotations?"], t0.sum > answer ? [`Giữ nguyên "${S}" thì phải tăng chữ <b>${t0.c}</b> lần. Xoay ${w.k} lần trước chỉ hết ${answer}.`, `Leaving "${S}" as it is needs <b>${t0.c}</b> raises. Rotating ${w.k} time${es(w.k)} first brings it to ${answer}.`] : ["Ở đây không xoay là tốt nhất, nhưng có chuỗi chỉ cần xoay một chút là <b>gần thành palindrome</b>.", "Here no rotation is best, but some strings are <b>almost palindromes</b> after a small turn."], { t: 0, P: true, bad: t0.sum > answer });
    push(1, ["Thử mọi dãy thao tác?", "Try every sequence of operations?"], ["Xen kẽ tăng và xoay cho vô số dãy. Nhưng tăng chữ <b>trước hay sau khi xoay đều như nhau</b>.", "Mixing raises and rotations gives countless sequences. But raising <b>before or after rotating is the same</b>."], { t: 0 });
    push(2, ["Xoay trước, tăng sau", "Rotate first, raise later"], [`Dồn mọi phép xoay lên đầu. Xoay ${n} lần thì về như cũ, nên chỉ có <b>${n}</b> trường hợp: xoay 0 đến ${n - 1} lần.`, `Move all rotations to the front. After ${n} rotations we are back, so only <b>${n}</b> cases remain: 0 to ${n - 1}.`], { t: 0, lines: [0, 1, 2] });
    { const a = S[0], b = S[n - 1], u = md(code(b) - code(a)), v = md(code(a) - code(b)); push(2, ["Mỗi cặp đối xứng tính riêng", "Each mirrored pair stands alone"], a === b ? [`Chẳng hạn ${a} và ${b} đã bằng nhau, tốn <b>0</b>. Nếu khác, tăng chữ nào đi <b>đường ngắn hơn</b>.`, `For example ${a} and ${b} are already equal and cost <b>0</b>. If not, raise whichever goes <b>the shorter way</b>.`] : [`${a} lên ${b} mất ${u} bước, ${b} lên ${a} mất ${v} bước (vòng qua z). Lấy đường ngắn: <b>${Math.min(u, v)}</b>.`, `${a} up to ${b} takes ${u}, ${b} up to ${a} takes ${v} (round past z). Take the shorter: <b>${Math.min(u, v)}</b>.`], { t: 0, P: true, one: 0, lines: [3, 4] }); }
    T.slice(0, 9).forEach((t) => push(2, [`Xoay ${t.k} lần: tổng ${t.sum}`, `Rotate ${t.k} time${es(t.k)}: total ${t.sum}`], [`Chuỗi thành "${t.s}". Xoay ${t.k} + các cặp ${t.P.join(" + ")} = <b>${t.sum}</b>. Tốt nhất ${t.best}.`, `The string is "${t.s}". Rotations ${t.k} + pairs ${t.P.join(" + ")} = <b>${t.sum}</b>. Best ${t.best}.`], { t: t.k, P: true, tab: t.k, lines: [1, 2, 3, 4, 5] }));
    end([`Ít nhất <b>${answer}</b> thao tác, thành "${F}".`, `The fewest is <b>${answer}</b> operation${es(answer)}, giving "${F}".`], ["2.000 cách xoay × 1.000 cặp: khoảng <b>2 triệu</b> phép tính.", "2,000 rotations × 1,000 pairs: about <b>2 million</b> steps."], ["Khi thứ tự thao tác không quan trọng, hãy <b>sắp chúng lại cho dễ tính</b>.", "When the order of operations does not matter, <b>arrange them so they are easy to count</b>."], { t: w.k, tab: n, fin: F, lines: [6] });
    return { answer, steps, S, T, n };
  },

  draw(st, g, { S, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const t = T[st.t], top = st.P ? 44 : 6; note("sn", t.k ? [`xoay trái ${t.k} lần`, `rotated left ${t.k} time${t.k === 1 ? "" : "s"}`] : ["chuỗi ban đầu", "the string as given"]); const y0 = y + top; y = y0;
    const hot = (i) => st.P && (st.one === undefined || i === 0 || i === n - 1) && i !== n - 1 - i, c = cells("s", [...t.s], (v, i) => (hot(i) ? "g" + (Math.min(i, n - 1 - i) % 4) : ""), { idx: false, max: 50 });
    if (st.P) t.P.forEach((p, i) => { if (st.one !== undefined && i) return; const h = Math.max(8, 38 - i * 13), a = c.X(i), b = c.X(n - 1 - i), k = "g" + (i % 4); g.line("a" + i, a, y0, a, y0 - h, { c: k }); g.line("b" + i, a, y0 - h, b, y0 - h, { c: k }); g.line("c" + i, b, y0 - h, b, y0, { c: k }); });
    if (st.P) chips("p", (st.one !== undefined ? t.P.slice(0, 1) : t.P).map((p, i) => `${t.s[i]} ${t.s[n - 1 - i]}: ${p}`), (v, i) => "g" + (i % 4));
    if (st.fin) { note("fn", ["sau khi tăng chữ", "after raising letters"]); cells("f", [...st.fin], (v, i) => (v !== t.s[i] ? "g2!" : "g2"), { idx: false, max: 50 }); }
    if (st.tab !== undefined && n < 10) table("t", [T.map((q) => q.k), T.map((q) => (q.k <= st.tab ? q.c : "")), T.map((q) => (q.k <= st.tab ? q.sum : ""))], (v, i, j) => (j > st.tab ? "-" : i === 2 && v === T[Math.min(st.tab, n - 1)].best ? "g2!" : j === st.tab ? "g0" : ""), { side: [["xoay", "rotate"], ["tăng", "raise"], ["tổng", "total"]], sw: 48, max: 44, h: 32 });
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
