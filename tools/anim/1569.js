const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1569, Number of Ways to Reorder Array to Get Same BST. The first value is the root, and the two sides can be shuffled together like two decks. Viewers play, pause, step or scrub, switch language, change speed and try random orders. It reads like a binary search tree counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 6, 5, 7, 3, 1]] },
    lc: { name: ["3 4 5 1 2", "3 4 5 1 2"], input: [[3, 4, 5, 1, 2]] },
    line: { name: ["Cây thẳng", "A straight tree"], input: [[1, 2, 3]] },
  },
  random() { const a = [1, 2, 3, 4, 5, 6, 7]; for (;;) { for (let i = 6; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } if (a[0] > 1 && a[0] < 7) return [a.slice()]; } },
  code: [
    "def ways(arr):",
    ["    if len(arr) <= 2: return 1   # chỉ một thứ tự", "    if len(arr) <= 2: return 1   # only one order"],
    ["    left  = số nhỏ hơn arr[0], giữ thứ tự", "    left  = smaller than arr[0], in order"],
    ["    right = số lớn hơn arr[0], giữ thứ tự", "    right = larger than arr[0], in order"],
    ["    trộn = C(len(arr) - 1, len(left))", "    shuffles = C(len(arr) - 1, len(left))"],
    ["    return trộn * ways(left) * ways(right)", "    return shuffles * ways(left) * ways(right)"],
    ["return (ways(nums) - 1) % 1_000_000_007   # trừ thứ tự gốc", "return (ways(nums) - 1) % 1_000_000_007   # not the original"],
  ],

  record([A]) {
    const n = A.length, M = 1000000007n, F = [1n], small = n <= 7, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }); for (let i = 1; i <= n; i++) F.push(F[i - 1] * BigInt(i)); const C = (a, b) => F[a] / F[b] / F[a - b], node = new Map(), list = []; let D = 0;
    const go = (a, d, k) => { D = Math.max(D, d); const l = a.filter((x) => x < a[0]), r = a.filter((x) => x > a[0]), o = { v: a[0], a, l, r, d, L: l[0], R: r[0] }; node.set(a[0], o); const x = l.length ? go(l, d + 1) : 1n, y = r.length ? go(r, d + 1) : 1n; o.c = C(a.length - 1, l.length); o.x = x; o.y = y; o.w = o.c * x * y; list.push(o); return o.w; }; const all = go(A, 0), ans = Number((((all - 1n) % M) + M) % M);
    if (small) { const sh = (a) => { const t = new Map(); for (const v of a) { if (!t.size) { t.set(v, [0, 0]); continue; } let p = a[0]; for (;;) { const s = v < p ? 0 : 1; if (!t.get(p)[s]) { t.get(p)[s] = v; t.set(v, [0, 0]); break; } p = t.get(p)[s]; } } return [...t].sort((x, y) => x[0] - y[0]).join("|"); }, w = sh(A); let z = -1; const f = (p, rest) => { if (!rest.length) { if (sh(p) === w) z++; return; } for (const v of rest) f([...p, v], rest.filter((q) => q !== v)); }; f([A[0]], A.slice(1)); if (z !== ans) throw new Error(`building every order gives ${z}, not ${ans}`); }
    const s = (a) => a.join(" "), root = node.get(A[0]), big = list.filter((o) => o.a.length > 2), fac = Number(F[Math.min(n, 18)]);

    push(0, ["Chèn thứ tự khác, vẫn cây đó", "Another order, the same tree"], ["Chèn lần lượt các số vào cây tìm kiếm: nhỏ hơn đi trái, lớn hơn đi phải. Có bao nhiêu <b>thứ tự khác</b> cũng cho ra <b>đúng cây này</b>?", "Insert the numbers one by one into a search tree: smaller goes left, larger goes right. How many <b>other orders</b> build <b>exactly this tree</b>?"], {});
    push(1, ["Thử mọi thứ tự?", "Try every order?"], n <= 12 ? [`${n} số có <b>${String(fac).replace(/\B(?=(\d{3})+$)/g, "\u00a0")} thứ tự</b>. Đề cho tới 1000 số, không thể dựng từng cây để so.`, `${n} ${n === 1 ? "number has" : "numbers have"} <b>${fac.toLocaleString("en-US")} ${fac === 1 ? "order" : "orders"}</b>. With up to 1,000 numbers, building every tree is hopeless.`] : [`${n} số có <b>${n}! thứ tự</b>, không thể dựng từng cây để so.`, `${n} numbers have <b>${n}! orders</b>; building every tree is hopeless.`], {});
    if (root.l.length && root.r.length) push(2, ["Hai bên không đụng nhau", "The two sides never touch"], small ? [`Số đầu <b>${A[0]}</b> phải đứng đầu vì là gốc. Nhóm trái <b>${s(root.l)}</b> và nhóm phải <b>${s(root.r)}</b> xen kẽ thế nào cũng được, miễn mỗi nhóm <b>tự dựng đúng cây của mình</b>.`, `<b>${A[0]}</b> must come first: it is the root. The left group <b>${s(root.l)}</b> and the right group <b>${s(root.r)}</b> may mix freely, as long as each <b>builds its own part</b>.`] : ["Số đầu là gốc. Nhóm trái và nhóm phải xen kẽ thế nào cũng được, miễn mỗi nhóm <b>tự dựng đúng cây của mình</b>.", "The first number is the root. The left and right groups may mix freely, as long as each <b>builds its own part</b>."], { split: A[0], lines: [2, 3] });
    else push(2, ["Số đầu luôn là gốc", "The first number is the root"], ["Số đầu phải đứng đầu. Các số còn lại dồn về <b>một phía</b> nên không có gì để xen kẽ.", "The first number must stay first. All others fall on <b>one side</b>, so there is nothing to mix."], { split: A[0], lines: [2, 3] });
    push(2, ["Nhánh có một, hai số", "Branches of one or two"], ["Chỉ có <b>một thứ tự</b>: số ở trên phải vào trước.", "They have <b>one order only</b>: the upper number must enter first."], { known: new Set(list.filter((o) => o.a.length < 3).map((o) => o.v)), lines: [0, 1] });
    if (small) big.forEach((o) => { const both = o.l.length && o.r.length, m = o.a.length - 1; push(2, [`Nhánh gốc ${o.v}: ${o.w} cách`, `Branch at ${o.v}: ${o.w} ${o.w === 1n ? "way" : "ways"}`], both ? [`Còn ${m} chỗ, chọn ${o.l.length} chỗ cho nhóm trái: <b>${o.c} cách trộn</b>. Nhân với số cách của từng bên.`, `${m} places are left; choose ${o.l.length} for the left group: <b>${o.c} shuffles</b>. Multiply by the ways of each side.`] : [`Mọi số khác nằm về một phía, không có gì để trộn: <b>giữ nguyên số cách</b> của nhánh dưới.`, `Everything else is on one side, so nothing to shuffle: <b>the count below carries over</b>.`], { cur: o, known: new Set(list.slice(0, list.indexOf(o) + 1).map((q) => q.v).concat(list.filter((q) => q.a.length < 3).map((q) => q.v))), calc: both ? [{ t: `C(${m}, ${o.l.length}) = ${o.c}`, c: "g3" }, { t: `${o.c} × ${o.x} × ${o.y} = ${o.w}`, c: "g2" }] : [], lines: both ? [2, 3, 4, 5] : [5] }); });
    else push(2, ["Nhân dần từ dưới lên", "Multiply from the bottom up"], ["Ở mỗi nút: số cách trộn hai nhóm, nhân số cách của từng bên.", "At each node: the shuffles of its two groups, times the ways of each side."], { lines: [2, 3, 4, 5] });
    const E = small ? { known: new Set(A) } : {};
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], all < 1000000n ? [`Có ${all} thứ tự cho ra cây này, trừ <b>thứ tự ban đầu</b> còn <b>${ans}</b>.`, `${all} ${all === 1n ? "order builds" : "orders build"} this tree; leaving out <b>the original</b> gives <b>${ans}</b>.`] : [`Trừ thứ tự ban đầu, lấy dư cho 1 000 000 007 được <b>${ans}</b>.`, `Without the original order, modulo 1,000,000,007: <b>${ans}</b>.`], { ...E, calc: all < 1000000n ? [{ t: `${all} − 1 = ${ans}`, c: "g2" }] : [], lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi tầng tách nhóm mất n bước, cây có thể cao n tầng; tam giác Pascal cho các tổ hợp cũng n². Tất cả là <b>n²</b>.", "Splitting takes n steps per level, with up to n levels; Pascal's triangle for the choices is n² too. In all, <b>n²</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Hai dãy việc <b>độc lập</b>, mỗi dãy phải giữ thứ tự riêng: số cách trộn là <b>C(a + b, a)</b>.", "Two <b>independent</b> sequences that each keep their own order can be shuffled in <b>C(a + b, a)</b> ways."], E);
    return { answer: ans, steps, A, n, node, D, small };
  },

  draw(st, g, { A, n, node, D, small }) {
    const { W } = g, side = W > 640; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} numbers`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const o = st.cur || (st.split !== undefined ? node.get(st.split) : null), grp = (v) => (!o ? null : v === o.v ? "g2" : o.l.includes(v) ? "g0" : o.r.includes(v) ? "g1" : null), u = Math.min(side ? 52 : 44, (W - 6) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u;
    A.forEach((v, i) => { const c = grp(v); g.box("a" + i, X(i), 20, u - 6, 32, { t: String(v), size: 18, bold: true, c: c || "soft", fill: c ? "tint" : "pane", dim: o && !c, r: 6 }); }); g.text("al", W / 2, 52, ["thứ tự chèn", "insertion order"], { size: 14 });
    const S = [...A].sort((x, y) => x - y), w = Math.min(side ? 84 : 49, (W - 8) / n), TX = (v) => W / 2 + (S.indexOf(v) - (n - 1) / 2) * w, h = Math.min(56, 190 / Math.max(D, 1)), TY = (d) => 92 + d * h;
    node.forEach((q) => { [q.L, q.R].forEach((k) => { if (k === undefined) return; const x1 = TX(q.v), y1 = TY(q.d), x2 = TX(k), y2 = TY(q.d + 1), l = Math.hypot(x2 - x1, y2 - y1), e = 17 / l; g.line("e" + k, x1 + (x2 - x1) * e, y1 + (y2 - y1) * e, x2 - (x2 - x1) * e, y2 - (y2 - y1) * e, { c: grp(k) && grp(k) !== "g2" ? grp(k) : "line", w: grp(k) ? 3 : 2, layer: 0 }); }); });
    node.forEach((q) => { const c = grp(q.v); g.box("n" + q.v, TX(q.v), TY(q.d), 32, 32, { t: String(q.v), size: 18, bold: true, r: 16, c: c || "soft", fill: c ? "tint" : "pane", on: c === "g2", dim: o && !c, layer: 1 }); if (st.known?.has(q.v)) { const me = st.cur?.v === q.v; g.text("w" + q.v, TX(q.v), TY(q.d) + 26, `×${q.w}`, { size: me ? 16 : 14, bold: me, c: me ? "g2" : "ink", layer: 2 }); } });
    if (st.known) g.text("k", W / 2, TY(D) + 50, ["×: số thứ tự dựng đúng nhánh đó", "×: orders that build that branch"], { size: 14 }); g.text("floor", 0, TY(D) + 64, "");
  },
};
