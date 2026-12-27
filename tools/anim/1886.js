const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1886, Determine Whether Matrix Can Be Obtained By Rotation. Instead of really turning the matrix, work out which cell each of the four rotations would read, and keep one flag per angle. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of 2 by 2 or 3 by 3 matrices.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0], [0, 1, 0], [0, 0, 0]], [[0, 0, 0], [1, 1, 0], [1, 0, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 1], [1, 0]], [[1, 0], [0, 1]]] },
    ex1: { name: ["Lật gương, không phải xoay", "A mirror image, not a turn"], input: [[[1, 1, 0], [0, 0, 0], [0, 0, 0]], [[0, 0, 0], [0, 0, 0], [1, 1, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3), m = arr(n, () => arr(n, () => r(0, 1))); let t = m.map((q) => [...q]); for (let k = r(0, 3); k > 0; k--) t = t.map((q, i) => q.map((_, j) => t[n - 1 - j][i])); if (r(0, 2) === 0) { const i = r(0, n - 1); t[i][r(0, n - 1)] ^= 1; } return [m, t];
  },
  code: [
    "n, ok = len(mat), [True] * 4",
    "for i in range(n):",
    "    for j in range(n):",
    "        t = target[i][j]",
    "        if mat[i][j] != t: ok[0] = False",
    "        if mat[n-1-j][i] != t: ok[1] = False",
    "        if mat[n-1-i][n-1-j] != t: ok[2] = False",
    "        if mat[j][n-1-i] != t: ok[3] = False",
    "return any(ok)",
  ],

  record([M, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b), spin = (m) => m.map((q, i) => q.map((_, j) => m[n - 1 - j][i])), turns = [M]; for (let k = 1; k < 4; k++) turns.push(spin(turns[k - 1])); const good = turns.map((m) => eq(m, T)), plain = good.includes(true), deg = [0, 90, 180, 270], first = good.indexOf(true);
    const from = (i, j) => [[i, j], [n - 1 - j, i], [n - 1 - i, n - 1 - j], [j, n - 1 - i]], ok = [true, true, true, true], o = { ok: [...ok], cell: null, src: [] };
    const vi = (l) => l.map((k) => deg[k] + "°").join(", "), en = (l) => { const s = l.map((k) => deg[k] + "°"); return s.length < 2 ? s[0] : s.slice(0, -1).join(", ") + " and " + s.at(-1); };
    push(0, ["Xoay có ra được hình bên phải?", "Can turning give the right one?"], ["Mỗi lần xoay cả bảng bên trái <b>90°</b> theo chiều kim đồng hồ, bao nhiêu lần cũng được.", "Each turn rotates the whole left grid by <b>90°</b> clockwise, as many times as you like."], o);
    push(0, plain ? [first ? `Được: xoay ${deg[first]}°` : "Được: đã giống sẵn", first ? `Yes: turn it ${deg[first]}°` : "Yes: they already match"] : ["Không được", "No, it cannot"], plain ? [first ? `Xoay ${num(first)} lần là trùng khít.` : "Không cần xoay lần nào.", first ? `After ${numE(first)} turn${es(first)} the two grids match exactly.` : "No turn is needed."] : ["Xoay đủ bốn hướng vẫn không trùng.", "None of the four directions matches."], { ...o, hue: 1 });
    push(1, ["Xoay một lần, không khớp thì thôi?", "Turn once, and give up if it fails?"], !good[0] && !good[1] && plain ? [`Xoay 90° <b>không khớp</b>, nhưng xoay ${deg[first]}° thì khớp. Phải xét đủ <b>bốn hướng</b>: 0°, 90°, 180°, 270°.`, `A 90° turn <b>does not match</b>, yet ${deg[first]}° does. All <b>four directions</b> must be tried: 0°, 90°, 180°, 270°.`] : ["Một hướng không khớp chưa nói lên điều gì. Phải xét đủ <b>bốn hướng</b>: 0°, 90°, 180°, 270°; xoay lần thứ tư là về chỗ cũ.", "One failed direction proves nothing. All <b>four directions</b> must be tried: 0°, 90°, 180°, 270°; a fourth turn is back at the start."], { ...o, once: turns[1] });
    push(1, ["Không cần xoay thật", "No need to really turn it"], [`Ô (i, j) sau khi xoay lấy số từ đúng <b>một ô cũ</b>. Ví dụ ô (0, 0) sau khi xoay 90° lấy từ ô (${n - 1}, 0). Chỉ cần <b>nhìn đúng ô đó</b>.`, `After a turn, cell (i, j) gets its number from exactly <b>one old cell</b>. After 90°, cell (0, 0) comes from cell (${n - 1}, 0). Just <b>look at that cell</b>.`], { ...o, cell: [0, 0], src: [[n - 1, 0, "g1"]] });
    push(2, ["Bốn hướng đều còn hy vọng", "All four directions are still alive"], ["Đi qua từng ô của bảng bên phải. Hướng nào đọc ra số khác thì <b>bị loại</b>.", "Go through every cell of the right grid. A direction that reads a different number is <b>ruled out</b>."], { ...o, tab: 1, lines: [0] });
    let stop = false; for (let i = 0; i < n && !stop; i++) for (let j = 0; j < n && !stop; j++) { const t = T[i][j], F = from(i, j), vals = F.map(([a, b]) => M[a][b]), was = [0, 1, 2, 3].filter((k) => ok[k]), out = was.filter((k) => vals[k] !== t); out.forEach((k) => { ok[k] = false; }); const src = was.map((k) => [...F[k], out.includes(k) ? "red#" : "g2#"]); stop = !ok.includes(true);
    push(2, out.length ? [`Ô (${i}, ${j}) cần ${t}: loại ${vi(out)}`, `Cell (${i}, ${j}) needs ${t}: ${en(out)} out`] : [`Ô (${i}, ${j}) cần ${t}: khớp`, `Cell (${i}, ${j}) needs ${t}: fine`], stop ? ["Không còn hướng nào. Các ô sau không thay đổi được nữa.", "No direction is left. The remaining cells cannot change that."] : out.length ? [`Hướng vừa loại đọc ra ${1 - t}. Còn lại: <b>${vi([0, 1, 2, 3].filter((k) => ok[k]))}</b>.`, `What was ruled out read ${1 - t}. Still alive: <b>${en([0, 1, 2, 3].filter((k) => ok[k]))}</b>.`] : [was.length === 1 ? `Hướng ${vi(was)} đọc ra đúng ${t}.` : `Các hướng còn lại đều đọc ra ${t}.`, was.length === 1 ? `${en(was)} reads ${t}, as it should.` : `Every direction still alive reads ${t}.`], { ok: [...ok], cell: [i, j], src, vals: vals.map((v, k) => (was.includes(k) ? String(v) : "")), tab: 1, lines: [1, 2, 3, ...was.map((k) => 4 + k)] }); }
    const answer = ok.includes(true); if (answer !== plain || (n <= 10 && !stop && !eq(ok, good))) throw new Error("recorded run differs from really turning");
    const left = [0, 1, 2, 3].filter((k) => ok[k]);
    end(answer ? [`<b>true</b>: hướng ${vi(left)} khớp ở mọi ô.`, `<b>true</b>: ${en(left)} match${left.length === 1 ? "es" : ""} in every cell.`] : ["<b>false</b>: cả bốn hướng đều bị loại.", "<b>false</b>: all four directions were ruled out."], [`Mỗi ô xem bốn chỗ: <b>O(n²)</b>. Không tạo bảng mới nào.`, "Four looks per cell: <b>O(n²)</b>. No new grid is built."], ["Cần so sánh sau khi xoay hay lật? Hỏi <b>ô này lấy số từ ô nào</b>, rồi đọc thẳng. Bài 48 là xoay thật tại chỗ.", "Comparing after a turn or a flip? Ask <b>which cell this one comes from</b> and read it directly. Problem 48 really turns the grid in place."], { ...o, ok: [...ok], tab: 1, hue: 1, lines: [8] });
    return { answer, steps, M, T, n };
  },

  draw(st, g, { M, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const half = W / 2 - 14, xl = W / 2 - Math.min(half / 2 + 8, 120), xr = W / 2 + Math.min(half / 2 + 8, 120), y0 = y;
    g.text("ml", xl, y + 12, st.once ? ["mat xoay 90°", "mat after 90°"] : "mat", { size: 14, bold: true }); g.text("mr", xr, y + 12, "target", { size: 14, bold: true });
    y = y0 + 22; const L = st.once || M; table("m", L.map((q) => q.map(String)), (v, i, j) => { const s = st.src.find((q) => q[0] === i && q[1] === j); return s ? s[2] : st.once && v !== String(T[i][j]) ? "red" : v === "1" ? "g0" : "line"; }, { x: xl, w: half, max: 42, h: 42 });
    y = y0 + 22; table("q", T.map((q) => q.map(String)), (v, i, j) => (st.cell && st.cell[0] === i && st.cell[1] === j ? "g1#" : st.hue && answer ? (v === "1" ? "g2" : "line") : v === "1" ? "g0" : "line"), { x: xr, w: half, max: 42, h: 42 });
    if (st.tab) { y += 8; table("f", [...(st.vals ? [st.vals] : []), st.ok.map((v) => (v ? "✓" : "✗"))], (v, i, k) => (st.vals && i === 0 ? (v === "" ? "line~" : v === String(T[st.cell[0]][st.cell[1]]) ? "g2" : "red") : st.ok[k] ? "g2#" : "red-"), { top: ["0°", "90°", "180°", "270°"], side: st.vals ? [["đọc ra", "reads"], ["còn?", "alive?"]] : [["còn?", "alive?"]], sw: 62, h: 36, max: 56 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
