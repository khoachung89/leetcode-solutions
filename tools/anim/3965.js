const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3965, Finish Time of Tasks I. Each task waits for its children and pays extra for the gap between the earliest and the latest one, so finish times rise from the leaves to the root without recursion. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], [2, 1, 3, 4, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, [[0, 1], [0, 2]], [4, 7, 6]] },
    ex1: { name: ["Một chuỗi thẳng", "A straight chain"], input: [4, [[0, 1], [1, 2], [2, 3]], [1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), e = []; for (let v = 1; v < n; v++) e.push([r(0, v - 1), v]); return [n, e, arr(n, () => r(1, 9))];
  },
  code: [
    ["con[] từ các cạnh", "children[] from the edges"],
    ["thứ_tự = duyệt từng tầng từ gốc 0        (cha trước con)", "order = level by level from root 0        (parents first)"],
    ["với mỗi u trong thứ_tự, đi NGƯỢC:        (con trước cha)", "for each u in order, BACKWARDS:        (children first)"],
    ["    nếu u là lá:   xong[u] = base[u]", "    if u is a leaf:   finish[u] = base[u]"],
    ["    ngược lại:   sớm, muộn = min, max xong của các con", "    otherwise:   early, late = min, max finish of the children"],
    ["        xong[u] = muộn + (muộn − sớm) + base[u]", "        finish[u] = late + (late − early) + base[u]"],
    ["return xong[0]", "return finish[0]"],
  ],

  record([n, E, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const kids = B.map(() => []), F = B.map(() => -1); E.forEach(([a, b]) => { kids[a].push(b); F[b] = a; }); const Q = [0]; for (const u of Q) for (const v of kids[u]) Q.push(v); const T = Array(n).fill(0), log = [...Q].reverse().map((u) => { const k = kids[u].map((v) => T[v]); if (!k.length) { T[u] = B[u]; return { u, leaf: true }; } const lo = Math.min(...k), hi = Math.max(...k); T[u] = hi + (hi - lo) + B[u]; return { u, lo, hi, one: k.length === 1 }; });
    const answer = T[0], pick = log.find((l) => !l.leaf && l.hi > l.lo), deep = log.at(-1);
    push(0, ["Việc cha chờ mọi việc con", "A parent waits for its children"], ["Số trong nút là thời gian cơ sở. Lá xong đúng lúc đó. Việc khác chỉ tính được khi <b>mọi con đã xong</b>.", "The number in a node is its base time. A leaf finishes then. Any other task must wait until <b>all children are done</b>."], {});
    push(0, ["Con xong lệch nhau thì phạt thêm", "Uneven children cost extra"], [`Xong = muộn nhất + (muộn nhất − sớm nhất) + cơ sở. Gốc xong lúc <b>${num(answer)}</b>.`, `Finish = latest + (latest − earliest) + base. The root finishes at <b>${numE(answer)}</b>.`], { all: true });
    push(1, ["Chỉ lấy con muộn nhất?", "Only the latest child?"], pick ? [`Ở nút ${pick.u} các con xong từ ${pick.lo} đến ${pick.hi}: còn phải cộng thêm <b>${pick.hi - pick.lo}</b> vì lệch nhau.`, `At node ${pick.u} the children finish from ${pick.lo} to ${pick.hi}: another <b>${pick.hi - pick.lo}</b> is added for the gap.`] : ["Ở đây các con không lệch nhau. Nếu lệch thì còn phải <b>cộng thêm khoảng lệch</b>.", "Here the children do not differ. When they do, <b>the gap is added too</b>."], {});
    push(1, ["Đệ quy từ gốc?", "Recurse from the root?"], ["Cây có thể là một chuỗi 100.000 nút: đệ quy sâu như vậy <b>tràn ngăn xếp</b>.", "The tree may be a chain of 100,000 nodes: recursion that deep <b>overflows the stack</b>."], {});
    push(2, ["Ghi thứ tự từng tầng", "Write down the level order"], [`Đi từng tầng từ gốc: ${Q.slice(0, 10).join(", ")}. Cha luôn đứng <b>trước</b> con.`, `Level by level from the root: ${Q.slice(0, 10).join(", ")}. A parent always comes <b>before</b> its children.`], { ord: 0, lines: [0, 1] });
    log.slice(0, 10).forEach((l, i) => push(2, [`Nút ${l.u}: xong lúc ${num(T[l.u])}`, `Node ${l.u}: done at ${numE(T[l.u])}`], l.leaf ? [`Là lá, xong đúng lúc <b>${num(B[l.u])}</b>.`, `A leaf, done at <b>${numE(B[l.u])}</b>.`] : l.one ? [`Một con, không lệch: ${num(l.hi)} + 0 + ${num(B[l.u])} = <b>${num(T[l.u])}</b>.`, `One child, no gap: ${numE(l.hi)} + 0 + ${numE(B[l.u])} = <b>${numE(T[l.u])}</b>.`] : [`Con xong từ ${num(l.lo)} đến ${num(l.hi)}: ${num(l.hi)} + ${num(l.hi - l.lo)} + ${num(B[l.u])} = <b>${num(T[l.u])}</b>.`, `Children end from ${numE(l.lo)} to ${numE(l.hi)}: ${numE(l.hi)} + ${numE(l.hi - l.lo)} + ${numE(B[l.u])} = <b>${numE(T[l.u])}</b>.`], { ord: i + 1, u: l.u, lines: l.leaf ? [2, 3] : [2, 4, 5] }));
    end([`Gốc xong lúc <b>${num(answer)}</b>.`, `The root finishes at <b>${numE(answer)}</b>.`], ["Mỗi nút và mỗi cạnh được xét <b>một lần</b>.", "Each node and each edge is handled <b>once</b>."], ["Thứ tự từng tầng <b>đọc ngược lại</b> cho ta con trước cha, khỏi cần đệ quy.", "Level order <b>read backwards</b> gives children before parents, with no recursion."], { all: true, lines: [6] });
    return { answer, steps, n, F, B, T, Q, kids };
  },

  draw(st, g, { n, F, B, T, Q, kids, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rev = [...Q].reverse(), has = (u) => st.all || (st.ord !== undefined && rev.indexOf(u) < st.ord), ch = st.u !== undefined ? kids[st.u] : [];
    tree("t", F, (i) => (i === st.u ? "g2!" : ch.includes(i) ? "g1!" : has(i) ? "g2" : ""), { t: (i) => B[i], sub: (i) => (has(i) ? T[i] : `#${i}`), subc: "ink", dy: n > 4 && Math.max(...F) > 4 ? 56 : 58, r: 17, e: (i) => (F[i] === st.u ? "g1!" : "") });
    note("n", st.ord ? ["trong nút: cơ sở; dưới nút: lúc xong", "inside: base; below: finish time"] : st.all ? ["dưới nút: lúc xong", "below: finish time"] : ["trong nút: cơ sở; dưới nút: số thứ tự", "inside: base time; below: label"], { size: 13 });
    if (st.ord !== undefined) { note("qn", ["thứ tự từng tầng, đọc từ phải sang", "level order, read from the right"], { size: 13 }); cells("q", Q, (v) => (v === st.u ? "g2!" : has(v) ? "g2" : ""), { idx: false, max: 40, h: 32 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
