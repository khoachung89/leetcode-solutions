const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 924, Minimize Malware Spread. A small computer network splits into connected groups, and a table notes how many infected nodes each group holds and what cleaning one of them would save. Viewers play, pause, step or scrub, switch language, change speed and try random networks. It reads like a union-find visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [net(9, [[0, 1], [1, 2], [2, 3], [0, 3], [4, 5], [5, 6], [7, 8]]), [0, 3, 5, 8]] },
    tie: { name: ["Bằng điểm", "A tie"], input: [net(7, [[0, 4], [4, 6], [1, 2], [2, 3], [1, 3]]), [6, 2, 5]] },
    none: { name: ["Không cứu được ai", "Nothing to save"], input: [net(7, [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [4, 6]]), [3, 1, 4, 6]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 6 + R(4), edges = [];
    for (let i = 1; i < n; i++) if (Math.random() < .68) edges.push([R(i), i]);
    if (R(2)) edges.push([R(n), R(n)]);
    const all = Array.from({ length: n }, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return [net(n, edges), all.slice(0, 2 + R(3))];
  },
  code: [
    ["for i, j in edges(graph):             # gộp các máy nối nhau", "for i, j in edges(graph):             # join linked computers"],
    "    parent[find(i)] = find(j)",
    ["size = nodes per root                 # số máy trong mỗi cụm", "size = nodes per root                 # computers in each group"],
    ["infected = initial nodes per root     # số máy nhiễm trong cụm", "infected = initial nodes per root     # infected ones in it"],
    "answer, best = min(initial), 0",
    "for u in sorted(initial):",
    "    r = find(u)",
    "    if infected[r] == 1 and size[r] > best:",
    "        best, answer = size[r], u",
    "return answer",
  ],

  record([graph, initial]) {
    const n = graph.length, steps = [], sorted = [...initial].sort((a, b) => a - b), parent = graph.map((_, i) => i), find = (x) => parent[x] === x ? x : find(parent[x]), edges = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (graph[i][j]) { edges.push([i, j]); parent[find(i)] = find(j); }
    const spread = (from) => { const s = new Set(from), q = [...from]; for (const u of q) for (let v = 0; v < n; v++) if (graph[u][v] && !s.has(v)) { s.add(v); q.push(v); } return s; };
    const groups = [];
    for (let i = 0; i < n; i++) { const r = find(i); let g = groups.find((x) => x.r === r); if (!g) groups.push(g = { r, nodes: [] }); g.nodes.push(i); }
    for (const g of groups) g.bad = g.nodes.filter((v) => initial.includes(v)).length;
    const of = (u) => groups.findIndex((g) => g.nodes.includes(u)), after = [...spread(initial)], P = (c, w, pl = w + "s") => `${c} ${c === 1 ? w : pl}`;
    const totals = sorted.map((u) => spread(initial.filter((x) => x !== u)).size), least = Math.min(...totals);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [], rows: [], ...extra });

    push(0, ["Một mạng máy tính", "A computer network"], [`Có ${n} máy, nét nối là đường truyền. Ban đầu <b>${initial.length} máy nhiễm</b> mã độc (màu đỏ).`, `There are ${n} computers, and lines are links. At first <b>${initial.length} ${initial.length === 1 ? "is" : "are"} infected</b> with malware (red).`]);
    push(0, ["Mã độc lan theo đường truyền", "The malware spreads"], [`Máy nào nối với máy nhiễm thì cũng nhiễm, cứ thế cho tới hết. Cuối cùng có <b>${after.length}</b> máy nhiễm.`, `Any computer linked to an infected one gets infected, on and on. In the end <b>${after.length}</b> ${after.length === 1 ? "is" : "are"} infected.`], { sick: after });
    push(0, ["Chỉ được chữa trước một máy", "Clean just one at the start"], ["Chọn <b>một</b> máy trong số nhiễm ban đầu để chữa, sao cho cuối cùng ít máy nhiễm nhất. Bằng nhau thì lấy <b>số nhỏ nhất</b>.", "Pick <b>one</b> of the initially infected to clean, so that the fewest end up infected. On a tie, take the <b>smallest number</b>."]);
    push(1, ["Thử chữa từng máy?", "Try cleaning each one?"], [`Mỗi lần chữa thử lại cho mã độc lan lại từ đầu. Với 300 máy, mỗi lần soi 90.000 cặp, mà phải lặp lại <b>tới 300 lần</b>.`, `Every trial spreads the malware again from the start. With 300 computers each trial checks 90,000 pairs, up to <b>300 times</b>.`]);
    const big = [...groups].filter((g) => g.bad).sort((a, b) => b.nodes.length - a.nodes.length)[0], bu = big.nodes.find((v) => initial.includes(v));
    push(1, ["Chữa máy ở cụm lớn nhất?", "Clean in the largest group?"], big.bad > 1 ? [`Chữa máy ${bu} ở cụm ${big.nodes.length} máy thì nó <b>bị lây lại ngay</b> từ máy nhiễm khác cùng cụm. Không cứu được ai.`, `Clean ${bu} in the group of ${big.nodes.length} and it <b>gets infected again</b> by another infected one in the group. Nobody is saved.`] : ["Ở đây may mắn là đúng. Nhưng nếu cụm lớn nhất có <b>hai máy nhiễm</b> thì chữa một máy cũng vô ích.", "Here that happens to work. But if the largest group had <b>two infected</b>, cleaning one would be useless."], { sick: after, focus: groups.indexOf(big), look: bu });
    push(2, ["Chia mạng thành các cụm", "Split into groups"], ["Mã độc không nhảy được giữa hai nhóm máy không nối nhau. Vậy cứ gộp các máy nối nhau thành <b>cụm</b> rồi xét riêng từng cụm.", "Malware cannot jump between computers that are not linked. So join linked ones into <b>groups</b> and look at each group alone."], { lines: [0, 1] });
    const done = [];
    groups.forEach((g, i) => {
      done.push(i);
      const k = g.nodes.length, b = g.bad;
      if (k < 2 && !b) return;
      push(2, [`Cụm ${g.nodes.join(", ")}`, `Group ${g.nodes.join(", ")}`], [`${k} máy, trong đó <b>${b || "không có"} máy nhiễm</b>. ${b === 1 ? "Chữa máy đó là cả cụm an toàn." : b ? "Chữa một máy thì vẫn còn máy khác lây lại." : "Cụm này vốn đã an toàn."}`, `${P(k, "computer")}, <b>${b || "none"} infected</b>. ${b === 1 ? "Clean that one and the whole group is safe." : b ? "Clean one and another still infects it again." : "This group is safe already."}`], { seen: [...done], focus: i, lines: [0, 1, 2, 3] });
    });
    const all = groups.map((_, i) => i), rows = [];
    let answer = sorted[0], best = 0;
    sorted.forEach((u) => {
      const i = of(u), g = groups[i], k = g.nodes.length, save = g.bad === 1 ? k : 0, better = save > best;
      if (better) { best = save; answer = u; }
      rows.push({ u, size: k, bad: g.bad, save });
      push(2, save ? [`Máy ${u}: cứu được ${save}`, `Computer ${u}: saves ${save}`] : [`Máy ${u}: không cứu được ai`, `Computer ${u}: saves none`], save ? [`Máy ${u} là máy nhiễm <b>duy nhất</b> trong cụm. ${better ? "Đây là lựa chọn tốt nhất tới giờ." : `Nhưng không hơn máy ${answer}, đã cứu được ${best}.`}`, `${u} is the <b>only</b> infected one in its group. ${better ? "This is the best choice so far." : `But it does not beat ${answer}, which saves ${best}.`}`] : [`Cụm này có <b>${g.bad}</b> máy nhiễm. Chữa riêng máy ${u} không đổi được gì.`, `This group holds <b>${g.bad}</b> infected. Cleaning only ${u} changes nothing.`], { seen: all, focus: i, look: u, rows: [...rows], top: best ? answer : undefined, lines: better ? [5, 6, 7, 8] : [5, 6, 7] });
    });
    const left = spread(initial.filter((x) => x !== answer)), end = { seen: all, sick: [...left], cured: answer, rows, top: answer, end: true };
    push(3, [`Kết quả: chữa máy ${answer}`, `Result: clean ${answer}`], best ? [`Còn <b>${left.size}</b> máy nhiễm thay vì ${after.length}. Không lựa chọn nào tốt hơn.`, `<b>${left.size}</b> ${left.size === 1 ? "ends" : "end"} up infected instead of ${after.length}. No choice does better.`] : ["Cụm nào có mã độc cũng có từ hai máy nhiễm, nên chữa ai cũng như nhau. Trả về <b>số nhỏ nhất</b>.", "Every infected group has at least two infected, so all choices are equal. Return the <b>smallest number</b>."], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Đọc ma trận một lần để gộp cụm: <b>O(n²)</b>. Phần đếm và chọn chỉ thêm O(n), bộ nhớ O(n).", "Read the matrix once to form groups: <b>O(n²)</b>. Counting and choosing add only O(n), with O(n) memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ gì lan theo đường nối thì xét theo <b>cụm liên thông</b>. Bỏ một nguồn chỉ có ích khi nó là <b>nguồn duy nhất</b> của cụm.", "For anything spreading along links, think in <b>connected groups</b>. Removing a source helps only if it is the <b>only source</b> there."], end);
    if (totals[sorted.indexOf(answer)] !== least || totals.indexOf(least) !== sorted.indexOf(answer)) throw new Error("simulation disagrees");
    return { answer, steps, n, edges, groups, initial };
  },

  draw(st, g, { n, edges, groups, initial }) {
    const { W } = g, side = W > 640, area = side ? W - 400 : W, pos = [], cells = groups.map((c) => { const k = c.nodes.length, r = k === 1 ? 0 : k === 2 ? 25 : 18 + k * 5.5; return { r, w: 2 * r + 46, h: 2 * r + 46 }; });
    // Groups flow in lines, largest cell sets the height of its line.
    const lines = [[]];
    let used = 0;
    cells.forEach((c, i) => { if (used + c.w + 10 > area && lines.at(-1).length) { lines.push([]); used = 0; } lines.at(-1).push(i); used += c.w + 10; });
    let y = 6;
    for (const line of lines) {
      const h = Math.max(...line.map((i) => cells[i].h)), w = line.reduce((s, i) => s + cells[i].w + 10, -10);
      let x = (area - w) / 2;
      for (const i of line) {
        const c = cells[i], cx = x + c.w / 2, cy = y + h / 2, bad = groups[i].bad, on = st.seen.includes(i), f = st.focus === i;
        groups[i].nodes.forEach((v, k, a) => { const t = Math.PI * (2 * k / a.length - (a.length === 2 ? 1 : .5)); pos[v] = [cx + Math.cos(t) * c.r, cy + Math.sin(t) * c.r]; });
        if (on || f) g.box("g" + i, cx, cy, c.w, c.h, { c: f ? "ink" : bad === 1 ? "g2" : bad ? "g1" : "line", fill: "pane", on: f, r: 14, layer: 0 });
        x += c.w + 10;
      }
      y += h + 10;
    }
    for (const [a, b] of edges) g.line(`e${a}_${b}`, ...pos[a], ...pos[b], { c: "soft", w: 1.8 });
    for (let v = 0; v < n; v++) {
      const first = initial.includes(v) && st.cured !== v, sick = st.sick?.includes(v), saved = st.cured !== undefined && !sick;
      g.box("n" + v, ...pos[v], 32, 32, { t: String(v), size: 17, bold: true, r: 16, c: first ? "red" : sick ? "red" : saved ? "g2" : "ink", fill: first ? "solid" : sick || saved ? "tint" : "pane", on: st.look === v || st.cured === v, pop: st.look === v });
    }
    g.text("lg", area / 2, y + 12, st.cured !== undefined ? ["Đỏ: vẫn nhiễm. Xanh: an toàn", "Red: still infected. Green: safe"] : st.sick ? ["Đỏ nhạt: bị lây sau đó", "Light red: infected later"] : ["Đỏ: nhiễm ngay từ đầu", "Red: infected at the start"], { size: 14 });
    const top = side ? 14 : y + 42, tw = side ? 370 : Math.min(W, 370), tx = side ? W - 372 : (W - tw) / 2, col = [.1, .34, .62, .88], rh = 32;
    g.text("floor", 0, top + 16 + initial.length * rh + 6, "");
    if (!st.rows.length) return;
    [["Máy", "Node"], ["Cỡ cụm", "Group"], ["Số nhiễm", "Infected"], ["Cứu được", "Saves"]].forEach((t, k) => g.text("h" + k, tx + col[k] * tw, top, t, { size: 14, bold: true }));
    st.rows.forEach((r, i) => {
      const ry = top + 16 + (i + .5) * rh, now = st.look === r.u, win = st.top === r.u, c = win ? "g2" : now ? "red" : "line";
      g.box("r" + r.u, tx + tw / 2, ry, tw - 4, rh - 4, { c, fill: win || now ? "tint" : "pane", on: win, layer: 0 });
      [r.u, r.size, r.bad, r.save].forEach((v, k) => g.text(`r${r.u}_${k}`, tx + col[k] * tw, ry, String(v), { size: 16, c: k === 2 && v > 1 ? "g1" : "ink", bold: k === 0 || k === 3 && v > 0 }));
    });
  },
};

function net(n, edges) {
  const m = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (const [a, b] of edges) m[a][b] = m[b][a] = 1;
  return m;
}
