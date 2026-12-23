const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 749, Contain Virus. Infected regions on a grid are found by flood fill, the region that threatens the most healthy cells is walled off each day, and the others spread at night. Viewers play, pause, step or scrub, switch language, change speed and try random grids. It reads like an outbreak simulation.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 1, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0]]] },
    ring: { name: ["Vòng kín", "A ring"], input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]] },
    two: { name: ["Hai vùng lớn", "Two large regions"], input: [[[1, 1, 1, 0, 0, 0, 0, 0, 0], [1, 0, 1, 0, 1, 1, 1, 1, 1], [1, 1, 1, 0, 0, 0, 0, 0, 0]]] },
  },
  random() {
    for (;;) {
      const m = 4 + Math.floor(Math.random() * 2), n = 5 + Math.floor(Math.random() * 2), grid = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.random() < .2 ? 1 : 0));
      const k = VIRUS(grid).list.length;
      if (k >= 2 && k <= 4) return [grid];
    }
  },
  code: [
    "while True:",
    ["    regions = flood_fill(cells == 1)      # tìm lại từ đầu mỗi ngày", "    regions = flood_fill(cells == 1)      # found afresh every day"],
    "    for region in regions:",
    ["        threat = healthy neighbours (a set)   # ô, không lặp", "        threat = healthy neighbours (a set)   # cells, no repeats"],
    ["        need = infected-healthy edges         # số tường", "        need = infected-healthy edges         # walls"],
    "    worst = max(regions, key=size of threat)",
    "    if no region or threat[worst] is empty: break",
    "    walls += need[worst]",
    ["    mark worst as 2                       # cách ly mãi mãi", "    mark worst as 2                       # sealed for good"],
    "    for region in the others:",
    "        infect every cell in its threat",
    "return walls",
  ],

  record([G]) {
    let g = G.map((r) => [...r]);
    const m = g.length, n = g[0].length, steps = [], walls = [], bill = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, g: g.map((r) => [...r]), walls: [...walls], ...extra });
    const cells = (k) => [`${k} ô`, `${k} cell${k === 1 ? "" : "s"}`], wall = (k) => [`${k} tường`, `${k} wall${k === 1 ? "" : "s"}`], name = (i) => String.fromCharCode(65 + i % 26);
    const one = VIRUS(g), k1 = one.list.length, sick = g.flat().filter(Boolean).length, worst1 = one.list.reduce((b, r, i) => b < 0 || r.threat.length > one.list[b].threat.length ? i : b, -1);
    push(0, ["Virus lan mỗi đêm", "A virus spreads every night"], [`${sick} ô đang nhiễm (chấm tròn), tạo thành ${k1} vùng liền nhau. Mỗi đêm, virus lan sang <b>4 ô kề</b> còn khỏe.`, `${sick} cell${sick === 1 ? " is" : "s are"} infected (round dots), in ${k1} connected region${k1 === 1 ? "" : "s"}. Each night the virus spreads to the <b>4 neighbours</b> that are still healthy.`], { look: one });
    push(0, ["Mỗi ngày chỉ vây được một vùng", "Only one region a day"], ["Ban ngày ta dựng tường quanh <b>đúng một vùng</b>: vùng đe dọa <b>nhiều ô khỏe nhất</b>. Tường dựng trên cạnh giữa ô nhiễm và ô khỏe.", "By day we build walls around <b>exactly one region</b>: the one that threatens the <b>most healthy cells</b>. Walls go on edges between infected and healthy cells."], { look: one, focus: worst1 >= 0 ? worst1 : undefined, need: true });
    push(0, ["Cần tính gì?", "What to compute"], ["Làm theo luật tới khi virus không lan được nữa. Trả về <b>tổng số tường</b> đã dựng.", "Follow the rules until the virus cannot spread any more. Return the <b>total number of walls</b> built."], { look: one });

    const odd = one.list.findIndex((r) => r.edges.length !== r.threat.length);
    if (odd >= 0) {
      const r = one.list[odd], T = cells(r.threat.length), E = wall(r.edges.length);
      push(1, ["Số ô khác số tường", "Cells are not walls"], [`Vùng ${name(odd)} đe dọa <b>${T[0]}</b> nhưng cần <b>${E[0]}</b>, vì một ô khỏe có thể chạm vùng ở nhiều cạnh. Đếm lẫn hai số này là sai ngay.`, `Region ${name(odd)} threatens <b>${T[1]}</b> but needs <b>${E[1]}</b>, since one healthy cell can touch it on several sides. Mixing the two up gives a wrong answer.`], { look: one, focus: odd, need: true, calc: [{ t: [`Ô bị đe dọa: <strong>${r.threat.length}</strong>`, `Threatened cells: <strong>${r.threat.length}</strong>`], c: "g3" }, { t: [`Tường cần: <strong>${r.edges.length}</strong>`, `Walls needed: <strong>${r.edges.length}</strong>`], c: "red" }] });
    } else push(1, ["Số ô khác số tường", "Cells are not walls"], ["Chọn vùng theo <b>số ô bị đe dọa</b>, nhưng cộng <b>số tường</b>. Ở đây hai số bằng nhau, nhưng ô khỏe nằm trong góc sẽ cần nhiều tường hơn một.", "Pick a region by its <b>threatened cells</b>, but add its <b>walls</b>. Here the two are equal, yet a healthy cell in a corner needs more than one wall."], { look: one });
    const later = g.map((r) => [...r]);
    one.list.forEach((r, i) => { if (i !== worst1) r.threat.forEach(([a, b]) => { later[a][b] = 1; }); else r.cells.forEach(([a, b]) => { later[a][b] = 2; }); });
    const after = VIRUS(later).list.length, left = k1 - 1, moves = one.list.some((r, i) => i !== worst1 && r.threat.length);
    push(1, ["Dò vùng một lần rồi dùng mãi?", "Find the regions just once?"], moves ? [`Vây một vùng rồi qua một đêm, ${left} vùng còn lại phình ra và thành <b>${after} vùng</b>${after < left ? ": có vùng đã nhập làm một" : ", với số ô đe dọa khác hẳn"}. Danh sách của hôm qua đã cũ.`, `Seal one region, let a night pass, and the ${left} other${left === 1 ? "" : "s"} grow into <b>${after} region${after === 1 ? "" : "s"}</b>${after < left ? ": some have merged" : ", with new threat counts"}. Yesterday's list is out of date.`] : ["Các vùng phình ra và có thể nhập vào nhau sau mỗi đêm, nên danh sách của hôm qua không dùng lại được.", "Regions grow and may merge every night, so yesterday's list cannot be reused."], moves ? { g: later, look: VIRUS(later), walls: one.list[worst1].edges } : { look: one });

    push(2, ["Luật đã rõ, chỉ cần mô phỏng", "The rules decide everything"], ["Không có gì để chọn lựa: mỗi ngày <b>dò vùng, đếm, vây, cho lan</b>. Với mỗi vùng giữ hai số: tập ô bị đe dọa và số cạnh cần tường.", "There is nothing to choose: every day <b>find regions, count, seal, spread</b>. For each region keep two things: the set of threatened cells and the number of edges to wall."], { look: one, lines: [0] });
    for (let day = 1; ; day++) {
      const look = VIRUS(g), L = look.list, D = [`Ngày ${day}`, `Day ${day}`];
      if (!L.length || L.every((r) => !r.threat.length)) {
        push(2, [`${D[0]}: không còn gì để lan`, `${D[1]}: nothing left to spread`], L.length ? ["Vẫn còn ô nhiễm nhưng quanh chúng không còn ô khỏe nào. Dừng.", "Some cells are infected, but no healthy cell is next to them. Stop."] : bill.length ? ["Mọi ô nhiễm đều đã bị vây. Dừng.", "Every infected cell is sealed off. Stop."] : ["Không có ô nào nhiễm. Dừng.", "No cell is infected. Stop."], { look, lines: [1, 6] });
        break;
      }
      const worst = L.reduce((b, r, i) => r.threat.length > L[b].threat.length ? i : b, 0), few = L.length <= 4;
      if (day === 1 && few) {
        L.forEach((r, i) => push(2, [`${D[0]}: xét vùng ${name(i)}`, `${D[1]}: look at region ${name(i)}`], [`Loang từ một ô ra cả vùng: ${cells(r.cells.length)[0]} nhiễm. Vùng ${name(i)} đe dọa <b>${cells(r.threat.length)[0]}</b> và cần <b>${wall(r.edges.length)[0]}</b>.`, `Flood from one cell to the whole region: ${r.cells.length} infected. Region ${name(i)} threatens <b>${cells(r.threat.length)[1]}</b> and needs <b>${wall(r.edges.length)[1]}</b>.`], { look, focus: i, need: true, known: i + 1, lines: [1, 2, 3, 4] }));
      } else push(2, [`${D[0]}: dò lại các vùng`, `${D[1]}: find the regions again`], [`Bây giờ có ${L.length} vùng. Đếm lại số ô bị đe dọa và số tường của từng vùng. Chữ nhỏ cho biết ô khỏe đang bị vùng nào đe dọa.`, `Now there ${L.length === 1 ? "is 1 region" : `are ${L.length} regions`}. Count threatened cells and walls again. Small letters show which region threatens a healthy cell.`], { look, known: L.length, lines: [1, 2, 3, 4] });
      const w = L[worst], tie = L.filter((r) => r.threat.length === w.threat.length).length > 1, most = Math.max(...L.map((r) => r.edges.length));
      bill.push(w.edges.length);
      const sum = bill.reduce((a, b) => a + b);
      const seal = w.edges.map((e) => e);
      w.cells.forEach(([a, b]) => { g[a][b] = 2; });
      walls.push(...seal);
      push(2, [`Vây vùng ${name(worst)}: thêm ${wall(w.edges.length)[0]}`, `Seal ${name(worst)}: ${wall(w.edges.length)[1]} more`], [`${name(worst)} đe dọa nhiều nhất: ${cells(w.threat.length)[0]}${tie ? " (đồng hạng thì lấy vùng gặp trước)" : ""}.${most > w.edges.length ? " Không phải vùng cần nhiều tường nhất, nhưng luật xét <b>số ô</b>." : ""} Từ nay vùng này bị nhốt mãi mãi.`, `${name(worst)} threatens the most: ${cells(w.threat.length)[1]}${tie ? " (on a tie, take the first one found)" : ""}.${most > w.edges.length ? " It is not the one needing most walls, but the rule looks at <b>cells</b>." : ""} It stays locked from now on.`], { look, known: L.length, worst, fresh: seal.length, calc: [{ t: [`Tổng tường: ${bill.length > 1 ? bill.join(" + ") + " = " : ""}<strong>${sum}</strong>`, `Walls so far: ${bill.length > 1 ? bill.join(" + ") + " = " : ""}<strong>${sum}</strong>`], c: "red" }], lines: [5, 6, 7, 8] });
      const born = {};
      L.forEach((r, i) => { if (i !== worst) r.edges.forEach(([a, b, c, d]) => { if (!g[c][d]) { g[c][d] = 1; born[c + "," + d] = [a, b]; } }); });
      const add = Object.keys(born).length;
      if (add) push(2, [`Đêm ${day}: lan thêm ${cells(add)[0]}`, `Night ${day}: ${cells(add)[1]} more`], [L.length === 2 ? "Vùng còn lại lan sang mọi ô nó đe dọa. Vùng đã bị vây thì không nhúc nhích được." : `${L.length - 1} vùng còn lại lan sang mọi ô chúng đe dọa. Vùng đã bị vây thì không nhúc nhích được.`, L.length === 2 ? "The other region spreads to every cell it threatens. The sealed one cannot move." : `The ${L.length - 1} other regions spread to every cell they threaten. The sealed one cannot move.`], { look: VIRUS(g), born, plain: true, lines: [9, 10] });
    }
    const answer = bill.reduce((a, b) => a + b, 0), safe = g.flat().filter((x) => !x).length, look = VIRUS(g);
    push(3, [`Kết quả: ${answer} tường`, `Result: ${wall(answer)[1]}`], bill.length ? [`Cộng tường của từng ngày: ${bill.join(" + ")}${bill.length > 1 ? ` = <b>${answer}</b>` : ""}. ${safe ? `Còn ${cells(safe)[0]} khỏe mạnh.` : "Không còn ô nào khỏe, nhưng số tường vẫn là đáp án."}`, `Add the walls of each day: ${bill.join(" + ")}${bill.length > 1 ? ` = <b>${answer}</b>` : ""}. ${safe ? `${cells(safe)[1]} stayed healthy.` : "No healthy cell is left, but the wall count is still the answer."}`] : ["Không vùng nào đe dọa ô khỏe, nên không cần dựng tường nào.", "No region threatens a healthy cell, so no wall is needed."], { look, end: true, bill: answer });
    push(3, ["Chi phí", "Cost"], ["Mỗi ngày quét cả lưới và vây được một vùng, nên xấu nhất là <b>O((m · n)²)</b> thời gian. Bộ nhớ <b>O(m · n)</b>.", "Each day scans the grid once and seals one region, so the worst case is <b>O((m · n)²)</b> time. Memory is <b>O(m · n)</b>."], { look, end: true, bill: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài mô phỏng khó ở chỗ <b>đọc luật cho kỹ</b>: chọn theo số ô, cộng theo số cạnh. Tính xong cả ngày rồi mới cho lan cùng lúc.", "A simulation is hard because of its <b>exact rules</b>: choose by cells, add up by edges. Finish the whole day first, then spread all at once."], { look, end: true, bill: answer });
    return { answer, steps, m, n, most: Math.max(1, ...steps.map((s) => s.look.list.length)) };
  },

  draw(st, g, { m, n, most }) {
    const { W } = g, side = W > 640, c = side ? Math.min(60, 300 / m, (W - 260) / n) : Math.min(48, (W - 8) / n), gw = n * c, L = st.look.list;
    const gx = side ? (W - gw - 236) / 2 : (W - gw) / 2, gy = 6, X = (q) => gx + (q + .5) * c, Y = (r) => gy + (r + .5) * c, shade = (i) => ["g0", "g1", "g3", "g4"][i % 4], name = (i) => String.fromCharCode(65 + i % 26);
    const owner = {}, threat = {};
    L.forEach((r, i) => { r.cells.forEach(([a, b]) => { owner[a + "," + b] = i; }); if (st.focus === undefined || st.focus === i) r.threat.forEach(([a, b]) => { (threat[a + "," + b] ||= []).push(i); }); });
    const hush = st.plain || st.end || st.part === 0 && st.focus === undefined;
    st.g.forEach((row, r) => row.forEach((v, q) => {
      const key = r + "," + q, own = owner[key], hot = !hush && !v ? threat[key] : null, far = st.focus !== undefined && own !== undefined && own !== st.focus, colour = own !== undefined && v !== 2 ? shade(own) : null;
      g.box("c" + key, X(q), Y(r), c - 2, c - 2, { t: hot && st.focus === undefined ? hot.map(name).join("").toLowerCase() : "", size: Math.min(15, c * .34), c: hot ? shade(hot[0]) : colour || "line", fill: v && v !== 2 ? "tint" : "pane", dash: !!hot, edge: hot ? 2 : 1, r: 4, dim: far ? .4 : 0, layer: 0, ink: hot ? shade(hot[0]) : undefined });
      if (v) g.box("v" + key, X(q), Y(r), c * .62, c * .62, { t: v === 2 ? "" : name(own ?? st.worst ?? 0), size: Math.min(17, c * .36), c: v === 2 ? "soft" : colour, fill: v === 2 ? "tint" : "solid", r: c, dim: far ? .4 : 0, from: st.born?.[key] ? [X(st.born[key][1]), Y(st.born[key][0])] : undefined });
    }));
    const edge = (key, [a, b, x, y], o) => {
      const mx = (X(b) + X(y)) / 2, my = (Y(a) + Y(x)) / 2, h = c / 2 - 1;
      if (a === x) g.line(key, mx, my - h, mx, my + h, o); else g.line(key, mx - h, my, mx + h, my, o);
    };
    st.walls.forEach((e, i) => edge("w" + e.join(), e, { c: "red", w: i >= st.walls.length - (st.fresh || 0) ? 7 : 5, layer: 2 }));
    if (st.need && st.focus !== undefined) L[st.focus].edges.forEach((e) => edge("n" + e.join(), e, { c: "red", w: 3, dash: true, layer: 2 }));

    // One card per region: how many cells it threatens, how many walls it needs.
    const show = st.known !== undefined ? L.slice(0, st.known) : st.part === 1 || st.part === 0 && st.focus !== undefined ? L.map((r, i) => st.focus === undefined || st.focus === i ? r : null) : [], cw = side ? 208 : Math.min(108, (W - 4) / Math.min(4, most)), sx = gx + gw + 28 + 104;
    const shown = show.map((r, i) => [r, i]).filter(([r]) => r);
    shown.slice(0, side ? 6 : 4).forEach(([r, i], k, all) => {
      const x = side ? sx : W / 2 + (k - (all.length - 1) / 2) * cw, y = side ? gy + 24 + k * 50 : gy + m * c + 44, on = st.worst === i || st.focus === i, gone = st.worst === i;
      g.box("card" + i, x, y, cw - 6, side ? 44 : 68, { c: shade(i), fill: on ? "tint" : "pane", on });
      const a = [`${r.threat.length} ô`, `${r.threat.length} cell${r.threat.length === 1 ? "" : "s"}`], b = [`${r.edges.length} tường`, `${r.edges.length} wall${r.edges.length === 1 ? "" : "s"}`];
      if (side) { g.text("cn" + i, x - 86, y, name(i), { c: shade(i), bold: true, size: 20 }); g.text("ca" + i, x - 26, y, [`đe dọa ${a[0]}`, `threat: ${r.threat.length}`], { c: "ink", bold: gone, size: 15 }); g.text("cb" + i, x + 60, y, b, { c: "red", size: 16 }); }
      else { g.text("cn" + i, x, y - 22, name(i), { c: shade(i), bold: true, size: 17 }); g.text("ca" + i, x, y, a, { c: "ink", bold: gone, size: 14 }); g.text("cb" + i, x, y + 20, b, { c: "red", size: 14 }); }
    });
    if (st.end) {
      const x = side ? sx : W / 2, y = side ? gy + m * c / 2 : gy + m * c + 48;
      g.box("tot", x, y, 150, 52, { t: [`${st.bill} tường`, `${st.bill} wall${st.bill === 1 ? "" : "s"}`], size: 22, c: "red", fill: "tint", on: true, bold: true });
    }
    const fy = Math.max(gy + m * c, side ? gy + Math.min(6, most) * 50 : gy + m * c + 84) + 14;
    const say = st.need ? ["Nét đứt đỏ: tường cần dựng", "Red dashes: walls it needs"] : st.walls.length ? ["Vạch đỏ: tường. Chấm xám: đã vây", "Red bars: walls. Grey dots: sealed"] : null;
    if (say) g.text("leg", side ? gx + gw / 2 : W / 2, fy, say, { size: 14 });
    g.text("floor", 0, fy, "");
  },
};
// All infected regions of a grid: cells, the healthy cells they threaten, and the edges that would need a wall.
function VIRUS(g) {
  const m = g.length, n = g[0].length, seen = new Set(), list = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    if (g[r][c] !== 1 || seen.has(r * n + c)) continue;
    const cells = [], threat = new Map(), edges = [], stack = [[r, c]];
    seen.add(r * n + c);
    while (stack.length) {
      const [x, y] = stack.pop();
      cells.push([x, y]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = x + dx, b = y + dy;
        if (a < 0 || b < 0 || a >= m || b >= n) continue;
        if (g[a][b] === 1 && !seen.has(a * n + b)) { seen.add(a * n + b); stack.push([a, b]); }
        else if (!g[a][b]) { threat.set(a * n + b, [a, b]); edges.push([x, y, a, b]); }
      }
    }
    list.push({ cells, threat: [...threat.values()], edges });
  }
  return { list };
}
