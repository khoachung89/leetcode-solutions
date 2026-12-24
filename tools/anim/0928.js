const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 928, Minimize Malware Spread II. Infected nodes are lifted out of a small network, the clean nodes left fall into groups, and a table counts the groups that only one infected node can reach. Viewers play, pause, step or scrub, switch language, change speed and try random networks. It reads like a connected-components visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [net(11, [[0, 1], [3, 4], [4, 6], [7, 9], [9, 10], [2, 0], [2, 3], [5, 6], [5, 8], [8, 7]]), [2, 5, 8]] },
    tie: { name: ["Bằng điểm", "A tie"], input: [net(8, [[0, 1], [3, 4], [1, 2], [4, 5], [6, 7], [2, 6], [5, 7]]), [5, 2]] },
    none: { name: ["Không cứu được ai", "Nothing to save"], input: [net(7, [[0, 2], [2, 4], [1, 0], [3, 4], [3, 5], [5, 6], [6, 1]]), [3, 1]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), n = 7 + R(4), edges = [];
    for (let i = 1; i < n; i++) if (Math.random() < .85) edges.push([R(i), i]);
    if (R(2)) edges.push([R(n), R(n)]);
    const all = Array.from({ length: n }, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return [net(n, edges), all.slice(0, 2 + R(3))];
  },
  code: [
    ["clean = nodes not in initial          # nhấc các máy nhiễm ra", "clean = nodes not in initial          # lift the infected out"],
    ["join linked clean nodes into groups   # gộp cụm máy sạch", "join linked clean nodes into groups   # union-find"],
    "for u in initial:",
    "    for g in groups linked to u: spreaders[g].add(u)",
    "for g in groups:",
    "    if len(spreaders[g]) == 1:",
    ["        saved[the only spreader] += size[g]", "        saved[the only spreader] += size[g]"],
    ["return u with most saved              # hòa thì số nhỏ nhất", "return u with most saved              # tie: smallest number"],
  ],

  record([graph, initial]) {
    const n = graph.length, steps = [], sorted = [...initial].sort((a, b) => a - b), bad = new Set(initial), edges = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (graph[i][j]) edges.push([i, j]);
    const spread = (from, gone = -1) => { const s = new Set(from), q = [...from]; for (const u of q) for (let v = 0; v < n; v++) if (v !== gone && graph[u][v] && !s.has(v)) { s.add(v); q.push(v); } return s; };
    const groups = [], home = Array(n).fill(-1);
    for (let i = 0; i < n; i++) if (!bad.has(i) && home[i] < 0) {
      const nodes = [i]; home[i] = groups.length;
      for (const u of nodes) for (let v = 0; v < n; v++) if (graph[u][v] && !bad.has(v) && home[v] < 0) { home[v] = groups.length; nodes.push(v); }
      groups.push({ nodes: nodes.sort((a, b) => a - b), by: [] });
    }
    for (const u of sorted) for (let v = 0; v < n; v++) if (graph[u][v] && home[v] >= 0 && !groups[home[v]].by.includes(u)) groups[home[v]].by.push(u);
    const saved = Object.fromEntries(sorted.map((u) => [u, 0]));
    for (const g of groups) if (g.by.length === 1) saved[g.by[0]] += g.nodes.length;
    let answer = sorted[0], best = -1;
    for (const u of sorted) if (saved[u] > best) { best = saved[u]; answer = u; }
    const after = [...spread(initial)], totals = sorted.map((u) => spread(initial.filter((x) => x !== u), u).size), least = Math.min(...totals);
    if (sorted[totals.indexOf(least)] !== answer) throw new Error("simulation disagrees");
    const P = (c, w, pl = w + "s") => `${c} ${c === 1 ? w : pl}`, push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [], ...extra });

    push(0, ["Một mạng máy tính", "A computer network"], [`Có ${n} máy. Hàng dưới là <b>${P(initial.length, "máy", "máy")} nhiễm</b> mã độc từ đầu, phía trên là các máy còn sạch.`, `There are ${n} computers. The bottom row holds the <b>${initial.length} infected</b> at the start, and the clean ones are above.`]);
    push(0, ["Mã độc lan theo đường truyền", "The malware spreads"], [`Máy nối với máy nhiễm thì cũng nhiễm. Nếu để yên, cuối cùng có <b>${after.length}</b> máy nhiễm.`, `Any computer linked to an infected one gets infected. Left alone, <b>${after.length}</b> end up infected.`], { sick: after });
    push(0, ["Gỡ hẳn một máy", "Remove one completely"], ["Chọn một máy nhiễm để <b>gỡ khỏi mạng, cắt luôn mọi dây</b> của nó, sao cho cuối cùng ít máy nhiễm nhất. Hòa thì lấy số nhỏ nhất.", "Pick one infected computer to <b>remove along with all its links</b>, so that the fewest end up infected. On a tie, take the smallest number."]);
    push(1, ["Thử gỡ từng máy?", "Try removing each one?"], ["Mỗi lần thử phải cho mã độc lan lại từ đầu. Với 300 máy là 90.000 cặp mỗi lần, lặp lại <b>tới 300 lần</b>.", "Every trial spreads the malware again from the start. With 300 computers that is 90,000 pairs a time, up to <b>300 times</b>."]);
    const whole = [...spread([answer])], mates = whole.filter((v) => bad.has(v)).length;
    push(1, ["Dùng lại cách của bài 924?", "Reuse the idea of 924?"], mates > 1 && best > 0 ? [`Bài 924 gộp cụm trên <b>cả mạng</b>. Cụm chứa máy ${answer} có ${mates} máy nhiễm nên tưởng không cứu được ai, nhưng gỡ máy là <b>cắt đứt đường lây</b>.`, `Problem 924 groups the <b>whole network</b>. The group of ${answer} has ${mates} infected, so nothing seems to help, yet a removal <b>cuts the paths</b>.`]
      : ["Bài 924 gộp cụm trên <b>cả mạng</b>, tính cả máy nhiễm. Ở đây máy bị gỡ mất luôn dây, nên cụm <b>có thể vỡ ra</b> và cách đếm đó sai.", "Problem 924 groups the <b>whole network</b>, infected ones included. Here the removed one loses its links, so a group <b>may fall apart</b> and that count is wrong."], { sick: after, look: answer });
    push(2, ["Nhấc các máy nhiễm ra", "Lift the infected out"], groups.length ? [`Chỉ gộp <b>các máy sạch</b> nối nhau. Được ${P(groups.length, "cụm", "cụm")}, không cụm nào đi qua máy nhiễm.`, `Join only the <b>clean computers</b> that are linked. That gives ${P(groups.length, "group")}, and none passes through an infected one.`] : ["Mọi máy đều nhiễm sẵn nên <b>không có cụm sạch nào</b>.", "Every computer is infected already, so there are <b>no clean groups</b>."], { seen: groups.map((_, i) => i), faint: true, lines: [0, 1] });
    const open = groups.map((_, i) => i), judged = [], sum = Object.fromEntries(sorted.map((u) => [u, 0]));
    groups.forEach((g, i) => {
      judged.push(i);
      const k = g.nodes.length, c = g.by.length;
      if (c === 1) sum[g.by[0]] += k;
      if (!c && k < 2) return;
      push(2, [`Cụm ${g.nodes.join(", ")}`, `Group ${g.nodes.join(", ")}`], c === 1 ? [`Chỉ <b>máy ${g.by[0]}</b> chạm tới cụm này. Gỡ nó là cứu được cả ${k} máy.`, `Only <b>${g.by[0]}</b> touches this group. Remove it and ${k === 1 ? "this one is" : `all ${k} are`} saved.`]
        : c ? [`Máy <b>${g.by.join(", ")}</b> cùng chạm tới. Gỡ một máy thì máy khác vẫn lây vào.`, `Computers <b>${g.by.join(", ")}</b> all touch it. Remove one and another still gets in.`]
          : ["Không máy nhiễm nào chạm tới, nên cụm này <b>vốn đã an toàn</b>.", "No infected computer touches it, so it is <b>safe already</b>."], { seen: open, judged: [...judged], focus: i, sums: { ...sum }, lines: c === 1 ? [2, 3, 4, 5, 6] : [2, 3, 4, 5] });
    });
    const rest = { seen: open, judged: open, sums: saved };
    push(2, best ? [`Máy ${answer} cứu được nhiều nhất`, `${answer} saves the most`] : ["Không máy nào cứu được ai", "Nobody saves any"], best ? [`Cộng cỡ các cụm mà <b>chỉ một mình nó</b> chạm tới: máy ${answer} được ${best}.${sorted.filter((u) => saved[u] === best).length > 1 ? " Có máy bằng điểm nên lấy số nhỏ nhất." : ""}`, `Add up the groups that <b>it alone</b> touches: ${answer} gets ${best}.${sorted.filter((u) => saved[u] === best).length > 1 ? " Another one ties, so take the smallest number." : ""}`] : ["Tất cả cùng được 0, nên lấy máy có <b>số nhỏ nhất</b>.", "They all score 0, so take the <b>smallest number</b>."], { ...rest, top: answer, look: answer, lines: [7] });
    const end = { ...rest, top: answer, gone: answer, sick: [...spread(initial.filter((x) => x !== answer), answer)] };
    push(3, [`Kết quả: gỡ máy ${answer}`, `Result: remove ${answer}`], [`Còn <b>${least}</b> máy nhiễm thay vì ${after.length}. Không lựa chọn nào tốt hơn.`, `<b>${least}</b> ${least === 1 ? "ends" : "end"} up infected instead of ${after.length}. No choice does better.`], { ...end, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Đọc ma trận một lần để gộp cụm và một lần để xem ai chạm cụm nào: <b>O(n²)</b>. Bộ nhớ thêm O(n) cho gộp cụm.", "Read the matrix once to form groups and once to see who touches which: <b>O(n²)</b>. Grouping needs O(n) extra memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi được gỡ một đỉnh, hãy <b>nhấc hết các đỉnh nghi vấn ra trước</b>. Phần còn lại vỡ thành cụm, rồi hỏi: cụm này có <b>mấy cửa vào</b>?", "When a node may be removed, <b>lift all the candidates out first</b>. The rest falls into groups, then ask: <b>how many ways in</b> does each have?"], end);
    return { answer, steps, n, edges, groups, sorted, home };
  },

  draw(st, g, { n, edges, groups, sorted, home }) {
    const { W } = g, side = W > 640, area = side ? W - 400 : W, pos = [], cells = groups.map((c) => { const k = c.nodes.length, r = k === 1 ? 0 : k === 2 ? 25 : 18 + k * 5.5; return { r, w: 2 * r + 44, h: 2 * r + 44 }; });
    const lines = [[]];
    let used = 0;
    cells.forEach((c, i) => { if (used + c.w + 10 > area && lines.at(-1).length) { lines.push([]); used = 0; } lines.at(-1).push(i); used += c.w + 10; });
    let y = 6;
    for (const line of lines) {
      const h = Math.max(46, ...line.map((i) => cells[i].h)), w = line.reduce((s, i) => s + cells[i].w + 10, -10);
      let x = (area - w) / 2;
      for (const i of line) {
        const c = cells[i], cx = x + c.w / 2, cy = y + h / 2, by = groups[i].by.length, f = st.focus === i, j = st.judged?.includes(i);
        c.at = groups[i].nodes.map((v, k, a) => { const t = Math.PI * (2 * k / a.length - (a.length === 2 ? 1 : .5)); return [cx + Math.cos(t) * c.r, cy + Math.sin(t) * c.r]; });
        for (const v of groups[i].nodes) pos[v] = [cx, cy];
        if (st.seen.includes(i)) g.box("g" + i, cx, cy, c.w, c.h, { c: f ? "ink" : !j ? "line" : by === 1 ? "g2" : by ? "g1" : "line", fill: "pane", on: f, r: 14, layer: 0 });
        x += c.w + 10;
      }
      y += h + 10;
    }
    const iy = y + 44, mid = (u) => { const m = edges.filter((e) => e.includes(u)).map((e) => pos[e[0] === u ? e[1] : e[0]]).filter(Boolean); return m.length ? m.reduce((s, p) => s + p[0], 0) / m.length : area / 2; };
    const row = sorted.map((u) => [u, mid(u)]).sort((a, b) => a[1] - b[1]), gap = Math.min(110, area / row.length);
    row.forEach(([u], i) => pos[u] = [area / 2 + (i - (row.length - 1) / 2) * gap, iy]);
    // Seat the clean nodes so that no link runs over a node it does not belong to.
    const near = ([px, py], [ax, ay], [bx, by]) => { const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)); };
    groups.forEach(({ nodes }, i) => {
      const links = edges.filter(([a, b]) => nodes.includes(a) || nodes.includes(b)), k = nodes.length;
      let best = Infinity, seat = nodes;
      for (const p of k > 5 ? nodes.map((_, r) => [...nodes.slice(r), ...nodes.slice(0, r)]) : orders(nodes)) {
        const at = (v) => p.includes(v) ? cells[i].at[p.indexOf(v)] : pos[v];
        let cost = 0;
        for (const [a, b] of links) { const A = at(a), B = at(b); cost += Math.hypot(A[0] - B[0], A[1] - B[1]) / 100; for (const v of p) if (v !== a && v !== b && near(at(v), A, B) < 21) cost += 20; }
        if (cost < best - 1e-9) { best = cost; seat = p; }
      }
      seat.forEach((v, j) => pos[v] = cells[i].at[j]);
    });
    for (const [a, b] of edges) {
      const ia = home[a] < 0, ib = home[b] < 0, u = ia ? a : b, cut = st.gone === a || st.gone === b, hot = st.focus !== undefined && ia !== ib && home[ia ? b : a] === st.focus;
      if (cut) continue;
      const far = ia && ib && Math.abs(pos[a][0] - pos[b][0]) > gap * 1.5, l = pos[a][0] < pos[b][0] ? [a, b] : [b, a];
      g.line(`e${a}_${b}`, ...pos[l[0]], ...pos[l[1]], { c: hot ? "red" : "soft", w: hot ? 3 : 1.8, dash: ia || ib ? st.faint : false, dim: st.faint && (ia || ib) && .4, bend: far ? 26 : 0 });
    }
    for (let v = 0; v < n; v++) {
      const first = home[v] < 0, out = st.gone === v, sick = st.sick?.includes(v), safe = st.gone !== undefined && !sick;
      g.box("n" + v, ...pos[v], 32, 32, { t: String(v), size: 17, bold: true, r: 16, c: out ? "line" : first || sick ? "red" : safe ? "g2" : "ink", fill: out ? "none" : first ? "solid" : sick || safe ? "tint" : "pane", dash: out, on: !out && (st.look === v || st.focus !== undefined && groups[st.focus].by.includes(v)), dim: st.faint && first && .45 });
    }
    g.text("lg", area / 2, iy + 36, st.gone !== undefined ? ["Đỏ: vẫn nhiễm. Xanh: an toàn", "Red: still infected. Green: safe"] : st.sick ? ["Đỏ nhạt: bị lây sau đó", "Light red: infected later"] : ["Đỏ: nhiễm ngay từ đầu", "Red: infected at the start"], { size: 14 });
    const top = side ? 14 : iy + 68, tw = side ? 370 : Math.min(W, 370), tx = side ? W - 372 : (W - tw) / 2, col = [.12, .5, .88], rh = 32;
    g.text("floor", 0, top + 16 + sorted.length * rh + 6, "");
    if (!st.sums) return;
    [["Máy", "Node"], ["Cụm một cửa vào", "Groups only it touches"], ["Cứu được", "Saves"]].forEach((t, k) => g.text("h" + k, tx + col[k] * tw, top, t, { size: 14, bold: true }));
    sorted.forEach((u, i) => {
      const ry = top + 16 + (i + .5) * rh, win = st.top === u, f = st.focus !== undefined && groups[st.focus].by.length === 1 && groups[st.focus].by[0] === u;
      const own = groups.filter((x, k) => st.judged.includes(k) && x.by.length === 1 && x.by[0] === u).map((x) => x.nodes.length).join(" + ");
      g.box("r" + u, tx + tw / 2, ry, tw - 4, rh - 4, { c: win || f ? "g2" : "line", fill: win || f ? "tint" : "pane", on: win, layer: 0 });
      [String(u), own || "0", String(st.sums[u])].forEach((v, k) => g.text(`r${u}_${k}`, tx + col[k] * tw, ry, v, { size: 16, c: "ink", bold: k !== 1 && (k === 0 || v !== "0") }));
    });
  },
};

function orders(a) {
  return a.length < 2 ? [a] : a.flatMap((x, i) => orders([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r]));
}

function net(n, edges) {
  const m = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  for (const [a, b] of edges) m[a][b] = m[b][a] = 1;
  return m;
}
