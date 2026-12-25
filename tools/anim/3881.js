const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3881, Direction Assignments with Exactly K Visible People. On either side exactly one direction makes a person visible, so choosing directions is choosing who is seen: k out of n − 1, times 2 for the person at pos. Viewers play, pause, step or scrub, switch language, change speed and try random rows of people.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 1, 0] },
    ex1: { name: ["Đứng ở đầu hàng", "At the end of the row"], input: [4, 0, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7); return [n, r(0, n - 1), r(0, n - 1)];
  },
  code: [
    ["người khác pos:  đúng một trong hai hướng làm họ được thấy", "everyone but pos:  exactly one direction makes them visible"],
    ["số cách chọn ai được thấy = C(n − 1, k)", "ways to choose who is seen = C(n − 1, k)"],
    ["người ở pos quay hướng nào cũng được:   × 2", "the person at pos may face either way:   × 2"],
    ["return 2 · C(n − 1, k)  mod 1.000.000.007", "return 2 · C(n − 1, k)  mod 1,000,000,007"],
  ],

  record([n, pos, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = 1000000007n, pw = (b, e) => { let q = 1n; for (b %= M; e; e >>= 1n) { if (e & 1n) q = q * b % M; b = b * b % M; } return q; }; let u = 1n, d = 1n; for (let i = 1; i <= k; i++) { u = u * BigInt(n - 1 - k + i) % M; d = d * BigInt(i) % M; } const comb = Number(u * pw(d, M - 2n) % M), answer = Number(2n * BigInt(comb) % M);
    const oth = Array.from({ length: Math.min(n, 30) }, (_, i) => i).filter((i) => i !== pos), sets = []; const go = (s, f) => { if (sets.length >= 40) return; if (s.length === k) return void sets.push(s); for (let i = f; i < oth.length; i++) go([...s, oth[i]], i + 1); }; go([], 0);
    const c = `C(${n - 1}, ${k})`, L = pos, R = n - 1 - pos;
    push(0, ["Mỗi người quay trái hoặc phải", "Everyone faces left or right"], [`Người ở vị trí ${pos} thấy người bên trái nếu người đó <b>quay trái</b>, thấy người bên phải nếu người đó <b>quay phải</b>.`, `The person at ${pos} sees someone on the left who <b>faces left</b>, and someone on the right who <b>faces right</b>.`], { see: sets[0] || [] });
    push(0, [`Đếm số cách để thấy đúng ${k} người`, `Count the ways to see exactly ${k}`], [`Ở đây có <b>${num(answer)}</b> cách.`, `Here there are <b>${numE(answer)}</b> ways.`], { see: sets[0] || [] });
    push(1, ["Thử mọi cách quay?", "Try every arrangement?"], [`Có 2ⁿ cách quay. Với n = 100.000 thì <b>không thể</b>.`, "There are 2ⁿ arrangements. For n = 100,000 that is <b>impossible</b>."], { see: [] });
    push(1, ["Tách bên trái, bên phải?", "Split left and right?"], [`Có thể cộng theo số người thấy ở mỗi bên (${L} trái, ${R} phải), nhưng <b>không cần</b>.`, `We could sum over how many are seen on each side (${L} left, ${R} right), but there is <b>no need</b>.`], { see: [], side: true });
    push(2, ["Hướng nào làm họ được thấy?", "Which direction makes them seen?"], ["Bên trái thì quay trái, bên phải thì quay phải. Ai cũng có <b>đúng một hướng</b> như vậy.", "On the left, facing left; on the right, facing right. Everyone has <b>exactly one</b> such direction."], { see: oth.slice(), lines: [0] });
    push(2, ["Chọn hướng là chọn ai được thấy", "Choosing directions is choosing who is seen"], [`Chọn ${k} trong ${n - 1} người còn lại: ${c} = <b>${num(comb)}</b>. Vị trí ${pos} không ảnh hưởng gì.`, `Pick ${k} of the other ${n - 1}: ${c} = <b>${numE(comb)}</b>. The position ${pos} does not matter.`], { see: sets[0] || [], lines: [1] });
    const show = Math.min(sets.length, 6); if (n < 9) for (let i = 1; i <= show; i++) if (i <= 3 || i === show) push(2, [`Cách ${i}${sets.length > 6 ? "" : ` trên ${sets.length}`}`, `Choice ${i}${sets.length > 6 ? "" : ` of ${sets.length}`}`], k ? [`Thấy người ở vị trí <b>${sets[i - 1].join(", ")}</b>, những người khác quay ngược lại.`, `Seen: place${es(k)} <b>${sets[i - 1].join(", ")}</b>; the others face the other way.`] : ["Không thấy ai: mọi người đều quay <b>hướng ngược lại</b>.", "Nobody is seen: everyone faces <b>the other way</b>."], { see: sets[i - 1], rows: i, lines: [1] });
    push(2, [`Người ở ${pos} quay sao cũng được`, `The person at ${pos} faces anywhere`], [`Hướng của chính người đó không đổi số người thấy. Nhân đôi: 2 × ${num(comb)} = <b>${num(answer)}</b>.`, `Their own direction does not change the count. Double it: 2 × ${numE(comb)} = <b>${numE(answer)}</b>.`], { see: sets[0] || [], both: true, rows: n < 9 ? show : 0, cb: true, lines: [2] });
    end([`Có <b>${num(answer)}</b> cách.`, `There are <b>${numE(answer)}</b> ways.`], ["Tính C(n − 1, k) theo modulo: chỉ <b>k phép nhân</b> và một phép nghịch đảo.", "C(n − 1, k) modulo a prime: <b>k multiplications</b> and one inverse."], ["Khi mỗi phần tử có đúng một lựa chọn \"tốt\", đếm cách gán thành <b>đếm tập con</b>.", "When each item has exactly one \"good\" option, counting assignments becomes <b>counting subsets</b>."], { see: sets[0] || [], both: true, rows: n < 9 ? show : 0, cb: true, lines: [3] });
    return { answer, steps, n, pos, k, comb: num(comb), combE: numE(comb), a: num(answer), aE: numE(answer), sets: sets.slice(0, 6), more: sets.length > 6 };
  },

  draw(st, g, { n, pos, k, comb, combE, a, aE, sets, more }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = Math.min(n, 14), dir = (see, i) => (i === pos ? (st.both ? "↔" : "?") : (i < pos) === see.includes(i) ? "←" : "→"), row = (s) => Array.from({ length: N }, (_, i) => dir(s, i));
    chips("k", [`n = ${n}`, `pos = ${pos}`, `k = ${k}`], (v, i) => (i === 1 ? "g3" : ""));
    note("pn", ["hàng người (xanh lá: được thấy)", "the row (green: seen)"], { size: 13 }); cells("p", row(st.see), (v, i) => (i === pos ? "g3!" : st.side ? (i < pos ? "g0" : "g1") : st.see.includes(i) ? "g2" : ""), { max: 50, h: 40, size: 20 });
    if (st.rows) { note("rn", more ? ["vài cách chọn đầu tiên", "the first few choices"] : ["các cách chọn", "the choices"], { size: 13 }); table("r", sets.slice(0, st.rows).map(row), (v, i, j) => (j === pos ? "g3" : sets[i].includes(j) ? "g2" + (i === st.rows - 1 && !st.done && !st.cb ? "!" : "") : ""), { max: 40, h: 24, size: 15 }); }
    if (st.cb) chips("cb", [[`2 × C(${n - 1}, ${k}) = 2 × ${comb}`, `2 × C(${n - 1}, ${k}) = 2 × ${combE}`]], () => "g1"); if (st.done) ans([`đáp án ${a}`, `answer ${aE}`]);
    g.text("floor", 0, y, "");
  },
};
