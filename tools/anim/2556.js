const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2556, Disconnect Path in a Binary Matrix by at Most One Flip. Every step goes right or down, so each path crosses each slanted line of cells exactly once. If some inner slanted line has just one cell that lies on a path, flipping that cell cuts everything. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 0, 1, 0], [0, 1, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 1], [1, 0, 0], [1, 1, 1]]] },
    ex1: { name: ["Không cắt được", "It cannot be cut"], input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]] },
    ex2: { name: ["Vốn đã không có đường", "No path to begin with"], input: [[[1, 0], [0, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 5), A = arr(m, () => arr(n, () => (r(0, 9) < 7 ? 1 : 0))); A[0][0] = A[m - 1][n - 1] = 1; return [A];
  },
  code: [
    ["đi[ô] = tới được từ góc đầu;     về[ô] = từ đó tới được góc cuối", "from[cell] = reachable from the start;     to[cell] = can reach the end"],
    ["góc cuối không tới được:   trả về đúng          (khỏi phải cắt)", "the end is not reachable:   return true          (nothing to cut)"],
    ["với mỗi đường chéo i + j = d,   trừ hai góc:", "for each slanted line i + j = d,   except the two corners:"],
    ["    đếm số ô có cả đi và về", "    count cells having both from and to"],
    ["    đúng 1 ô:   trả về đúng", "    exactly 1:   return true"],
    ["trả về sai", "return false"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = A.length, n = A[0].length, sm = m <= 6 && n <= 7, F = A.map((q) => q.map(() => 0)), B = A.map((q) => q.map(() => 0)); for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (A[i][j]) F[i][j] = (!i && !j) || (i && F[i - 1][j]) || (j && F[i][j - 1]) ? 1 : 0; for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) if (A[i][j]) B[i][j] = (i === m - 1 && j === n - 1) || (i + 1 < m && B[i + 1][j]) || (j + 1 < n && B[i][j + 1]) ? 1 : 0; const ok = !!F[m - 1][n - 1], cnt = Array(m + n - 1).fill(0); A.forEach((q, i) => q.forEach((_, j) => { if (F[i][j] && B[i][j]) cnt[i + j]++; })); let hit = -1; if (ok) for (let d = 1; d < m + n - 2; d++) if (cnt[d] === 1) { hit = d; break; } const answer = !ok || hit >= 0;
    push(0, ["Cắt mọi đường bằng một ô?", "Cut all paths with one cell?"], ["Đi từ góc trên trái tới góc dưới phải, chỉ <b>sang phải hoặc xuống</b>, trên các ô 1. Được đổi <b>nhiều nhất một ô</b>, trừ hai góc.", "Go from the top left to the bottom right, only <b>right or down</b>, over cells of 1. You may flip <b>at most one</b> cell, not the corners."], {});
    push(0, answer ? ["Cắt được", "Yes, it can be cut"] : ["Không cắt được", "No, it cannot"], !ok ? ["Vốn đã không có đường nào.", "There is no path to begin with."] : answer ? ["Mọi đường đều phải đi qua ô đỏ.", "Every path has to pass the red cell."] : ["Luôn có hai đường không chung ô nào ở giữa.", "There are always two paths sharing no inner cell."], { m: ok ? 3 : 0, hit: hit >= 0 ? hit : null, all: true });
    push(1, ["Thử xoá từng ô?", "Try removing each cell?"], ["Mỗi lần lại phải tìm đường từ đầu: <b>O((m · n)²)</b>.", "Each try searches for a path again: <b>O((m · n)²)</b>."], {});
    push(2, ["Ô nào tới được từ góc đầu?", "Which cells can the start reach?"], ["Quét từ trên xuống: một ô tới được nếu ô <b>bên trên hoặc bên trái</b> tới được.", "Sweep downward: a cell is reachable if the one <b>above or on the left</b> is."], { m: 1, lines: [0] });
    if (!ok) push(2, ["Góc cuối không tới được", "The end is not reachable"], ["Không cần cắt gì cả: <b>đúng</b>.", "Nothing has to be cut: <b>true</b>."], { m: 1, lines: [1] }); else { push(2, ["Ô nào nằm trên một đường?", "Which cells lie on a path?"], ["Quét ngược từ góc cuối. Chỉ giữ ô đạt <b>cả hai chiều</b>.", "Sweep back from the end. Keep cells that work <b>both ways</b>."], { m: 2, lines: [0] }); push(2, ["Mỗi bước sang đường chéo kế", "Each step moves one slanted line on"], ["Sang phải hay xuống đều tăng i + j thêm 1. Mỗi đường đi qua mỗi đường chéo <b>đúng một ô</b>.", "Right or down, i + j grows by 1. A path uses <b>exactly one cell</b> of each slanted line."], { m: 3, lines: [2] }); if (sm) for (let d = 1; d < m + n - 2; d++) { const one = cnt[d] === 1; push(2, [`Đường chéo ${d}: ${cnt[d]} ô`, `Slanted line ${d}: ${cnt[d]} cell${es(cnt[d])}`], one ? ["Chỉ một ô: mọi đường đều qua đây. <b>Đổi ô này là cắt hết</b>.", "Just one: every path goes through it. <b>Flip it and all are cut</b>."] : ["Bỏ một ô thì vẫn còn lối khác.", "Remove one and another way remains."], { m: 3, d, one, lines: one ? [2, 3, 4] : [2, 3] }); if (one) break; } else push(2, ["Đếm trên từng đường chéo", "Count on each slanted line"], ["Tìm đường chéo chỉ có một ô.", "Look for a line with just one cell."], { lines: [2, 3, 4] }); if (!answer) push(2, ["Đường chéo nào cũng có từ 2 ô", "Every line has 2 cells or more"], ["Đường sát trên và đường sát dưới <b>không chung ô nào</b>, nên một ô là không đủ.", "The topmost and the bottommost path <b>share no cell</b>, so one flip is not enough."], { m: 3, lines: [5] }); }
    end(answer ? ["Đáp án: <b>được</b>.", "The answer: <b>yes</b>."] : ["Đáp án: <b>không</b>.", "The answer: <b>no</b>."], ["Ba lượt quét lưới: <b>O(m · n)</b>.", "Three sweeps of the grid: <b>O(m · n)</b>."], ["Chỉ đi phải và xuống? Nghĩ theo <b>đường chéo i + j</b>.", "Only right and down? Think in <b>slanted lines i + j</b>."], { m: ok ? 3 : 1, hit: hit >= 0 ? hit : null, lines: !ok ? [1] : answer ? [4] : [5] });
    return { answer, steps, A, F, B, m0: m, n0: n, sm, answer };
  },

  draw(st, g, { A, F, B, m0, n0, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const C = table("t", A, (v, i, j) => { if (!v) return "-"; const u = F[i][j] && B[i][j]; if (st.hit != null && i + j === st.hit && u) return "red!"; if (st.d != null && i + j === st.d && u) return st.one ? "red!" : "g1!"; if (st.m === 1) return F[i][j] ? "g0" : ""; if (st.m >= 2) return u ? "g2" : ""; return ""; }, { max: 46, h: 38, size: 15 }); if (st.d != null) { const d = st.d, i0 = Math.min(m0 - 1, d), j1 = Math.min(n0 - 1, d); g.line("dg", C.X(d - i0) - 12, C.Y(i0) + 10, C.X(j1) + 12, C.Y(d - j1) - 10, { c: st.one ? "red" : "g1", w: 2, dash: true }); } note("n", st.m === 1 ? ["xanh: tới được từ góc đầu", "blue: reachable from the start"] : st.m ? ["xanh lá: nằm trên một đường đi", "green: lies on some path"] : ["mờ: ô 0, không bước lên được", "faint: 0, cannot be stepped on"], { size: 12.5 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không", "no"]);
    g.text("floor", 0, y, "");
  },
};
