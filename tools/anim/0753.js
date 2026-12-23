const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 753, Cracking the Safe. Every code is an edge of a graph whose nodes are the last digits typed, and a walk that backs up when stuck uses each edge once and fills in the shortest string. Viewers play, pause, step or scrub, switch language and change speed. It reads like an Euler circuit and de Bruijn sequence visualizer.",
  samples: {
    main: { name: ["n = 3, k = 2", "n = 3, k = 2"], input: [3, 2] },
    three: { name: ["n = 2, k = 3", "n = 2, k = 3"], input: [2, 3] },
    two: { name: ["n = 2, k = 2", "n = 2, k = 2"], input: [2, 2] },
  },
  random() { return [[2, 2], [2, 3], [3, 2], [4, 2]][Math.floor(Math.random() * 4)]; },
  expected: (c) => c.output.$check ? undefined : c.output,
  raw: (x) => x,
  code: [
    "nodes = k ** (n - 1)",
    "next_digit = [0] * nodes",
    ["stack = [(0, None)]; digits = []      # bắt đầu ở nút 00…0", "stack = [(0, None)]; digits = []      # start at node 00…0"],
    "while stack:",
    "    node, d = stack[-1]",
    ["    if next_digit[node] < k:          # còn cạnh chưa đi", "    if next_digit[node] < k:          # an unused edge is left"],
    "        e = next_digit[node]; next_digit[node] += 1",
    "        stack.append(((node * k + e) % nodes, e))",
    ["    else:                             # kẹt: lùi lại, ghi chữ số", "    else:                             # stuck: back up, write the digit"],
    "        stack.pop()",
    "        if d is not None: digits.append(d)",
    'return "0" * (n - 1) + "".join(reversed(digits))',
  ],

  record([n, k]) {
    const E = k ** n, N = k ** (n - 1), steps = [], show = (v, len) => len ? (k > 1 ? v.toString(k) : "0").padStart(len, "0") : "", label = (u) => show(u, n - 1) || ["rỗng", "empty"], L = (u, i) => n > 1 ? show(u, n - 1) : i ? "the empty node" : "nút rỗng";
    const codes = [...Array(E).keys()].map((c) => show(c, n)), len = E + n - 1, small = E <= 32;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, path: [], out: [], ...extra });
    // k = 1 has the single code 00…0; toString cannot write base 1.
    const s1 = k > 1 ? codes[1] : null, S = (x) => x === 1 ? "" : "s";

    push(0, ["Két mở khi đúng mã", "The safe opens on the right code"], [`Mã gồm ${n} chữ số, mỗi chữ số từ 0 tới ${k - 1}. Có <b>${E}</b> mã có thể. Két không có nút Enter: nó luôn xét <b>${n} chữ số gõ gần nhất</b>.`, `The code has ${n} digit${S(n)}, each from 0 to ${k - 1}, so there ${E === 1 ? "is" : "are"} <b>${E}</b> possible code${S(E)}. There is no Enter key: the safe always checks the <b>last ${n} digit${S(n)} typed</b>.`], { list: true });
    if (s1) push(0, ["Gõ thêm một số, thử thêm một mã", "One more digit, one more code"], [n > 1 ? `Gõ ${codes[0]}${s1.at(-1)}: két đã thử <b>${codes[0]}</b> rồi <b>${s1}</b>. Hai mã dùng chung ${n - 1} chữ số. Tìm chuỗi <b>ngắn nhất</b> thử được mọi mã.` : "Mã chỉ có một chữ số, nên mỗi lần gõ thử được một mã. Tìm chuỗi <b>ngắn nhất</b> thử được mọi mã.", n > 1 ? `Type ${codes[0]}${s1.at(-1)}: the safe has tried <b>${codes[0]}</b> and then <b>${s1}</b>. They share ${n - 1} digit${S(n - 1)}. Find the <b>shortest</b> string that tries every code.` : "Codes have a single digit, so each key press tries one code. Find the <b>shortest</b> string that tries every code."], { sample: true });
    push(1, ["Gõ lần lượt từng mã?", "Type the codes one by one?"], [`${E} mã × ${n} chữ số = <b>${E * n}</b> lần gõ. Trong khi đó chuỗi dài L có L − ${n - 1} cửa sổ, nên chỉ cần ít nhất ${E} + ${n - 1} = <b>${len}</b> chữ số, nếu không cửa sổ nào lặp.`, `${E} code${S(E)} × ${n} digit${S(n)} = <b>${E * n}</b> key press${E * n === 1 ? "" : "es"}. But a string of length L has L − ${n - 1} windows, so ${E} + ${n - 1} = <b>${len}</b> digit${S(len)} would do, if no window repeats.`], { list: true, calc: [{ t: [`Lần lượt: <strong>${E * n}</strong>`, `One by one: <strong>${E * n}</strong>`], c: "red" }, { t: [`Ít nhất: <strong>${len}</strong>`, `At least: <strong>${len}</strong>`], c: "g2" }] });

    // The real run (Hierholzer with a stack).
    const next = Array(N).fill(0), stack = [[0, null]], out = [], order = [], state = {}, run = [];
    const path = () => stack.slice(1).map(([, c]) => c), snap = (title, text, lines, extra = {}) => run.push({ part: 2, title, text, lines, path: path(), out: [...out], node: stack.length ? stack.at(-1)[0] : null, graph: true, ...extra });
    let jam = null, moves = 0;
    while (stack.length) {
      const [u] = stack.at(-1);
      if (next[u] < k) {
        const e = next[u]++, c = u * k + e, v = c % N;
        stack.push([v, c]);
        order.push(c);
        if (small || moves < 6) snap([`Gõ ${e}: thử mã ${codes[c]}`, `Type ${e}: try code ${codes[c]}`], [`Từ ${L(u, 0)} gõ ${e} thì ${n} số cuối là <b>${codes[c]}</b>. ${v === u ? "Cạnh này vòng về chính nút cũ." : `${n - 1} số cuối bây giờ là ${L(v, 0)}, nên sang nút đó.`}`, `From ${L(u, 1)}, typing ${e} makes the last ${n} digit${S(n)} <b>${codes[c]}</b>. ${v === u ? "This edge loops back to the same node." : `The last ${n - 1} digit${n === 2 ? " is" : "s are"} now ${L(v, 1)}, so move to that node.`}`], [3, 4, 5, 6, 7], { now: c, from: u });
        moves++;
        if (!small && moves === 6) snap(["Tua nhanh", "Fast forward"], [`Còn ${E - 6} mã nữa, cách làm không đổi: đi tới khi kẹt, rồi lùi lại.`, `${E - 6} more code${S(E - 6)} to go, always the same way: walk until stuck, then back up.`], [3]);
      } else {
        if (!jam) jam = { path: path(), node: u, left: E - order.length };
        const wrote = [];
        while (stack.length && next[stack.at(-1)[0]] >= k) { const [, c] = stack.pop(); if (c !== null) { out.push(c); wrote.push(c % k); } }
        const at = stack.length ? stack.at(-1)[0] : null, back = [...wrote].reverse().join(", ");
        if (small) snap(at === null ? ["Hết đường: ghi nốt phần còn lại", "All used: write what is left"] : [`Kẹt ở ${L(u, 0)}: lùi lại`, n > 1 ? `Stuck at ${L(u, 1)}: back up` : "Stuck: back up"], at === null ? [`Mọi cạnh đã đi. Lùi hết về đầu, ${wrote.length} chữ số trên đường thành chữ số <b>chính thức</b> (${back}).`, `Every edge is used. Back up to the start; the ${wrote.length} digit${S(wrote.length)} on the path become${wrote.length === 1 ? "s" : ""} <b>final</b> (${back}).`] : [`${L(u, 0)} hết cạnh ra. Lùi tới ${L(at, 0)}, nơi còn cạnh. ${wrote.length} chữ số vừa lùi qua (${back}) được ghi vào <b>cuối chuỗi</b>.`, `${L(u, 1)} has no unused edge. Back up to ${L(at, 1)}, which has one. The ${wrote.length} digit${S(wrote.length)} we passed (${back}) go${wrote.length === 1 ? "es" : ""} to the <b>end of the string</b>.`], [3, 4, 5, 8, 9, 10], { stuck: u, wrote: out.slice(-wrote.length) });
      }
    }
    const answer = "0".repeat(n - 1) + [...out].reverse().map((c) => c % k).join("");
    const seen = new Set();
    for (let i = 0; i + n <= answer.length; i++) seen.add(answer.slice(i, i + n));
    if (seen.size !== E || answer.length !== len) throw new Error("some code is missing");

    push(1, jam.left ? ["Cứ đi tiếp thì bị kẹt", "Just keep going? We get stuck"] : ["Đi bừa không phải lúc nào cũng xong", "Walking blindly may fail"], jam.left ? [`Luôn gõ số nhỏ nhất cho ra mã mới: sau ${jam.path.length} mã, ${n - 1} số cuối là <b>${L(jam.node, 0)}</b> và gõ gì cũng ra mã cũ. Còn <b>${jam.left}</b> mã chưa thử.`, `Always type the smallest digit that gives a new code: after ${jam.path.length} codes the last ${n - 1} digit${n === 2 ? " is" : "s are"} <b>${L(jam.node, 1)}</b>, and any digit repeats an old code. <b>${jam.left}</b> code${S(jam.left)} ${jam.left === 1 ? "is" : "are"} still missing.`] : ["Ở đây cứ đi là xong, nhưng khi n lớn hơn, ta có thể kẹt lúc còn nhiều mã chưa thử.", "Here simply walking works, but with a larger n we can get stuck while many codes are missing."], small ? { path: jam.path, node: jam.node, stuck: jam.node, graph: true, trap: true } : { list: true });
    push(2, ["Đổi mã thành cạnh của đồ thị", "Turn codes into edges"], [n > 1 ? `Nút là <b>${n - 1} chữ số cuối</b> vừa gõ. Gõ thêm một số là đi theo một cạnh, và <b>mỗi cạnh là đúng một mã</b>. Cần đi qua mỗi cạnh đúng một lần.` : "Mã một chữ số thì chỉ có một nút, và <b>mỗi cạnh là đúng một mã</b>. Cần đi qua mỗi cạnh đúng một lần.", n > 1 ? `A node is the <b>last ${n - 1} digit${S(n - 1)}</b> typed. Typing one more digit follows an edge, and <b>each edge is exactly one code</b>. We must use every edge exactly once.` : "With one-digit codes there is a single node, and <b>each edge is exactly one code</b>. We must use every edge exactly once."], { graph: true, node: 0, lines: [0, 1, 2] });
    push(2, ["Kẹt thì lùi, không làm lại", "When stuck, back up"], [`Mỗi nút có ${k} cạnh vào, ${k} cạnh ra, nên đường đi chỉ kẹt khi <b>về lại nút xuất phát</b> của nó. Lùi tới nút còn cạnh, đi thêm một vòng rồi ghép vào.`, `Every node has ${k} edge${S(k)} in and ${k} out, so a walk gets stuck only <b>back at its own start</b>. Back up to a node with an unused edge, walk another loop from there and splice it in.`], { graph: true, node: 0, lines: [2, 3] });
    steps.push(...run);
    const fin = { path: [], out: [...out], graph: true, done: true, end: true };
    push(3, [`Kết quả: ${len} chữ số`, `Result: ${len} digit${S(len)}`], [`${n > 1 ? `Thêm ${n - 1} số 0 ở đầu (nút xuất phát). ` : ""}Chuỗi <b>${answer.length > 24 ? answer.slice(0, 24) + "…" : answer}</b> dài đúng ${len}, bằng mức ít nhất có thể.`, `${n > 1 ? `Put ${n - 1} zero${S(n - 1)} in front (the start node). ` : ""}The string <b>${answer.length > 24 ? answer.slice(0, 24) + "…" : answer}</b> has exactly ${len} digit${S(len)}, the least possible.`], { ...fin, lines: [11] });
    push(3, ["Mỗi cửa sổ là một mã khác nhau", "Every window is a different code"], [`Trượt cửa sổ ${n} chữ số từ trái sang phải: gặp đủ <b>${E}</b> mã, không mã nào lặp.`, `Slide a window of ${n} digit${S(n)} from left to right: all <b>${E}</b> code${S(E)} appear${E === 1 ? "s" : ""}, and none repeats.`], { ...fin, windows: true });
    push(3, ["Chi phí và điều nên nhớ", "Cost, and what to remember"], ["Mỗi cạnh vào ngăn xếp một lần, ra một lần: <b>O(kⁿ)</b> thời gian và bộ nhớ. Khi các đoạn chồng lên nhau, hãy biến chúng thành <b>cạnh</b> và tìm chu trình Euler.", "Each edge is pushed once and popped once: <b>O(kⁿ)</b> time and memory. When pieces overlap, turn them into <b>edges</b> and look for an Euler circuit."], { ...fin, windows: true });
    // Nodes in the order of a shorter such string, so that neighbours on the circle are joined.
    const ring = [];
    if (n > 1) { const used = new Set(), go = (u) => { for (let e = 0; e < k; e++) { const c = u * k + e; if (!used.has(c)) { used.add(c); go(c % (N / k)); ring.push(c); } } }; go(0); ring.reverse(); } else ring.push(0);
    return { answer, steps, n, k, E, N, codes, ring, label, small };
  },

  draw(st, g, { n, k, E, N, codes, ring, label, answer }) {
    if (E > 32) return;
    const { W } = g, side = W > 640, colW = side ? Math.min(W / 2 - 20, 500) : W, cx = side ? W / 4 + 14 : W / 2, nr = 21, lr = 17;
    const rx = Math.min(side ? 150 : 112, cx - nr - 2 * lr - 10), ry = side ? 104 : N > 4 ? 94 : 74;
    const pos = {}, first = N === 3 ? -Math.PI / 2 : Math.PI;
    // Room above and below the ellipse: more where a node carries a loop.
    let up = 0, down = 0;
    ring.forEach((u, i) => { const y = Math.sin(first + i / N * 2 * Math.PI), loop = [...Array(k).keys()].some((e) => (u * k + e) % N === u) ? 2 * lr + 6 : 0; up = Math.max(up, -y * (ry + loop) + nr + 3); down = Math.max(down, y * (ry + loop) + nr + 3); });
    up = Math.max(up, 44); down = Math.max(down, 44);
    if (N === 1) up = down = nr + 2 * lr + 12;
    const gy = up, gh = up + down;
    ring.forEach((u, i) => { const a = first + i / N * 2 * Math.PI; pos[u] = N === 1 ? [cx, gy, 0, 1] : [cx + rx * Math.cos(a), gy + ry * Math.sin(a), Math.cos(a), Math.sin(a)]; });
    const onPath = new Set(st.path), final = new Set(st.out), hue = (c) => st.now === c ? "red" : final.has(c) ? "g2" : onPath.has(c) ? "g0" : "line";
    if (st.graph) {
      for (let c = 0; c < E; c++) {
        const u = Math.floor(c / k), v = c % N, e = c % k, [x1, y1, ax, ay] = pos[u], [x2, y2] = pos[v], col = hue(c), hot = col !== "line", o = { c: hot ? col : "soft", w: hot ? 4 : 1.5 };
        let lx, ly;
        if (u === v) {
          const d = nr + lr - 5, q = N === 1 ? e / k * 2 * Math.PI : Math.atan2(ay, ax), X = x1 + Math.cos(q) * d, Y = y1 + Math.sin(q) * d;
          g.box("e" + c, X, Y, 2 * lr, 2 * lr, { c: o.c, fill: "none", edge: o.w, r: lr, layer: 0 });
          lx = X + Math.cos(q) * lr; ly = Y + Math.sin(q) * lr;
        } else {
          const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), both = Math.floor((v * k) / N) !== undefined && [...Array(k).keys()].some((z) => (v * k + z) % N === u), bend = both ? Math.min(20, len * .13) : 0, off = nr + 3;
          const px = dy / len * bend, py = -dx / len * bend, sx = x1 + dx / len * off + px * .5, sy = y1 + dy / len * off + py * .5, tx = x2 - dx / len * off + px * .5, ty = y2 - dy / len * off + py * .5;
          g.line("e" + c, sx, sy, tx, ty, { ...o, arrow: true, bend: bend * .8 });
          const share = N > 4 ? .3 : both ? .42 : .5, q = 4 * share * (1 - share);
          lx = sx + (tx - sx) * share + px * .8 * q; ly = sy + (ty - sy) * share + py * .8 * q;
        }
        g.box("d" + c, lx, ly, 19, 19, { t: String(e), size: 13, c: hot ? col : "line", fill: hot ? "solid" : "pane", r: 10 });
      }
      for (const u of ring) { const [x, y] = pos[u], here = st.node === u; g.box("n" + u, x, y, nr * 2, nr * 2, { t: label(u), size: n > 3 ? 14 : 16, c: here ? "red" : "ink", fill: here ? "tint" : "pane", on: here, r: nr, bold: here }); }
    }
    // The string: digits on the current path fill it from the left, final digits from the right.
    const slots = E + n - 1, left = side ? st.graph ? W - colW : (W - colW) / 2 : 0, s = Math.min(side ? 46 : 40, (colW - 4) / slots), x0 = left + (colW - slots * s) / 2, X = (i) => x0 + (i + .5) * s;
    const base = side ? 0 : st.graph ? gh + 4 : 0, h = Math.min(s - 2, 34), yt = base + (side ? 46 : 42), size = Math.min(18, s * .72);
    g.text("ts", left + colW / 2, yt - h / 2 - 15, st.sample ? ["Đang gõ", "Typing"] : ["Chuỗi cần gõ", "The string to type"], { bold: true, c: "ink" });
    const shown = st.graph || st.end;
    for (let i = 0; i < slots; i++) g.box("slot" + i, X(i), yt, s - 2, h, { layer: 0, r: 4 });
    if (st.sample) for (let i = 0; i <= n; i++) g.box("x" + i, X(i), yt, s - 2, h, { t: i === n ? "1" : "0", size, c: "g0", fill: "tint", r: 4 });
    if (shown) for (let i = 0; i < n - 1; i++) g.box("z" + i, X(i), yt, s - 2, h, { t: "0", size, c: "ink", r: 4 });
    st.path.forEach((c, i) => g.box("q" + c, X(n - 1 + i), yt, s - 2, h, { t: String(c % k), size, c: st.now === c ? "red" : "g0", fill: "tint", on: st.now === c, r: 4 }));
    st.out.forEach((c, i) => g.box("q" + c, X(slots - 1 - i), yt, s - 2, h, { t: String(c % k), size, c: "g2", fill: "tint", on: st.wrote?.includes(c), r: 4 }));
    // All codes: a checklist, which at the end slides under its place in the string.
    const per = side && E === 9 ? 9 : 8, cw = Math.min(58, (colW - 4) / Math.min(per, E)), y1 = yt + h / 2 + (side ? 66 : 56), rows = Math.ceil(E / per);
    if (!st.windows && !st.sample) g.text("tc", left + colW / 2, y1 - 28, [`Các mã (${E})`, `Codes (${E})`], { bold: true, c: "ink" });
    codes.forEach((w, c) => {
      const at = st.windows ? answer.indexOf(w) : st.sample && c < 2 ? c : -1, col = st.windows ? "g2" : st.sample ? "g0" : hue(c), hot = col !== "line";
      if (st.sample && at < 0) return;
      if (at >= 0) g.box("c" + c, X(at) + (n - 1) / 2 * s, yt + h / 2 + 18 + (at % n) * 30, n * s - 3, 26, { t: w, size: Math.min(16, n * s * .42), c: col, fill: "tint", on: st.sample });
      else { const r = Math.floor(c / per), many = Math.min(per, E - r * per); g.box("c" + c, left + colW / 2 + (c % per - (many - 1) / 2) * cw, y1 + r * 32, cw - 5, 27, { t: w, size: 15, c: col, fill: hot ? "tint" : "pane", on: st.now === c, bold: st.now === c }); }
    });
    if (st.graph && !st.end) { g.text("k1", left + colW / 2, y1 + rows * 32 + 2, st.trap ? ["Xanh dương: mã đã thử", "Blue: codes tried"] : ["Xanh dương: đang đi. Xanh lá: đã chốt.", "Blue: on the path. Green: final."], { size: 14 }); }
    g.text("floor", 0, Math.max(side ? gh - 6 : 0, y1 + rows * 32 + 2, yt + h / 2 + n * 30), "");
  },
};
