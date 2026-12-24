const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1240, Tiling a Rectangle with the Fewest Squares. Squares are always placed at the lowest leftmost gap, and searches that cannot beat the best tiling are cut. Viewers play, pause, step or scrub, switch language, change speed and try random rectangles. It reads like a backtracking visualizer.",
  samples: {
    main: { name: ["Ví dụ chính, 5 × 6", "Main example, 5 × 6"], input: [5, 6] },
    small: { name: ["Nhỏ, 2 × 3", "Small, 2 × 3"], input: [2, 3] },
    hard: { name: ["Ca khó, 11 × 13", "The tricky one, 11 × 13"], input: [11, 13] },
  },
  random() { const R = () => 2 + Math.floor(Math.random() * 7); return [R(), R()]; },
  code: [
    "def dfs(count):",
    ["    if count >= best: return      # không thể tốt hơn", "    if count >= best: return      # cannot do better"],
    ["    low = cột thấp nhất, bên trái nhất", "    low = the lowest, leftmost column"],
    ["    if low == n: best = count; return   # đầy", "    if low == n: best = count; return   # full"],
    ["    for s in (lớn nhất vừa chỗ .. 1):", "    for s in (largest that fits .. 1):"],
    ["        đặt hình vuông s; dfs(count + 1); gỡ ra", "        place a square s; dfs(count + 1); lift it"],
  ],

  record([n0, m0]) {
    const n = Math.min(n0, m0), m = Math.max(n0, m0), steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const h = Array(m).fill(0), cur = [], found = []; let best = n * m + 1, nodes = 0, cuts = 0, cut1 = null;
    (function dfs() { nodes++; if (cur.length >= best) { cuts++; if (!cut1) cut1 = cur.slice(); return; } const low = Math.min(...h); if (low === n) { best = cur.length; found.push({ sq: cur.slice(), at: nodes }); return; } const a = h.indexOf(low); let b = a; while (b < m && h[b] === low) b++; for (let z = Math.min(b - a, n - low); z; z--) { for (let c = a; c < a + z; c++) h[c] += z; cur.push([a, low, z]); dfs(); cur.pop(); for (let c = a; c < a + z; c++) h[c] -= z; } })();
    const answer = best, win = found.at(-1).sq, first = found[0].sq;
    for (const f of found) { const seen = new Set(); f.sq.forEach(([x, y, z]) => { for (let i = 0; i < z; i++) for (let j = 0; j < z; j++) seen.add(`${x + i},${y + j}`); }); if (seen.size !== n * m || f.sq.reduce((t, q) => t + q[2] ** 2, 0) !== n * m) throw new Error("the squares do not tile the rectangle"); }
    const D = {}, dp = (a, b) => { if (a === b) return 1; const k = `${a},${b}`; if (D[k]) return D[k]; let v = a * b; for (let i = 1; i < a; i++) v = Math.min(v, dp(i, b) + dp(a - i, b)); for (let i = 1; i < b; i++) v = Math.min(v, dp(a, i) + dp(a, b - i)); return (D[k] = v); }, sliced = dp(n, m);
    if (sliced < answer || (sliced !== answer && !(n === 11 && m === 13))) throw new Error(`straight cuts give ${sliced}, not ${answer}`);
    const sz = (q) => q.map((z) => z[2]).join(", "), spot = (q) => { const z = Array(m).fill(0); q.forEach(([x, , k]) => { for (let c = x; c < x + k; c++) z[c] += k; }); const low = Math.min(...z); return low === n ? null : [z.indexOf(low), low]; };

    push(0, ["Lát kín bằng ít hình vuông nhất", "Tile it with the fewest squares"], [`Phủ kín hình ${n} × ${m} bằng các <b>hình vuông</b> cạnh nguyên, không chồng nhau. Cần <b>ít nhất mấy hình</b>?`, `Cover a ${n} × ${m} rectangle with whole-number <b>squares</b>, no overlaps. What is the <b>fewest</b> you need?`], { sq: [] });
    push(1, ["Luôn đặt hình to nhất?", "Always place the biggest?"], first.length > answer ? [`Luôn lấy hình vuông to nhất vừa chỗ thì mất <b>${first.length} hình</b>. Có cách chỉ cần <b>${answer}</b>.`, `Taking the biggest that fits uses <b>${first.length} squares</b>. There is a way with only <b>${answer}</b>.`] : [`Ở đây cũng ra ${answer}, nhưng <b>không phải lúc nào cũng đúng</b>: hình 5 × 6 thì cách này thua.`, `Here it also gives ${answer}, but it is <b>not always right</b>: it loses on a 5 × 6 rectangle.`], { sq: first, bad: first.length > answer });
    push(2, ["Lấp từ dưới lên", "Fill from the bottom"], ["Chỗ trống <b>thấp nhất, bên trái nhất</b> sớm muộn cũng phải có góc của một hình vuông. Vậy luôn đặt vào <b>đúng chỗ đó</b>.", "The <b>lowest, leftmost</b> gap must hold some square's corner sooner or later. So always place the next one <b>right there</b>."], { sq: [], spot: spot([]), lines: [2] });
    push(2, ["Chỉ cần thử các cạnh", "Only the size is a choice"], [`Ở mỗi chỗ thử <b>từ to tới nhỏ</b>: ${Array.from({ length: Math.min(n, 13) }, (_, i) => n - i).slice(0, 6).join(", ")}${n > 6 ? "…" : "."}${n < 11 ? " Số dưới mỗi cột là <b>độ cao đã lấp</b>." : ""}`, `At each gap try sizes <b>from large to small</b>: ${Array.from({ length: n }, (_, i) => n - i).slice(0, 6).join(", ")}${n > 6 ? "…" : "."}${n < 11 ? " The number under a column is its <b>filled height</b>." : ""}`], { sq: [], spot: spot([]), lines: [4, 5] });
    const show = Math.min(first.length, 8); for (let k = 1; k <= show; k++) { const q = first.slice(0, k), z = q.at(-1)[2]; if (k > 3 && k < first.length && first[k][2] === z && k < show) continue; push(2, [`Thử trước: cạnh ${z}`, `First try: size ${z}`], [`Đang dùng <b>${k} hình</b>.`, `<b>${s(k, "square", "squares")}</b> used so far.`], { sq: q, spot: spot(q), lines: [4, 5] }); }
    push(2, [`Kín rồi: ${first.length} hình`, `Full: ${s(first.length, "square", "squares")}`], [`Ghi lại <b>tốt nhất = ${first.length}</b>. Từ giờ chỉ tìm cách dùng ít hơn.`, `Record <b>best = ${first.length}</b>. From now on only look for fewer.`], { sq: first, best: first.length, lines: [3] });
    if (cut1 && !spotFull(cut1)) push(2, ["Cắt bớt nhánh vô ích", "Cut useless branches"], [`Đã dùng ${cut1.length} hình mà <b>chưa kín</b>, không thể tốt hơn ${found.filter((f) => f.sq.length <= cut1.length)[0]?.sq.length ?? first.length}. <b>Dừng ngay</b>, thử cạnh khác.`, `Already ${s(cut1.length, "square", "squares")} and <b>not full</b>, so it cannot beat ${found.filter((f) => f.sq.length <= cut1.length)[0]?.sq.length ?? first.length}. <b>Stop here</b> and try another size.`], { sq: cut1, spot: spot(cut1), best: cut1.length, bad: true, lines: [0, 1] });
    function spotFull(q) { return spot(q) === null; }
    found.slice(1, -1).slice(-3).forEach((f) => push(2, [`Tốt hơn: ${f.sq.length} hình`, `Better: ${f.sq.length} squares`], [`Các cạnh ${sz(f.sq)}. <b>Tốt nhất = ${f.sq.length}</b>.`, `Sizes ${sz(f.sq)}. <b>Best = ${f.sq.length}</b>.`], { sq: f.sq, best: f.sq.length, lines: [3] }));
    if (found.length > 1) { const prev = found.at(-2).sq.length; for (let k = 1; k <= win.length; k++) { const q = win.slice(0, k), z = q.at(-1)[2], full = k === win.length; push(2, full ? [`Tốt hơn: ${answer} hình`, `Better: ${answer} squares`] : [`Nhánh khác: cạnh ${z}`, `Another branch: size ${z}`], full ? [`Kín với ${answer} hình. <b>Tốt nhất = ${answer}</b>.`, `Full with ${answer} squares. <b>Best = ${answer}</b>.`] : [`Đang dùng <b>${k} hình</b>, vẫn ít hơn ${prev}.`, `<b>${s(k, "square", "squares")}</b> used, still under ${prev}.`], { sq: q, spot: spot(q), best: full ? answer : prev, lines: full ? [3] : [4, 5] }); } }
    push(2, ["Thử hết các nhánh", "Every branch tried"], [`Xét <b>${nodes} trạng thái</b>, cắt sớm ${cuts}. Không còn cách nào dưới ${answer} hình.`, `<b>${s(nodes, "state", "states")}</b> visited, ${cuts} cut early. Nothing uses fewer than ${answer}.`], { sq: win, best: answer, lines: [0, 1] });
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Lát kín bằng <b>${answer} hình vuông</b>, cạnh ${sz(win)}.`, `Tiled with <b>${s(answer, "square", "squares")}</b> of size ${sz(win)}.`], { sq: win, end: true });
    push(3, ["Chi phí", "Cost"], ["Trường hợp xấu là <b>số mũ</b>, nhưng cạnh tối đa 13 và cắt nhánh tốt nên chỉ mất <b>vài mili giây</b>.", "The worst case is <b>exponential</b>, but sides are at most 13 and the cuts work well, so it takes <b>milliseconds</b>."], { sq: win, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thử mọi cách: chọn <b>một chỗ bắt buộc phải lấp</b> để khỏi lặp, và <b>cắt</b> khi không thể tốt hơn.", "When trying everything: pick <b>one gap that must be filled</b> to avoid repeats, and <b>cut</b> what cannot win."], { sq: win, end: true });
    return { answer, steps, n, m };
  },

  draw(st, g, { n, m }) {
    const { W } = g, side = W > 640, cx = W / 2, cs = Math.min(46, (W - 16) / m, 236 / n), x0 = cx - (m * cs) / 2, top = 36, bot = top + n * cs, X = (c) => x0 + c * cs, Y = (r) => bot - r * cs, hs = Array(m).fill(0);
    g.text("floor", 0, bot + 30, "");
    g.text("ct", cx, 12, st.best ? [`đang dùng ${st.sq.length} · tốt nhất ${st.best}`, `used ${st.sq.length} · best ${st.best}`] : st.sq.length ? [`đang dùng ${st.sq.length}`, `used ${st.sq.length}`] : [`${n} × ${m}`, `${n} × ${m}`], { size: 15, bold: true, c: st.bad ? "red" : "ink" });
    for (let r = 0; r < n; r++) for (let c = 0; c < m; c++) g.box(`c${r}-${c}`, X(c + 0.5), Y(r + 0.5), cs - 1, cs - 1, { c: "line", fill: "pane", r: 2 });
    st.sq.forEach(([x, y, z], i) => { for (let c = x; c < x + z; c++) hs[c] += z; g.box("q" + i, X(x + z / 2), Y(y + z / 2), z * cs - 3, z * cs - 3, { t: String(z), size: cs * z > 40 ? 18 : 14, bold: true, c: `g${i % 5}`, fill: "tint", on: i === st.sq.length - 1 && !st.end && !!st.spot, r: 5, layer: 1 }); });
    if (st.spot) { const [c, r] = st.spot; g.box("spot", X(c + 0.5), Y(r + 0.5), cs - 4, cs - 4, { t: "?", size: 16, bold: true, c: "red", fill: "pane", dash: true, on: true, r: 4, layer: 1 }); }
    if (cs >= 22) hs.forEach((v, c) => g.text("h" + c, X(c + 0.5), bot + 16, String(v), { size: 14 }));
  },
};
