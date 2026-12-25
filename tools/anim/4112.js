const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4112, Maximize Score After Zeroing Subtrees. Every inner node of a tree sacrifices one child subtree, by choice or by force. From the leaves up, each node keeps the best total of its subtree and gives up its weakest child. Viewers play, pause, step or scrub, switch language, change speed and try random trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 0, 0, 1, 2, 3, 3], [1, 1, 0, 0, 1, 1, 0, 1], [5, 6, 1, 2, 3, 2, 3, -3]] },
    ex1: { name: ["Không phải xóa gì", "Nothing to remove"], input: [[-1, 0, 0, 1], [0, 0, 0, 0], [1, 2, 3, 4]] },
    ex2: { name: ["Bắt buộc xóa hết", "Forced all the way"], input: [[-1, 0, 1, 1], [1, 1, 0, 0], [4, 2, 5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), p = [-1]; for (let i = 1; i < n; i++) p.push(r(Math.max(0, i - 4), i - 1)); return [p, arr(n, () => r(0, 1)), arr(n, () => r(-5, 9))];
  },
  code: [
    ["với mỗi đỉnh u, từ lá lên gốc:", "for each node u, from the leaves up:"],
    ["    giữ = tổng tốt[v] của các con v", "    keep = sum of best[v] over the children v"],
    ["    yếu = tốt[v] nhỏ nhất trong các con", "    weak = smallest best[v] among the children"],
    ["    op[u] = 1 (bắt buộc): giữ −= yếu", "    op[u] = 1 (forced): keep −= weak"],
    ["    op[u] = 0 (tùy chọn): giữ −= yếu nếu yếu < 0", "    op[u] = 0 (optional): keep −= weak if weak < 0"],
    ["    tốt[u] = score[u] + giữ", "    best[u] = score[u] + keep"],
    ["return tốt[gốc]", "return best[root]"],
  ],

  record([P, O, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, K = P.map(() => []); P.forEach((p, i) => { if (p >= 0) K[p].push(i); }); const ord = [0]; for (let q = 0; q < ord.length; q++) for (const v of K[ord[q]]) ord.push(v);
    const B = [], cut = Array(n).fill(-1), log = []; for (let q = n - 1; q >= 0; q--) { const u = ord[q]; let t = 0, w = -1; for (const v of K[u]) { t += B[v]; if (w < 0 || B[v] < B[w]) w = v; } const drop = w >= 0 && (O[u] || B[w] < 0); if (drop) { t -= B[w]; cut[u] = w; } B[u] = S[u] + t; log.push({ u, w, drop }); }
    const answer = B[0], dead = Array(n).fill(false); for (const u of ord) for (const v of K[u]) dead[v] = dead[u] || cut[u] === v; const all = S.reduce((a, b) => a + b, 0), f = (x) => String(x).replace("-", "−"), par = (x) => (x < 0 ? `(${f(x)})` : x), lazy = (() => { const d = Array(n).fill(false); for (const u of ord) { let w = -1; for (const v of K[u]) if (w < 0 || S[v] < S[w]) w = v; for (const v of K[u]) d[v] = d[u] || v === w && (O[u] || S[w] < 0); } return { d, v: S.reduce((a, s, i) => a + (d[i] ? 0 : s), 0) }; })();
    push(0, ["Cây điểm số", "A tree of scores"], ["Mỗi đỉnh có con phải chọn <b>một đứa con</b> rồi xóa cả nhánh của nó về 0. Đỉnh viền đỏ: <b>bắt buộc</b>. Đỉnh thường: có thể bỏ qua.", "Each node with children picks <b>one child</b> and wipes that child's whole branch to 0. Red nodes: <b>forced</b>. Plain nodes may skip."], {});
    push(0, ["Giữ được nhiều điểm nhất là bao nhiêu?", "What is the most we can keep?"], [`Nhiều nhất <b>${num(answer)}</b> điểm (nhánh mờ là nhánh bị xóa).`, `At most <b>${numE(answer)}</b> point${es(answer)} (faded branches are wiped).`], { dead });
    push(1, ["Xóa đứa con có điểm thấp nhất?", "Wipe the child with the lowest score?"], lazy.v < answer ? [`Chỉ nhìn điểm của đứa con mà quên cả nhánh dưới nó thì chỉ còn <b>${f(lazy.v)}</b>, thua ${f(answer)}.`, `Looking at the child's own score and ignoring its branch leaves <b>${f(lazy.v)}</b>, below ${f(answer)}.`] : ["Ở đây tình cờ đúng. Nhưng đứa con điểm thấp có thể giữ một <b>nhánh rất giá trị</b> bên dưới.", "It works here by luck. But a low child may hold a <b>very valuable branch</b> below it."], { dead: lazy.d, bad: lazy.v < answer });
    push(2, ["Hỏi mỗi nhánh: giữ được tối đa bao nhiêu?", "Ask each branch: what can it keep?"], ["Nhánh nào đã bị xóa thì mọi thứ bên trong <b>không còn ý nghĩa</b>. Vậy mỗi đỉnh chỉ cần một số: điểm tốt nhất của nhánh mình nếu <b>không bị xóa</b>.", "Once a branch is wiped, nothing inside it <b>matters</b>. So each node needs one number: the best total of its branch if it is <b>not wiped</b>."], { k: 0, lines: [0] });
    log.forEach(({ u, w, drop }, q) => { const c = K[u]; push(2, [`Đỉnh ${u}: tốt nhất ${f(B[u])}`, `Node ${u}: best ${f(B[u])}`], !c.length ? [`Là lá, giữ nguyên điểm của nó: <b>${f(S[u])}</b>.`, `A leaf keeps its own score: <b>${f(S[u])}</b>.`] : [`Các con cho ${c.map((v) => f(B[v])).join(", ")}. ${O[u] ? `Bắt buộc xóa, bỏ nhánh yếu nhất ${f(B[w])}.` : drop ? `Nhánh ${f(B[w])} âm, xóa đi thì lời.` : "Không bắt buộc và không nhánh nào âm, giữ hết."} ${f(S[u])}${c.filter((v) => cut[u] !== v).map((v) => " + " + par(B[v])).join("")} = <b>${f(B[u])}</b>.`, `The children offer ${c.map((v) => f(B[v])).join(", ")}. ${O[u] ? `Forced: drop the weakest, ${f(B[w])}.` : drop ? `The branch worth ${f(B[w])} is negative, so wiping it pays.` : "Not forced and nothing is negative, so keep all."} ${f(S[u])}${c.filter((v) => cut[u] !== v).map((v) => " + " + par(B[v])).join("")} = <b>${f(B[u])}</b>.`], { k: q + 1, u, w: drop ? w : -1, lines: c.length ? [1, 2, O[u] ? 3 : 4, 5] : [0, 5] }); });
    end([`Số ở gốc: <b>${num(answer)}</b>.`, `The number at the root: <b>${numE(answer)}</b>.`], ["Mỗi đỉnh được xét một lần cùng cha của nó: <b>O(n)</b>.", "Each node is looked at once with its parent: <b>O(n)</b>."], ["Trên cây, hãy để mỗi nhánh <b>báo lên một con số</b>. Cha chỉ việc so các con số đó.", "On trees, let every branch <b>report one number</b>. The parent only compares those numbers."], { dead, k: n, lines: [6] });
    return { answer, steps, P, O, S, B, K, rank: log.map((l) => l.u) };
  },

  draw(st, g, { P, O, S, B, K, rank, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (x) => String(x).replace("-", "−"), dn = (i) => st.dead && st.dead[i], known = (i) => st.k !== undefined && rank.indexOf(i) < st.k;
    y = 4; tree("n", P, (i) => (dn(i) ? "-" : i === st.u ? "g0!" : i === st.w ? "red!" : st.dead ? (st.bad ? "red" : "g2") : O[i] && K[i].length ? "red" : ""), { t: (i) => f(S[i]), r: 18, dy: 66, sub: (i) => (known(i) ? f(B[i]) : ""), subc: "g2", e: (i) => (dn(i) ? "red~" : i === st.w ? "red!" : "") });
    note("lg", st.k !== undefined ? ["trong vòng: điểm, bên dưới: tốt nhất của nhánh", "inside: score, below: best of the branch"] : ["trong vòng: điểm của đỉnh", "inside: the node's score"]);
    if (st.k === undefined && !st.dead) note("l2", ["đỏ: bắt buộc xóa một nhánh con", "red: must wipe one child branch"], { c: "red" });
    if (st.done) ans([`đáp án ${f(answer)}`, `answer ${f(answer)}`]);
    g.text("floor", 0, y, "");
  },
};
