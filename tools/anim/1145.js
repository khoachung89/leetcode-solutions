const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1145, Binary Tree Coloring Game. The first player's node splits the tree into at most three regions, each with a single door. The second player stands at the door of the largest one and owns it, so only sizes matter. Viewers play, pause, step or scrub, switch language, change speed and try random small trees and first moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6, 7, 8, null, null, 9, 10, null, null, 11], 11, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 11, 3] },
    ex1: { name: ["Không thắng được", "Cannot win"], input: [[1, 2, 3, 4, 5, 6, 7], 7, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = 2 * r(0, 5) + 1, out = [1]; let open = 1, k = 1; while (k < n) { open--; for (let s = 0; s < 2 && k < n; s++) { if (r(0, 3) === 0 && (open > 0 || s === 0)) out.push(null); else { out.push(++k); open++; } } } return [out, n, r(1, n)];
  },
  code: [
    ["tìm nút x", "find node x"],
    ["trái = số nút trong cây con trái của x", "left = nodes in x's left subtree"],
    ["phải = số nút trong cây con phải của x", "right = nodes in x's right subtree"],
    ["trên = n − trái − phải − 1          (mọi nút còn lại, qua cha của x)", "above = n − left − right − 1          (all others, reached through x's parent)"],
    ["trả về:     lớn nhất(trái, phải, trên) × 2 > n", "return:     max(left, right, above) × 2 > n"],
  ],

  record([L, n, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const D = Math.max(...N.map((t) => t.d)) + 1, sm = n <= 13 && D <= 6, X0 = N.findIndex((t) => t.v === x), rg = Array(n).fill(2), fill = (u, g) => { const s = [u]; let k = 0; while (s.length) { const q = s.pop(); if (q < 0) continue; k++; rg[q] = g; s.push(N[q].l, N[q].r); } return k; }; const a = fill(N[X0].l, 0), b = fill(N[X0].r, 1); rg[X0] = 3; const u = n - a - b - 1, Z = [a, b, u], m = Math.max(a, b, u), w = Z.indexOf(m), door = m ? [N[X0].l, N[X0].r, N[X0].p][w] : -1, answer = m * 2 > n, nm = [["cây con trái", "left subtree"], ["cây con phải", "right subtree"], ["phía trên", "part above"]];
    push(0, [`Người 1 đã chọn nút ${x}`, `Player 1 has taken node ${x}`], [`Hai người lần lượt tô nút <b>kề với nút của mình</b>. Người 2 chọn nút đầu tiên ở đâu để chắc chắn được <b>nhiều hơn nửa</b> trong ${num(n)} nút?`, `Players take turns colouring a node <b>next to one of their own</b>. Can player 2 pick a first node that surely gives <b>more than half</b> of the ${numE(n)}?`], { k: 0 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [`Chọn nút <b>${N[door].v}</b> là thắng.`, `Taking node <b>${N[door].v}</b> wins.`] : ["Đứng ở đâu cũng không quá nửa.", "No place gives more than half."], { k: 0 });
    push(1, ["Chơi thử mọi ván có thể?", "Play out every possible game?"], ["Số nước đi <b>bùng nổ</b> theo số nút. Nhưng thật ra ván cờ được quyết định ngay từ nước đầu.", "The number of games <b>explodes</b>. In fact everything is decided by the first move."], { k: 0 });
    push(2, [`Bỏ nút ${x} ra, cây vỡ thành các vùng`, `Without node ${x} the tree falls apart`], ["Nhiều nhất <b>ba vùng</b>, và từ x vào mỗi vùng chỉ có <b>đúng một cửa</b>.", "Into at most <b>three regions</b>, and from x there is <b>just one door</b> into each."], { k: 1, lines: [0] });
    if (sm) Z.forEach((v, i) => { if (v) push(2, [`Vùng ${nm[i][0]}: ${v} nút`, `The ${nm[i][1]}: ${v} node${es(v)}`], i < 2 ? ["Đếm bằng một lượt đi trong cây con.", "Count them by one walk through the subtree."] : [`${n} − ${a} − ${b} − 1 = <b>${u}</b>, khỏi cần đếm.`, `${n} − ${a} − ${b} − 1 = <b>${u}</b>, no counting needed.`], { k: 1, z: i, up: i, lines: [i + 1] }); }); else push(2, ["Đếm ba vùng", "Count the three regions"], [`${Z.map(num).join(", ")}.`, `${Z.map(numE).join(", ")}.`], { k: 1, up: 2, lines: [1, 2, 3] });
    if (m) push(2, [`Người 2 đứng ngay cửa vùng lớn nhất: nút ${N[door].v}`, `Player 2 takes the door of the largest: ${N[door].v}`], ["Người 1 <b>không bao giờ vào được</b> vùng đó nữa. Người 2 cứ thong thả tô hết.", "Player 1 can <b>never get in</b> any more. Player 2 colours it all at leisure."], { k: 1, up: 2, dr: 1, z: w, lines: [4] });
    push(2, [`${num(m)} × 2 = ${num(2 * m)} ${answer ? ">" : "<"} ${num(n)}`, `${numE(m)} × 2 = ${numE(2 * m)} ${answer ? ">" : "<"} ${numE(n)}`], answer ? [`Người 2 được ${num(m)}, người 1 nhiều nhất ${num(n - m)}.`, `Player 2 gets ${numE(m)}, player 1 at most ${numE(n - m)}.`] : [`Vùng tốt nhất chỉ có ${num(m)} nút, chưa quá nửa. Người 1 luôn thắng.`, `The best region has just ${numE(m)}, not over half. Player 1 always wins.`], { k: 1, up: 2, dr: m ? 1 : 0, z: m ? w : undefined, lines: [4] });
    end(answer ? [`<b>true</b>: chọn nút ${N[door].v}.`, `<b>true</b>: take node ${N[door].v}.`] : ["<b>false</b>: không có nước thắng.", "<b>false</b>: there is no winning move."], ["Đếm cây một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Trước khi mô phỏng trò chơi, tìm xem <b>đứng đâu thì chặn được đối thủ</b>.", "Before simulating a game, see <b>where you can shut the opponent out</b>."], { k: 1, up: 2, dr: m ? 1 : 0, z: m ? w : undefined });
    return { answer, steps, N: sm ? N : [], rk, rg, X0, dn: door, Z, n, D, sm, answer };
  },

  draw(st, g, { N, rk, rg, X0, dn, Z, n, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(50, (W - 18) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), y0 = y + r + 3, Y = (d) => y0 + d * 52, C = ["g0", "g3", "g4"]; N.forEach((t, i) => { if (t.p >= 0) { const cut = st.k && (i === X0 || t.p === X0); g.line("e" + i, X(rk[t.p]), Y(t.d - 1), X(rk[i]), Y(t.d), { c: cut ? "red" : "soft", w: cut ? 2.4 : 1.8, dash: !!cut }); } }); N.forEach((t, i) => { const me = i === X0, z = rg[i], hot = st.z === z, d = st.dr && i === dn, own = st.dr && z === st.z, fd = st.z != null && !hot && !me && !st.done; g.box("n" + i, X(rk[i]), Y(t.d), 2 * r, 2 * r, { t: String(t.v), size: Math.min(15.5, r + 2), bold: true, r, c: me ? "red" : own ? "g2" : fd ? "line" : st.k ? C[z] : "g0", fill: me || d ? "solid" : st.k && !fd ? "tint" : "pane", on: hot && !me }); }); y = Y(D - 1) + r + 10; const nm = [["trái ", "left "], ["phải ", "right "], ["trên ", "above "]], L = [], K = []; if (st.up != null) Z.forEach((v, i) => { if (i <= st.up) { L.push(g.t(nm[i]) + v); K.push((st.dr && st.z === i ? "g2" : C[i]) + (st.z === i ? "!" : "")); } }); if (L.length) chips("zz", L, (v, i) => K[i], { size: 13.5, h: 26 }); else chips("lg", [g.t(["người 1", "player 1"])], () => "red", { size: 13, h: 26 }); }
    if (st.done) ans(answer ? ["người 2 thắng", "player 2 wins"] : ["người 1 thắng", "player 1 wins"]);
    g.text("floor", 0, y, "");
  },
};
