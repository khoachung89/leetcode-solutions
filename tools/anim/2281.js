const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2281, Sum of Total Strength of Wizards. Each wizard is the weakest of a whole block of groups, and all the sums of those groups come out at once. Viewers play, pause, step or scrub, switch language, change speed and try random wizards. It reads like a monotonic stack and prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 1, 2]] },
    three: { name: ["Ba người", "Three wizards"], input: [[5, 4, 6]] },
    ties: { name: ["Bằng nhau hết", "All equal"], input: [[2, 2, 2]] },
  },
  random() { const n = 4 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6))]; },
  code: [
    ["trái[i] = người yếu hơn hẳn gần nhất bên trái", "left[i] = nearest strictly weaker on the left"],
    ["phải[i] = người yếu hơn hoặc bằng bên phải", "right[i] = nearest weaker or equal on the right"],
    ["P = tổng dồn;  PP = tổng dồn của P", "P = prefix sums;  PP = prefix sums of P"],
    ["với mỗi i, vùng (trái, phải):", "for each i, block (left, right):"],
    ["    S = (i − trái) · (PP[phải+1] − PP[i+1])", "    S = (i − left) · (PP[right+1] − PP[i+1])"],
    ["      − (phải − i) · (PP[i+1] − PP[trái+1])", "      − (right − i) · (PP[i+1] − PP[left+1])"],
    ["    kết quả += sức[i] · S", "    result += strength[i] · S"],
  ],

  record([A]) {
    const n = A.length, M = 1000000007n, L = Array(n).fill(-1), R = Array(n).fill(n), st = []; for (let i = 0; i < n; i++) { while (st.length && A[st.at(-1)] >= A[i]) R[st.pop()] = i; if (st.length) L[i] = st.at(-1); st.push(i); } const P = [0n], Q = [0n]; for (const x of A) P.push((P.at(-1) + BigInt(x)) % M); for (const x of P) Q.push((Q.at(-1) + x) % M); const small = n <= 7 && A.every((x) => x <= 12), log = []; let tot = 0n; for (let i = 0; i < n; i++) { const l = L[i], r = R[i]; let S = (BigInt(i - l) * (Q[r + 1] - Q[i + 1]) - BigInt(r - i) * (Q[i + 1] - Q[l + 1])) % M; if (S < 0n) S += M; const o = tot; tot = (tot + BigInt(A[i]) * S) % M; if (small) { const t = A.map((_, k) => (k > l && k < r ? (Math.min(k, i) - l) * (r - Math.max(k, i)) : 0)); if (A.reduce((a, x, k) => a + x * t[k], 0) !== Number(S)) throw new Error("counting each wizard's share disagrees"); log.push({ i, l, r, S: Number(S), t, o: Number(o), tot: Number(tot), v: A[i] * Number(S) }); } } const ans = Number(tot);
    if (n <= 80) { let z = 0n; for (let a = 0; a < n; a++) { let s = 0n, m = Infinity; for (let b = a; b < n; b++) { s += BigInt(A[b]); m = Math.min(m, A[b]); z += s * BigInt(m); } } if (z % M !== tot) throw new Error("listing every group disagrees"); }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), f = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0"), e = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, ","), gr = (n * (n + 1)) / 2;
    push(0, ["Tổng sức mạnh của mọi nhóm", "The strength of every group"], ["Nhóm là một đoạn pháp sư đứng liền nhau. Sức mạnh của nhóm = <b>người yếu nhất × tổng cả nhóm</b>. Cộng qua mọi nhóm.", "A group is a run of neighbouring wizards. Its strength is <b>the weakest one × the group's sum</b>. Add this up over all groups."], {});
    push(1, ["Tính từng nhóm?", "Work out each group?"], [`${f(n)} người đã có <b>${f(gr)} nhóm</b>. Với 100\u00a0000 người thì <b>5 tỉ nhóm</b>.`, `${n === 1 ? "One wizard makes" : `${e(n)} wizards make`} <b>${e(gr)} ${gr === 1 ? "group" : "groups"}</b>. With 100,000 there are <b>5 billion</b>.`], {});
    push(2, ["Gom nhóm theo người yếu nhất", "Sort groups by their weakest"], ["Một người là yếu nhất trong mọi nhóm <b>chứa mình</b> và không chạm tới ai yếu hơn ở <b>hai bên</b>. Hòa thì tính cho người <b>bên phải nhất</b>, để không đếm trùng.", "A wizard is the weakest of every group that <b>contains them</b> and stops short of anyone weaker on <b>either side</b>. A tie goes to the <b>rightmost</b>, so nothing counts twice."], { lines: [0, 1] });
    if (small) log.forEach((x) => push(2, [`Người thứ ${x.i + 1}: sức ${A[x.i]}`, `Wizard ${x.i + 1}: strength ${A[x.i]}`], [`Yếu nhất trong <b>${x.i - x.l} × ${x.r - x.i} nhóm</b>. Hàng dưới: mỗi người có mặt trong bao nhiêu nhóm đó. Tổng các nhóm là <b>${x.S}</b>.`, `The weakest in <b>${x.i - x.l} × ${x.r - x.i} ${(x.i - x.l) * (x.r - x.i) === 1 ? "group" : "groups"}</b>. The row below says how many of them hold each wizard. Their sums add up to <b>${x.S}</b>.`], { ...x, on: true, calc: [{ t: `${A[x.i]} × ${x.S} = ${x.v}`, c: "g2" }], lines: [3, 4, 5, 6] }));
    push(2, ["Lấy tổng các nhóm thật nhanh", "Getting those sums fast"], ["Không cộng tay từng người: dùng <b>tổng dồn của tổng dồn</b>, mỗi vùng chỉ cần <b>vài phép trừ</b>.", "No need to add wizard by wizard: with <b>prefix sums of prefix sums</b>, a block takes <b>a few subtractions</b>."], small ? { tot: ans, i: n, lines: [2, 4, 5] } : { lines: [2, 4, 5] });
    const F = small ? { tot: ans, i: n, end: true } : {}; push(3, [`Kết quả: ${f(ans)}`, `Result: ${e(ans)}`], small ? [`Cộng lại: <b>${log.map((x) => x.v).join(" + ")}</b>.`, `Added up: <b>${log.map((x) => x.v).join(" + ")}</b>.`] : ["Lấy <b>số dư cho 1\u00a0000\u00a0000\u00a0007</b> vì tổng thật rất lớn.", "Taken <b>modulo 1,000,000,007</b>, as the true total is huge."], F);
    push(3, ["Chi phí", "Cost"], ["Ngăn xếp tìm hai bên, tổng dồn hai lần: tất cả <b>một lượt</b>, O(n).", "A stack finds both sides, prefix sums twice: all <b>linear</b>, O(n)."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Công thức có <b>số nhỏ nhất</b> của đoạn thì gom đoạn <b>theo số nhỏ nhất đó</b>. Nhớ một bên so chặt, một bên so lỏng.", "When a formula uses a range's <b>minimum</b>, group the ranges <b>by that minimum</b>. Compare strictly on one side only."], F);
    return { answer: ans, steps, A, n, vals: log.map((x) => x.v), small };
  },

  draw(st, g, { A, n, vals, small }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${n} pháp sư`, `${n} ${n === 1 ? "wizard" : "wizards"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const lab = 62, u = Math.min(78, (W - lab - 4) / n), x0 = W / 2 - (lab + n * u) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, Y = 142, h = 110 / Math.max(...A); if (st.on) { const a = X(st.l + 1) - u / 2 + 1, b = X(st.r - 1) + u / 2 - 1; g.box("rg", (a + b) / 2, Y - 54, b - a, 122, { c: "g3", fill: "none", dash: true, r: 8, layer: 0 }); } A.forEach((v, i) => { const me = st.on && i === st.i, ins = st.on && i > st.l && i < st.r; g.box("b" + i, X(i), Y - (v * h) / 2, u - 14, v * h, { c: me ? "g2" : ins || !st.on ? "g0" : "line", fill: me ? "solid" : ins || !st.on ? "tint" : "pane", r: 4 }); g.text("n" + i, X(i), Y + 20, String(v), { size: 17, bold: true, c: me ? "g2" : "ink" }); }); g.line("gr", X(0) - u / 2, Y + 1, X(n - 1) + u / 2, Y + 1, { c: "soft", w: 2 }); g.text("l0", x0 - 8, Y + 20, ["sức", "strength"], { size: 14, a: "end" });
    if (st.on) { g.text("l1", x0 - 8, Y + 50, ["có mặt", "appears"], { size: 14, a: "end", c: "g3" }); A.forEach((_, i) => g.box("t" + i, X(i), Y + 50, u - 8, 26, { t: st.t[i] ? `×${st.t[i]}` : "", size: 15, bold: true, c: st.t[i] ? "g3" : "line", fill: st.t[i] ? "tint" : "pane", r: 5 })); } g.text("l2", x0 - 8, Y + 86, ["góp vào", "adds"], { size: 14, a: "end", c: "g2" }); vals.forEach((v, i) => { const on = st.i !== undefined && i <= st.i; g.box("v" + i, X(i), Y + 86, u - 8, 30, { t: on ? String(v) : "", size: 16, bold: true, c: on ? "g2" : "line", fill: on ? "tint" : "pane", on: st.on && i === st.i, r: 5 }); }); g.text("tot", W / 2, Y + 122, st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : "", { size: 18, bold: true, c: "g2" }); g.text("floor", 0, Y + 140, "");
  },
};
