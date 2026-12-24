const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1916, Count Ways to Build Rooms in an Ant Colony. In a random order each room has to come first within its own subtree, so the count is n factorial divided by every subtree size. Viewers play, pause, step or scrub, switch language, change speed and try random colonies. It reads like a tree counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 0, 1, 1, 0, 4, 4, 2]] },
    lc: { name: ["Hai nhánh", "Two branches"], input: [[-1, 0, 0, 1, 2]] },
    line: { name: ["Một hàng dọc", "A single line"], input: [[-1, 0, 1]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 5 + R(4), p = [-1], c = [0]; for (let i = 1; i < n; i++) { let q = R(i); while (c[q] >= 3) q = R(i); c[q]++; c.push(0); p.push(q); } return [p]; },
  code: [
    ["thứ tự = duyệt rộng từ phòng 0", "order = breadth first from room 0"],
    ["cỡ[i] = 1 cho mọi phòng", "size[i] = 1 for every room"],
    ["đi ngược thứ tự: cỡ[cha] += cỡ[i]", "walk it backwards: size[parent] += size[i]"],
    ["ans = 1 × 2 × … × n", "ans = 1 × 2 × … × n"],
    ["với mỗi phòng i: ans = ans / cỡ[i]", "for each room i: ans = ans / size[i]"],
    ["(chia theo dư 10⁹ + 7: nhân nghịch đảo)", "(dividing modulo 10⁹ + 7: multiply by the inverse)"],
  ],

  record([P]) {
    const M = 1000000007n, n = P.length, ch = Array.from({ length: n }, () => []); for (let i = 1; i < n; i++) ch[P[i]].push(i); const od = [0]; for (let h = 0; h < od.length; h++) for (const c of ch[od[h]]) od.push(c); const sz = Array(n).fill(1); for (let k = n - 1; k; k--) sz[P[od[k]]] += sz[od[k]]; const inv = [0n, 1n]; for (let i = 2; i <= n; i++) { const b = BigInt(i); inv.push(((M - M / b) * inv[Number(M % b)]) % M); } let a = 1n; for (let i = 2; i <= n; i++) a = (a * BigInt(i)) % M; for (const s of sz) a = (a * inv[s]) % M; const ans = Number(a);
    if (n <= 10) { const f = Array(1 << n).fill(0); f[0] = 1; for (let s = 0; s < 1 << n; s++) if (f[s]) for (let i = 0; i < n; i++) if (!((s >> i) & 1) && (!i || (s >> P[i]) & 1)) f[s | (1 << i)] += f[s]; if (f.at(-1) % 1000000007 !== ans) throw new Error("building in every order disagrees"); }
    const small = n <= 9, dep = Array(n).fill(0); od.forEach((i) => { if (i) dep[i] = dep[P[i]] + 1; }); const X = Array(n).fill(0); let lf = 0; if (small) { const go = (i) => { if (!ch[i].length) { X[i] = lf++; return; } ch[i].forEach(go); X[i] = (X[ch[i][0]] + X[ch[i].at(-1)]) / 2; }; go(0); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ","), S = small ? { sh: [] } : {}, inn = od.filter((i) => ch[i].length).reverse(), fac = Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => (n <= 9 ? a * b : 0), 1);
    push(0, ["Xây phòng theo thứ tự nào?", "In which order to build?"], ["Phòng nào cũng nối vào một phòng xây trước nó, bắt đầu từ phòng 0. Có <b>bao nhiêu thứ tự xây</b> hết các phòng?", "Every room attaches to one built before it, starting from room 0. In <b>how many orders</b> can all rooms be built?"], S);
    push(1, ["Thử mọi thứ tự?", "Try every order?"], ["n phòng có <b>n giai thừa</b> thứ tự. Với n tới 100\u00a0000 thì không thể liệt kê.", "n rooms have <b>n factorial</b> orders. With n up to 100,000 they cannot be listed."], S);
    push(2, ["Ai được đứng đầu nhóm?", "Who comes first in its group?"], ["Xáo ngẫu nhiên cả n phòng. Thứ tự hợp lệ khi mỗi phòng đứng <b>trước mọi phòng bên dưới nó</b>. Trong một nhóm k phòng, ai cũng dễ đứng đầu như nhau, nên cơ hội là <b>1 trên k</b>.", "Shuffle all n rooms. An order is valid when each room comes <b>before every room below it</b>. In a group of k rooms anyone is equally likely to be first, so the chance is <b>1 in k</b>."], { ...S, lines: [0] });
    push(2, ["Phòng cuối nhánh: nhóm một phòng", "Leaf rooms: groups of one"], ["Phòng không có gì bên dưới thì <b>cỡ 1</b>, lúc nào cũng hợp lệ.", "A room with nothing below it has <b>size 1</b> and is always fine."], { ...(small ? { sh: od.filter((i) => !ch[i].length), hot: od.filter((i) => !ch[i].length) } : {}), lines: [1] });
    if (small) { const sh = od.filter((i) => !ch[i].length); inn.forEach((i) => { sh.push(i); push(2, [`Phòng ${i}: nhóm ${sz[i]} phòng`, `Room ${i}: a group of ${sz[i]}`], [`Phòng ${i} phải xây trước ${sz[i] - 1 === 1 ? "một phòng" : `${sz[i] - 1} phòng`} bên dưới: cơ hội <b>1 trên ${sz[i]}</b>.`, `Room ${i} must come before the ${sz[i] - 1 === 1 ? "one room" : `${sz[i] - 1} rooms`} below it: a chance of <b>1 in ${sz[i]}</b>.`], { sh: sh.slice(), hot: [i], ed: ch[i], calc: [{ t: `1 + ${ch[i].map((c) => sz[c]).join(" + ")} = ${sz[i]}`, c: "g1" }], lines: [2] }); }); }
    else push(2, ["Cộng cỡ từ dưới lên", "Add sizes from the bottom up"], ["Đi ngược thứ tự duyệt rộng, mỗi phòng <b>cộng cỡ của mình cho phòng cha</b>.", "Walk the breadth first order backwards, each room <b>adding its size to its parent</b>."], { lines: [2] });
    const F = small ? { sh: od, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], [`Lấy n giai thừa rồi <b>chia cho cỡ của từng nhóm</b>.`, "Take n factorial and <b>divide by the size of every group</b>."], { ...F, calc: small ? (inn.length ? [{ t: [`${n}! = ${f(fac)}`, `${n}! = ${e(fac)}`], c: "g0" }, { t: [`${f(fac)} / (${inn.slice().reverse().map((i) => sz[i]).join("×")}) = ${f(ans)}`, `${e(fac)} / (${inn.slice().reverse().map((i) => sz[i]).join("×")}) = ${e(ans)}`], c: "g2" }] : []) : [], lines: [3, 4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt xuống, một lượt lên, một lượt nhân: <b>n bước</b> mỗi lượt.", "One pass down, one up, one of multiplying: <b>n steps</b> each."], { ...F, lines: [5] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Số cách sắp một cây theo thứ tự cha trước con là <b>n! chia tích cỡ mọi cây con</b>. Lấy dư thì chia bằng cách <b>nhân nghịch đảo</b>.", "The orders of a tree with parents first number <b>n! over the product of all subtree sizes</b>. Under a modulus, divide by <b>multiplying by the inverse</b>."], F);
    return { answer: ans, steps, P, n, X, dep, sz, lf, small };
  },

  draw(st, g, { P, n, X, dep, sz, lf, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} phòng`, `${n} rooms`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const u = Math.min(side ? 110 : 76, (W - 50) / Math.max(1, lf - 0.3)), D = Math.max(...dep), h = Math.min(64, 330 / (D + 1)), x = (i) => W / 2 + (X[i] - (lf - 1) / 2) * u - 8, y = (i) => 22 + dep[i] * h; for (let i = 1; i < n; i++) { const on = st.hot?.includes(P[i]) && st.ed?.includes(i); g.line("e" + i, x(P[i]), y(P[i]) + 16, x(i), y(i) - 16, { c: on ? "g1" : "soft", w: on ? 4 : 2, layer: 0 }); }
    for (let i = 0; i < n; i++) { const me = st.hot?.includes(i), d = st.sh.includes(i), sub = st.ed && (() => { let q = i; while (q >= 0) { if (st.hot.includes(q)) return true; q = P[q]; } return false; })(); g.box("n" + i, x(i), y(i), 32, 32, { t: String(i), size: 17, bold: true, c: me ? "g1" : sub ? "g1" : d ? "g0" : "soft", fill: sub || me || d ? "tint" : "pane", on: me, r: 16, layer: 1 }); if (d) g.box("s" + i, x(i) + 30, y(i), 24, 24, { t: String(sz[i]), size: 15, bold: true, c: me ? "g1" : "g2", fill: st.end && sz[i] > 1 ? "tint" : "pane", on: st.end && sz[i] > 1, r: 4, layer: 1 }); }
    const yb = 22 + D * h + 42; g.text("cap", W / 2, yb, ["tròn: phòng; vuông: cỡ nhóm bên dưới, kể cả nó", "circle: room; square: its group size"], { size: 14 }); g.text("floor", 0, yb + 14, "");
  },
};
