const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1319, Number of Operations to Make Network Connected. With n minus 1 cables or more there are always enough spare ones, since a cable inside a loop is not needed. Each move joins two groups, so the answer is groups minus one. Viewers play, pause, step or scrub, switch language, change speed and try random small networks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[0, 1], [1, 2], [0, 2], [2, 3], [0, 3], [4, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [[0, 1], [0, 2], [1, 2]]] },
    ex1: { name: ["Thiếu dây", "Not enough cables"], input: [6, [[0, 1], [0, 2], [0, 3], [1, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 8), E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r(0, 9) < (j < 5 ? 5 : 2)) E.push([i, j]); if (!E.length) E.push([0, 1]); return [n, E];
  },
  code: [
    ["số dây < n − 1     →     trả về −1          (không đủ dây dù cắm thế nào)", "cables < n − 1     →     return −1          (too few, however they are placed)"],
    ["số nhóm = n,     mỗi máy một nhóm riêng", "groups = n,     each computer on its own"],
    ["với mỗi dây u – v:", "for each cable u – v:"],
    ["    u và v khác nhóm:     gộp lại,     số nhóm − 1          (cùng nhóm thì dây này thừa)", "    different groups:     join them,     groups − 1          (same group: this cable is spare)"],
    ["trả về số nhóm − 1", "return groups − 1"],
  ],

  record([n, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const p = Array.from({ length: n }, (_, i) => i), f = (x) => { while (p[x] !== x) x = p[x]; return x; }, few = E.length < n - 1, T = [], sp = []; let cm = n; const cols = () => p.map((_, i) => f(i)); E.forEach(([u, v], j) => { const a = f(u), b = f(v), ok = a !== b; if (ok) { p[Math.max(a, b)] = Math.min(a, b); cm--; } else sp.push(j); if (T.length < 16) T.push({ j, u, v, ok, cm, F: cols(), sp: [...sp] }); }); const answer = few ? -1 : cm - 1, F = cols(), rt = [...new Set(F)].sort((a, b) => a - b), sm = n <= 9 && E.length <= 14, A = String(answer).replace("-", "−"), F0 = p.map((_, i) => i), mv = []; if (!few && sm) { const E2 = E.map((e) => [...e]), G = [...F]; for (let k = 1; k < rt.length; k++) { const j = sp[k - 1]; if (j == null) throw new Error("spare"); const from = E2[j]; E2[j] = [rt[0], rt[k]]; G.forEach((x, i) => { if (x === rt[k]) G[i] = rt[0]; }); mv.push({ j, from, to: [rt[0], rt[k]], E: E2.map((e) => [...e]), F: [...G] }); } }
    push(0, ["Nối cho mọi máy thông nhau", "Connect all the computers"], ["Mỗi thao tác rút <b>một dây đang có</b> rồi cắm vào giữa hai máy khác. Ít nhất mấy thao tác để máy nào cũng liên lạc được với nhau?", "Each move unplugs <b>an existing cable</b> and puts it between two other computers. How few moves until all can reach each other?"], { k: 0, F: F0 });
    push(0, few ? ["Không thể: −1", "Impossible: −1"] : [`${num(answer)} thao tác`, `${numE(answer)} move${es(answer)}`], few ? ["Có quá ít dây.", "There are too few cables."] : [`Đang có ${num(cm)} nhóm máy rời nhau.`, `There ${cm === 1 ? "is" : "are"} ${numE(cm)} separate group${es(cm)} now.`], { k: E.length, F });
    push(1, ["Thử rút dây này, cắm dây kia?", "Try unplugging this and plugging that?"], ["Số cách chọn dây và chỗ cắm <b>nhiều không đếm xuể</b>. Hãy đếm xem <b>cần gì</b> và <b>có gì</b>.", "There are <b>far too many</b> ways to choose cables and places. Count instead what is <b>needed</b> and what is <b>there</b>."], { k: 0, F: F0 });
    push(2, few ? [`${num(E.length)} dây &lt; ${num(n - 1)}`.replace("&lt;", "<"), `${numE(E.length)} cable${es(E.length)} < ${numE(n - 1)}`] : [`${num(E.length)} dây ≥ ${num(n - 1)}: đủ`, `${numE(E.length)} cable${es(E.length)} ≥ ${numE(n - 1)}: enough`], [`Nối ${num(n)} máy cần ít nhất <b>${num(n - 1)}</b> dây. ${few ? "Rút ra cắm lại không tạo thêm dây, nên <b>không thể</b>." : "Rút ra cắm lại không làm mất dây."}`, `Joining ${numE(n)} computers takes at least <b>${numE(n - 1)}</b> cable${es(n - 1)}. ${few ? "Moving cables makes no new ones, so it is <b>impossible</b>." : "Moving cables loses none."}`], { k: 0, F: F0, lines: [0] });
    if (!few && sm) { T.forEach((t) => push(2, t.ok ? [`Dây ${t.u}–${t.v}: gộp hai nhóm`, `Cable ${t.u}–${t.v}: joins two groups`] : [`Dây ${t.u}–${t.v}: dây thừa`, `Cable ${t.u}–${t.v}: a spare`], t.ok ? [`Còn <b>${t.cm}</b> nhóm.`, `<b>${t.cm}</b> group${es(t.cm)} left.`] : ["Hai máy đã thông nhau rồi. Rút dây này ra cũng không sao.", "The two are already connected. Unplugging this one does no harm."], { k: t.j + 1, j: t.j, F: t.F, sp: t.sp, cm: t.cm, lines: t.ok ? [2, 3] : [2] })); mv.forEach((m, i) => push(2, [`Dời ${m.from[0]}–${m.from[1]} thành ${m.to[0]}–${m.to[1]}`, `Move ${m.from[0]}–${m.from[1]} to ${m.to[0]}–${m.to[1]}`], [`Thao tác ${i + 1}: mỗi dây thừa nối thêm được <b>một nhóm</b>.`, `Move ${i + 1}: each spare cable brings in <b>one more group</b>.`], { k: E.length, j: m.j, E2: m.E, F: m.F, sp: sp.slice(i + 1), cm: cm - 1 - i, lines: [4] })); } else if (!few) push(2, ["Gộp nhóm theo từng dây", "Join groups cable by cable"], [`Còn ${num(cm)} nhóm.`, `${numE(cm)} group${es(cm)} remain.`], { k: 0, F: F0, lines: [2, 3] });
    end(few ? ["<b>−1</b>: không đủ dây.", "<b>−1</b>: not enough cables."] : [`${num(cm)} nhóm − 1 = <b>${num(answer)}</b>.`, `${numE(cm)} group${es(cm)} − 1 = <b>${numE(answer)}</b>.`], ["Mỗi dây một lần gộp gần như tức thì: <b>O(n + số dây)</b>.", "One nearly instant join per cable: <b>O(n + cables)</b>."], ["Đừng mô phỏng việc dời dây. Chỉ cần <b>đếm số nhóm</b>.", "Do not simulate the moves. Just <b>count the groups</b>."], mv.length ? { k: E.length, E2: mv[mv.length - 1].E, F: mv[mv.length - 1].F, lines: [4] } : { k: E.length, F, lines: few ? [0] : [4] });
    return { answer, steps, n, E: sm ? E : [], sm, out: A, few, answer };
  },

  draw(st, g, { n, E, sm, out, few, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mạng quá lớn để vẽ)", "(network too large to draw)"]); else { const R0 = n < 4 ? 56 : 82, r = 17, cy = y + R0 + r + 6, C = ["g0", "g1", "g3", "g4", "g2", "soft", "ink", "g1", "g3"], P = (i) => [W / 2 + R0 * 1.3 * Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / n), cy + R0 * Math.sin(-Math.PI / 2 + (2 * Math.PI * i) / n)], ES = st.E2 || E, one = new Set(st.F).size === 1; ES.forEach(([a, b], j) => { const [ax, ay] = P(a), [bx, by] = P(b), on = j < st.k, s = (st.sp || []).includes(j), cur = st.j === j; g.line("e" + j, ax, ay, bx, by, { c: s ? "red" : cur ? "g2" : on ? "soft" : "line", w: cur ? 4.5 : on ? 2.8 : 1.6, dash: s }); }); for (let i = 0; i < n; i++) { const [x, z] = P(i), c = one ? "g2" : C[st.F[i] % 9]; g.box("n" + i, x, z, 2 * r, 2 * r, { t: String(i), size: 16, bold: true, r, c, fill: "tint", on: st.j != null && ES[st.j].includes(i) }); } y = cy + R0 + r + 12; if (st.cm != null) chips("c", [g.t(["nhóm: ", "groups: "]) + st.cm, g.t(["dây thừa: ", "spare: "]) + (st.sp || []).length], (v, i) => (i ? "red" : "g0"), { size: 14.5, h: 28 }); }
    if (st.done) ans(few ? "−1" : [`${out} thao tác`, `${out} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
