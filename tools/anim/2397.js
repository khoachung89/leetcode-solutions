const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2397, Maximum Rows Covered by Columns. With at most 12 columns there are few ways to choose them, so try every choice. A row is covered when none of its 1s falls outside the chosen columns, one AND on bit masks. Viewers play, pause, step or scrub, switch language, change speed and try random small grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 1, 1], [0, 1, 1, 0], [1, 1, 1, 0]], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 0, 1]], 2] },
    ex1: { name: ["Chọn hết các cột", "Every column chosen"], input: [[[1, 0, 1, 0], [0, 1, 0, 1]], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 5), n = r(2, 4); return [arr(m, () => arr(n, () => (r(0, 9) < 4 ? 1 : 0))), r(1, n)];
  },
  code: [
    ["mỗi hàng thành một số nhị phân:   bit j bật nếu ô cột j là 1", "each row becomes a binary number:   bit j is on if column j holds 1"],
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi cách chọn đúng k cột   (mặt nạ M):", "for each choice of exactly k columns   (mask M):"],
    ["    hàng được phủ khi   hàng AND (KHÔNG M) = 0          (không có số 1 nào ở ngoài)", "    a row is covered when   row AND (NOT M) = 0          (no 1 is left outside)"],
    ["    tốt nhất = max(tốt nhất,   số hàng được phủ)", "    best = max(best,   number of covered rows)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([G, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = G.length, n = G[0].length, R = G.map((q) => q.reduce((a, v, j) => a | (v << j), 0)), T = []; let answer = 0, bm = 0; const cov = (M) => R.map((x) => (x & ~M) === 0), pc = (v) => v.toString(2).split("1").length - 1; let all = 0; for (let M = 0; M < 1 << n; M++) { if (pc(M) !== k) continue; const v = cov(M), c = v.filter(Boolean).length, up = c > answer; all++; if (up || all === 1) { answer = Math.max(answer, c); bm = M; } if (T.length < 40) T.push({ M, c, up, a: answer }); } const sm = m <= 7 && n <= 7 && T.length <= 20 && all < 40, cl = (M) => Array.from({ length: n }, (_, j) => j).filter((j) => (M >> j) & 1).join(", ");
    const ct = G[0].map((_, j) => G.reduce((a, q) => a + q[j], 0)), gm = ct.map((_, j) => j).sort((a, b) => ct[b] - ct[a] || a - b).slice(0, k).reduce((a, j) => a | (1 << j), 0), gc0 = cov(gm).filter(Boolean).length;
    push(0, [`Chọn đúng ${num(k)} cột`, `Choose exactly ${numE(k)} column${es(k)}`], ["Hàng được <b>phủ</b> khi mọi số 1 của nó nằm trong các cột đã chọn. Hàng toàn 0 luôn được phủ. Phủ nhiều hàng nhất.", "A row is <b>covered</b> when all its 1s lie in chosen columns. An all-0 row always is. Cover as many rows as possible."], {});
    push(0, [`Phủ được nhiều nhất ${num(answer)} hàng`, `At most ${numE(answer)} row${es(answer)} covered`], k ? [`Ví dụ chọn cột <b>${cl(bm)}</b>.`, `For example choose column${es(k)} <b>${cl(bm)}</b>.`] : ["Không được chọn cột nào.", "No column may be chosen."], { M0: bm });
    push(1, ["Chọn các cột nhiều số 1 nhất?", "Take the columns with the most 1s?"], gc0 < answer ? [`Chỉ phủ được <b>${num(gc0)}</b> hàng. Một hàng cần <b>đủ hết</b> các cột của nó.`, `That covers just <b>${numE(gc0)}</b>. A row needs <b>all</b> of its columns.`] : ["Lần này đúng, nhưng một hàng cần <b>đủ hết</b> các cột của nó, nên cách này có thể sai.", "It works here, but a row needs <b>all</b> of its columns, so this can fail."], { M0: gm, bad: gc0 < answer });
    push(2, ["Ít cột thì thử hết", "Few columns: try them all"], ["Nhiều nhất 12 cột, tức chỉ <b>2¹² = 4.096</b> cách chọn. Mỗi hàng viết thành một số nhị phân để so nhanh.", "At most 12 columns means just <b>2¹² = 4,096</b> choices. Write each row as a binary number to compare fast."], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, k ? [`Cột ${cl(t.M)}: phủ ${t.c} hàng`, `Column${es(k)} ${cl(t.M)}: ${t.c} covered`] : ["Không chọn cột nào", "Choose no column"], t.up ? [`Tốt nhất mới: <b>${t.a}</b>.`, `New best: <b>${t.a}</b>.`] : [`Tốt nhất vẫn là <b>${t.a}</b>.`, `The best is still <b>${t.a}</b>.`], { M0: t.M, on: true, a: t.a, c: t.c, up: t.up, lines: [2, 3, 4] })); else push(2, ["Thử từng cách chọn", "Try each choice"], ["Mỗi cách chỉ một phép AND cho mỗi hàng.", "One AND per row each time."], { lines: [2, 3, 4] });
    end([`Nhiều nhất <b>${num(answer)}</b> hàng.`, `At most <b>${numE(answer)}</b> row${es(answer)}.`], ["Mỗi cách chọn xét m hàng: <b>O(2ⁿ × m)</b>, khoảng 50.000 phép.", "m rows per choice: <b>O(2ⁿ × m)</b>, about 50,000 checks."], ["Giới hạn chừng 12 tới 20? Nghĩ ngay tới <b>duyệt mọi tập con</b> bằng bit.", "A limit of 12 to 20? Think of <b>trying all subsets</b> with bits."], { M0: bm, lines: [5] });
    return { answer, steps, G: sm ? G : [], m, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { G, m, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(lưới quá lớn để vẽ)", "(grid too large to draw)"]); else { const M = st.M0, sel = (j) => M != null && (M >> j) & 1, cv = G.map((q) => M != null && q.every((v, j) => !v || sel(j))); const C = table("t", G.map((q, i) => [...q.map(String), M != null ? (cv[i] ? "✓" : "✗") : null]), (v, i, j) => { if (j === n) return cv[i] ? "g2!" : "red"; if (M == null) return v === "1" ? "g0" : ""; if (v === "1") return cv[i] ? "g2" : sel(j) ? "g0" : "red!"; return sel(j) ? "g0-" : "-"; }, { top: [...G[0].map((_, j) => String(j)), M != null ? ["phủ?", "ok?"] : ""], side: G.map((_, i) => String(i)), sw: 22, max: 48, h: 33, size: 16 }); if (M != null) { for (let j = 0; j < n; j++) if (sel(j)) g.line("s" + j, C.X(j) - C.c / 2 + 4, y + 2, C.X(j) + C.c / 2 - 4, y + 2, { c: st.bad ? "red" : "g1", w: 4 }); y += 10; note("lg", ["gạch dưới: cột được chọn, viền đỏ: số 1 bị lọt ra", "underlined: chosen, red edge: a 1 left outside"], { size: 12.5 }); } if (st.on) chips("z", [[`phủ: ${st.c}`, `covered: ${st.c}`], [`tốt nhất: ${st.a}`, `best: ${st.a}`]], (_, i) => (i ? "g2" + (st.up ? "!" : "") : "g0"), { size: 13 }); }
    if (st.done) ans([`${out} hàng`, `${outE} row${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
