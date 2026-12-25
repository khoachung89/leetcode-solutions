const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3240, Minimum Number of Flips to Make Binary Grid Palindromic II. Mirror symmetry in both directions splits the grid into groups of four, lone pairs on the middle lines and one center. Fours never upset the count of ones, so only the pairs decide whether it divides by 4. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 1, 0, 0], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]] },
    ex1: { name: ["Đối xứng rồi vẫn phải lật", "Symmetric, yet flips are needed"], input: [[[1], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(m > 3 ? 2 : 3, 5); return [arr(m, () => arr(n, () => r(0, 1)))];
  },
  code: [
    ["với mỗi nhóm 4 ô gương:   lật += min(số ô 1,   4 − số ô 1)", "for each group of 4 mirror cells:   flips += min(ones,   4 − ones)"],
    ["ô chính giữa (nếu có) phải là 0", "the exact center (if any) must be 0"],
    ["với mỗi cặp gương trên hàng giữa và cột giữa:", "for each mirror pair on the middle row or column:"],
    ["    khác nhau:   lệch += 1,     cùng là 1:   đôi += 2", "    different:   diff += 1,     both 1:   twos += 2"],
    ["lệch > 0:   lật += lệch          (tự chọn 00 hay 11 để vừa chia hết cho 4)", "diff > 0:   flips += diff          (choose 00 or 11 so that 4 divides)"],
    ["lệch = 0   và   đôi chia 4 dư 2:   lật += 2", "diff = 0   and   twos leaves remainder 2:   flips += 2"],
    ["trả về lật", "return flips"],
  ],

  record([G0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const G = G0.map((w) => [...w]), m = G.length, n = G[0].length, sm = m <= 5 && n <= 6, T = [], FL = []; let c = 0, df = 0, on = 0; const cp = () => G.map((w) => [...w]), set = (i, j, v) => { if (G[i][j] !== v) { G[i][j] = v; if (sm) FL.push(i * n + j); return 1; } return 0; }; for (let i = 0; i < m >> 1; i++) for (let j = 0; j < n >> 1; j++) { const X = [[i, j], [i, n - 1 - j], [m - 1 - i, j], [m - 1 - i, n - 1 - j]], o = X.reduce((s, [a, b]) => s + G[a][b], 0), v = o > 2 ? 1 : 0; let f = 0; for (const [a, b] of X) f += set(a, b, v); c += f; if (sm) T.push({ ty: 4, X: X.map(([a, b]) => a * n + b), o, f, v, c, G: cp(), FL: [...FL] }); } if (m % 2 && n % 2) { const i = m >> 1, j = n >> 1, o = G[i][j], f = set(i, j, 0); c += f; if (sm) T.push({ ty: 1, X: [i * n + j], o, f, c, G: cp(), FL: [...FL] }); }
    const PR = []; if (m % 2) for (let j = 0; j < n >> 1; j++) PR.push([[m >> 1, j], [m >> 1, n - 1 - j]]); if (n % 2) for (let i = 0; i < m >> 1; i++) PR.push([[i, n >> 1], [m - 1 - i, n >> 1]]); for (const [p, q] of PR) { const a = G[p[0]][p[1]], b = G[q[0]][q[1]]; if (a !== b) df++; else if (a) on += 2; if (sm) T.push({ ty: 2, X: [p, q].map(([x, z]) => x * n + z), a, b, c, df, on, G: cp(), FL: [...FL] }); } let need = on % 4 === 2; const add = df || (need ? 2 : 0); if (df) { for (const [p, q] of PR) if (G[p[0]][p[1]] !== G[q[0]][q[1]]) { const v = need ? 1 : 0; need = false; set(p[0], p[1], v); set(q[0], q[1], v); } } else if (need) for (const [p, q] of PR) if (G[p[0]][p[1]] === 1) { set(p[0], p[1], 0); set(q[0], q[1], 0); break; } const answer = c + add, ones = sm ? G.flat().reduce((a, b) => a + b, 0) : 0;
    push(0, ["Mọi hàng và mọi cột đều đối xứng", "Every row and column a mirror image"], ["Lật ít ô nhất, và <b>số ô 1 phải chia hết cho 4</b>.", "Flip as few cells as possible, and <b>the number of 1s must divide by 4</b>."], {});
    push(0, [`Lật ít nhất ${num(answer)} ô`, `At least ${numE(answer)} flip${es(answer)}`], sm ? [`Sau khi lật có ${num(ones)} ô 1. Ô viền đậm là ô đã lật.`, `Afterwards there are ${numE(ones)} ones. Thick edges mark flipped cells.`] : ["Đó là số lần lật ít nhất.", "That is the fewest possible."], { G: cp(), FL: [...FL] });
    push(1, ["Thử mọi cách lật?", "Try every set of flips?"], ["Có <b>2^(m·n)</b> cách.", "There are <b>2^(m·n)</b> of them."], {});
    push(2, ["Ô gương phải bằng nhau: chia nhóm", "Mirror cells must agree: form groups"], ["Mỗi màu là một nhóm. Nhóm 4 ô góp <b>0 hoặc 4</b> số 1, nên không ảnh hưởng tới chia hết.", "Each color is a group. A group of 4 adds <b>0 or 4</b> ones, so it never upsets the division."], { gr: true, c: 0, lines: [0] });
    T.forEach((t) => push(2, t.ty === 4 ? [`Nhóm 4 ô có ${num(t.o)} số 1: lật ${num(t.f)}`, `A group of 4 with ${numE(t.o)} one${es(t.o)}: ${numE(t.f)} flip${es(t.f)}`] : t.ty === 1 ? [`Ô chính giữa: ${t.o ? "lật về 0" : "đã là 0"}`, `The center: ${t.o ? "flip it to 0" : "already 0"}`] : [t.a !== t.b ? "Một cặp lệch nhau" : t.a ? "Một cặp cùng là 1" : "Một cặp cùng là 0", t.a !== t.b ? "A pair that differs" : t.a ? "A pair of ones" : "A pair of zeros"], t.ty === 4 ? [`Cho tất cả về <b>${t.v}</b> là rẻ nhất.`, `Turning all of them into <b>${t.v}</b> is cheapest.`] : t.ty === 1 ? ["Nó đứng một mình. Nếu là 1 thì tổng <b>lẻ</b>, không chia hết cho 4.", "It stands alone. A 1 would make the count <b>odd</b>, never divisible by 4."] : t.a !== t.b ? [`Sẽ tốn 1 lần lật, <b>chọn 00 hay 11 sau</b>. Lệch: ${num(t.df)}.`, `It costs 1 flip; <b>choose 00 or 11 later</b>. Differing: ${numE(t.df)}.`] : [`Không cần lật ngay. Số 1 trong các cặp giống nhau: ${num(t.on)}.`, `No flip for now. Ones in equal pairs: ${numE(t.on)}.`], { G: t.G, FL: t.FL, X: t.X, gr: true, c: t.c, lines: t.ty === 4 ? [0] : t.ty === 1 ? [1] : [2, 3] })); if (!sm) push(2, ["Xét từng nhóm", "Go group by group"], ["Nhóm 4 ô, ô giữa, rồi các cặp.", "Fours, the center, then the pairs."], { lines: [0, 1, 2, 3] });
    push(2, df ? [`${num(df)} cặp lệch: lật thêm ${num(df)}`, `${numE(df)} differing pair${es(df)}: ${numE(df)} more flip${es(df)}`] : add ? ["Thừa đúng một đôi 1: lật thêm 2", "One pair of ones too many: 2 more"] : ["Số ô 1 đã chia hết cho 4", "The ones already divide by 4"], df ? ["Nhờ được chọn 00 hay 11, luôn chỉnh được cho <b>chia hết cho 4</b>.", "Since each may become 00 or 11, the count <b>can always be made to fit</b>."] : add ? [`Có ${num(on)} số 1 ở các cặp, dư 2 khi chia 4. Phải <b>phá một cặp</b> thành 00.`, `The pairs hold ${numE(on)} ones, remainder 2 by 4. We must <b>break one pair</b> into 00.`] : ["Không cần lật thêm gì.", "Nothing more to flip."], { G: cp(), FL: [...FL], gr: true, c: answer, lines: df ? [4] : [5] });
    end([`Ít nhất <b>${num(answer)}</b> lần lật.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["Mỗi ô thuộc đúng một nhóm: <b>O(m × n)</b>.", "Each cell is in exactly one group: <b>O(m × n)</b>."], ["Đối xứng kèm điều kiện đếm? Xem <b>mỗi loại nhóm góp bao nhiêu</b>.", "Symmetry plus a counting rule? See <b>how much each kind of group adds</b>."], { G: cp(), FL: [...FL], lines: [6] });
    return { answer, steps, G0, m, n, sm };
  },

  draw(st, g, { G0, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const Q = st.G || G0, u = Math.min(52, (W - 20) / n), y0 = y + u / 2, co = ["g0", "g1", "g3", "g4", "g2", "soft"], gid = (i, j) => { const a = Math.min(i, m - 1 - i), b = Math.min(j, n - 1 - j); return a * Math.ceil(n / 2) + b; }, FL = new Set(st.FL || []); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const c = i * n + j, k = co[gid(i, j) % 6], cur = st.X && st.X.includes(c); g.box("c" + c, W / 2 + (j - (n - 1) / 2) * u, y0 + i * u, u - 6, u - 6, { t: Q[i][j], size: 18, bold: true, r: 6, ...look(st.gr ? (st.X && !cur ? k + "-" : k + (cur || !st.X && FL.has(c) ? "!" : "")) : FL.has(c) ? "g2!" : Q[i][j] ? "g0" : "") }); } y = y0 + (m - 1) * u + u / 2 + 6; if (st.c != null) chips("z", [[`đã lật: ${st.c}`, `flips: ${st.c}`]], () => "g4"); }
    if (st.done) ans([`${answer} lần`, `${answer} flip${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
