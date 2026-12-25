const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3153, Sum of Digit Differences of All Pairs. Digit places do not influence each other, so handle one column at a time. In a column, a digit seen c times differs from the other n − c numbers, and summing c × (n − c) counts each pair twice. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of numbers of equal length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1325, 1372, 2325, 1305, 1475]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[13, 23, 12]] },
    ex1: { name: ["Các số đều giống nhau", "All numbers equal"], input: [[10, 10, 10, 10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const d = r(2, 4); return [arr(r(3, 6), () => +(String(r(1, 3)) + arr(d - 1, () => r(0, 3)).join("")))];
  },
  code: [
    ["tổng = 0", "total = 0"],
    ["với mỗi cột chữ số:", "for each digit column:"],
    ["    đếm mỗi chữ số d xuất hiện c lần trong cột", "    count how many times c each digit d appears in it"],
    ["    số cặp khác nhau = tổng các   c × (n − c),   chia 2", "    differing pairs = sum of   c × (n − c),   halved"],
    ["    tổng += số cặp khác nhau", "    total += differing pairs"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.map(String), d = S[0].length, sm = n <= 7 && d <= 6, T = []; let answer = 0; for (let j = 0; j < d; j++) { const C = Array(10).fill(0); for (const w of S) C[+w[j]]++; const p = C.reduce((s, c) => s + c * (n - c), 0) / 2; answer += p; if (sm) T.push({ j, p, G: C.map((c, v) => [v, c]).filter((g) => g[1]), a: answer }); }
    push(0, ["So chữ số của mọi cặp số", "Compare digits of every pair"], ["Với mỗi cặp, đếm số <b>vị trí có chữ số khác nhau</b>. Cộng lại cho mọi cặp.", "For each pair count the <b>places where the digits differ</b>. Add it up over all pairs."], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], ["Mỗi cột chữ số góp một phần.", "Each digit column adds its share."], sm ? { P: T.map((t) => t.p) } : {});
    push(1, ["Ghép mọi cặp rồi so?", "Compare every pair?"], ["Có tới <b>5 tỉ</b> cặp, mỗi cặp tới 9 chữ số.", "Up to <b>5 billion</b> pairs with up to 9 digits each."], {});
    push(2, ["Xét từng cột chữ số", "Take one column at a time"], [`Các cột độc lập. Trong một cột, chữ số có c lần sẽ khác với <b>${n} − c</b> số còn lại.`, `Columns are independent. In a column, a digit seen c times differs from the other <b>${n} − c</b> numbers.`], { P: [], a: 0, lines: [0] });
    T.forEach((t) => { const e = t.G.map(([, c]) => `${c}×${n - c}`).join(" + "); push(2, [`Cột ${t.j + 1}: ${num(t.p)} cặp khác nhau`, `Column ${t.j + 1}: ${numE(t.p)} differing pair${es(t.p)}`], [`(${e}) / 2 = <b>${num(t.p)}</b>. Chia 2 vì mỗi cặp bị đếm hai lần.`, `(${e}) / 2 = <b>${numE(t.p)}</b>. Halved, since each pair is counted twice.`], { j: t.j, G: t.G, a: t.a, P: T.slice(0, t.j + 1).map((q) => q.p), lines: [1, 2, 3, 4] }); }); if (!sm) push(2, ["Mỗi cột một bảng đếm 10 ô", "Ten counters per column"], ["Không cần ghép cặp nào.", "No pair is ever formed."], { lines: [1, 2, 3, 4] });
    end([sm && d > 1 ? `${T.map((t) => t.p).join(" + ")} = <b>${num(answer)}</b>.` : `Tổng là <b>${num(answer)}</b>.`, sm && d > 1 ? `${T.map((t) => t.p).join(" + ")} = <b>${numE(answer)}</b>.` : `The total is <b>${numE(answer)}</b>.`], ["n số, mỗi số D chữ số: <b>O(n × D)</b>.", "n numbers of D digits: <b>O(n × D)</b>."], ["Tổng trên <b>mọi cặp</b>? Hỏi mỗi nhóm góp bao nhiêu, đừng ghép từng cặp.", "A sum over <b>all pairs</b>? Ask what each group adds, do not form the pairs."], { P: sm ? T.map((t) => t.p) : [], lines: [5] });
    return { answer, steps, A, S: sm ? S : [], n, d, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, S, n, d, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "g2"], G = st.G || [], cl = (v) => co[G.findIndex((g) => g[0] === +v) % 5], X = table("t", S.map((w) => [...w]), (c, i, j) => (st.j === j ? cl(c) + "!" : st.j != null ? "-" : ""), { max: 46, h: 30, size: 18 }); if (st.P && st.P.length) { y += 2; for (let j = 0; j < st.P.length; j++) g.box("p" + j, X.X(j), y + 13, Math.min(X.c - 2, 44), 24, { t: st.P[j], size: 14, bold: true, r: 5, ...look(j === st.j ? "g2!" : "g2") }); y += 30; note("pn", ["số cặp khác nhau của mỗi cột", "differing pairs per column"], { size: 13 }); } if (st.G) chips("g", G.map(([v, c]) => [`chữ số ${v}: ${c}`, `digit ${v}: ${c}`]), (_, i) => co[i % 5], { size: 13 }); if (st.a != null) chips("z", [[`tổng: ${st.a}`, `total: ${st.a}`]], () => "g4"); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
