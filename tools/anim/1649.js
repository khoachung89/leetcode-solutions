const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1649, Create Sorted Array through Instructions. A Fenwick tree over the values tells how many earlier numbers are smaller or larger, and the smaller count is the cost. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a Fenwick tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 3, 3, 2, 4, 2, 1, 2]] },
    six: { name: ["Tám giá trị", "Eight values"], input: [[4, 8, 1, 6, 3, 7, 5]] },
    down: { name: ["Toàn giảm dần", "Going down"], input: [[5, 4, 3, 2, 1]] },
  },
  random() { return [Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 7))]; },
  code: [
    ["tree = cây Fenwick trên các giá trị", "tree = Fenwick tree over the values"],
    ["for i, x in enumerate(instructions):", "for i, x in enumerate(instructions):"],
    ["    nhỏ = prefix(x − 1)", "    less = prefix(x − 1)"],
    ["    lớn = i − prefix(x)", "    greater = i − prefix(x)"],
    ["    cost += min(nhỏ, lớn)", "    cost += min(less, greater)"],
    ["    add(x)", "    add(x)"],
    ["return cost   # chia lấy dư", "return cost   # modulo"],
  ],

  record([A]) {
    const n = A.length, M = Math.max(...A), small = n <= 10 && M <= 8, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), tr = Array(M + 1).fill(0), cnt = Array(M + 1).fill(0), pre = (i) => { let s = 0; const v = []; for (; i; i -= i & -i) { s += tr[i]; v.push(i); } return [s, v]; }, log = []; let cost = 0; A.forEach((x, i) => { const [ls, u] = pre(x - 1), [le, u2] = pre(x), gr = i - le; if (small) log.push({ x, i, ls, gr, le, u, cnt: cnt.slice(), tr: tr.slice(), c0: cost }); cost += Math.min(ls, gr); const up = []; for (let j = x; j <= M; j += j & -j) { tr[j]++; up.push(j); } cnt[x]++; if (small) Object.assign(log.at(-1), { up }); }); const ans = cost % 1000000007;
    if (n <= 400) { let z = 0; A.forEach((x, i) => { let a = 0, b = 0; for (let j = 0; j < i; j++) { if (A[j] < x) a++; if (A[j] > x) b++; } z += Math.min(a, b); }); if (z !== cost) throw new Error(`counting by hand gives ${z}, not ${cost}`); } const nn = (k) => `${k} ${k === 1 ? "number" : "numbers"}`, end = small ? { cnt: cnt.slice(), tr: tr.slice(), i: n } : {};

    push(0, ["Chèn từng số vào hàng đã xếp", "Insert numbers into a sorted row"], [`Có ${n} số chèn lần lượt. Mỗi lần trả phí bằng <b>số ít hơn</b> trong hai: bao nhiêu số đang có <b>nhỏ hơn</b> nó, bao nhiêu số <b>lớn hơn</b> nó. Tổng phí là bao nhiêu?`, `${nn(n)} ${n === 1 ? "is" : "are"} inserted in turn. Each costs <b>the lesser</b> of two counts: how many present are <b>smaller</b>, and how many are <b>larger</b>. What is the total?`], {});
    push(1, ["Chèn thật vào mảng?", "Really insert into an array?"], ["Tìm chỗ thì nhanh, nhưng chèn phải <b>đẩy cả đoạn sau</b>. 100\u00a0000 số có thể tốn vài tỉ lần dời.", "Finding the place is quick, but inserting must <b>shift everything after</b>. 100,000 numbers may take billions of moves."], {});
    push(2, ["Chỉ cần đếm", "Only the counts matter"], ["Không cần mảng thật. Chỉ cần biết <b>mỗi giá trị đã có mấy lần</b>. Cây Fenwick giữ sẵn tổng của từng đoạn, nên hỏi 'có mấy số ≤ v' chỉ cộng <b>vài ô</b>.", "No real array is needed, just <b>how often each value has come</b>. A Fenwick tree keeps sums of stretches, so 'how many are ≤ v' adds <b>only a few cells</b>."], { ...(small ? { cnt: Array(M + 1).fill(0), tr: Array(M + 1).fill(0), i: 0 } : {}), lines: [0] });
    if (small) log.forEach((e) => { const m = Math.min(e.ls, e.gr); push(2, [`Chèn ${e.x}`, `Insert ${e.x}`], e.i ? [`Nhỏ hơn ${e.x}: <b>${e.ls} số</b>. Lớn hơn: <b>${e.gr} số</b>. Phí là ${m}${m ? `, tổng thành <b>${e.c0 + m}</b>` : ""}.`, `Smaller than ${e.x}: <b>${e.ls}</b>. Larger: <b>${e.gr}</b>. The cost is ${m}${m ? `, total <b>${e.c0 + m}</b>` : ""}.`] : ["Chưa có số nào nên <b>không tốn phí</b>.", "Nothing is there yet, so it is <b>free</b>."], { cnt: e.cnt, tr: e.tr, x: e.x, u: e.u, i: e.i, calc: e.i ? [{ t: [`nhỏ hơn: ${e.u.length > 1 ? e.u.map((j) => e.tr[j]).join(" + ") + " = " : ""}${e.ls}`, `less: ${e.u.length > 1 ? e.u.map((j) => e.tr[j]).join(" + ") + " = " : ""}${e.ls}`], c: "g0" }, { t: [`lớn hơn: ${e.i} − ${e.le} = ${e.gr}`, `more: ${e.i} − ${e.le} = ${e.gr}`], c: "g1" }] : [], lines: [1, 2, 3, 4, 5] }); });
    else push(2, ["Hỏi, cộng phí, rồi ghi", "Ask, pay, then record"], ["Với mỗi số x: hỏi có mấy số < x, mấy số ≤ x, cộng phần ít hơn vào phí, rồi ghi x vào cây.", "For each x: ask how many are < x and ≤ x, add the lesser side to the cost, then record x in the tree."], { lines: [1, 2, 3, 4, 5] });
    push(3, [`Kết quả: ${ans}`, `Result: ${ans}`], [`Tổng phí để chèn hết ${n} số là <b>${ans}</b>${cost !== ans ? " (sau khi chia lấy dư)" : ""}.`, `Inserting ${n === 1 ? "the number" : `all ${n} numbers`} costs <b>${ans}</b>${cost !== ans ? " (after the modulo)" : ""}.`], { ...end, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số hỏi hai lần, ghi một lần, mỗi việc đụng tới <b>log M</b> ô: tổng <b>n × log M</b>.", "Each number asks twice and records once, touching <b>log M</b> cells each time: <b>n × log M</b> in all."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần đếm 'bao nhiêu số nhỏ hơn' trong khi số vẫn <b>đang đến thêm</b>? Dùng <b>cây Fenwick theo giá trị</b>.", "Need 'how many are smaller' while numbers <b>keep arriving</b>? Use a <b>Fenwick tree over the values</b>."], end);
    return { answer: ans, steps, A, M, small };
  },

  draw(st, g, { A, M, small }) {
    const { W } = g, side = W > 640, n = A.length; if (!small) { g.text("big", W / 2, 60, [`${n} số`, `${n} ${n === 1 ? "number" : "numbers"}`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const w = Math.min(44, (W - 4) / n); A.forEach((v, i) => { const now = st.i === i, dn = st.i !== undefined && i < st.i; g.box("a" + i, W / 2 + (i - (n - 1) / 2) * w, 20, w - 5, 32, { t: String(v), size: 17, bold: now, c: now ? "g2" : "soft", fill: now ? "tint" : "pane", on: now, dim: dn, r: 5 }); }); if (!st.cnt) { g.text("floor", 0, 296, ""); return; }
    const lab = side ? 100 : 54, u = Math.min(side ? 62 : 44, (W - lab - 4) / M), x0 = W / 2 + lab / 2 - (M * u) / 2, X = (v) => x0 + (v - 0.5) * u; g.text("vl", x0 - 8, 62, ["giá trị", "value"], { size: 14, a: "end" }); g.text("cl", x0 - 8, 92, side ? ["đã có", "present"] : ["đã có", "count"], { size: 14, a: "end" }); for (let v = 1; v <= M; v++) { const c = st.x ? (v < st.x ? "g0" : v > st.x ? "g1" : "g2") : "soft"; g.text("v" + v, X(v), 62, String(v), { size: 15, bold: st.x === v, c: st.x ? c : "soft" }); g.box("c" + v, X(v), 92, u - 6, 34, { t: String(st.cnt[v]), size: 17, bold: st.cnt[v] > 0, c, fill: st.x && st.cnt[v] ? "tint" : "pane", on: st.x === v, r: 5 }); }
    g.text("tl", W / 2, 130, st.x ? ["cây Fenwick: các ô xanh cộng lại ra 'nhỏ hơn'", "Fenwick tree: the blue cells add up to 'less'"] : ["cây Fenwick: mỗi ô giữ tổng một đoạn", "Fenwick tree: each cell sums a stretch"], { size: 14 }); for (let i = 1; i <= M; i++) { const lo = i & -i, r = Math.log2(lo), a = X(i - lo + 1) - u / 2, b = X(i) + u / 2, on = st.u?.includes(i); g.box("t" + i, (a + b) / 2, 160 + r * 34, b - a - 6, 28, { t: String(st.tr[i]), size: 16, bold: on, c: on ? "g0" : "soft", fill: on ? "tint" : "pane", on: !!on, r: 5 }); } g.text("floor", 0, 296, "");
  },
};
