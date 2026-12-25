const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2101, Detonate the Maximum Bombs. Whether one bomb sets off another is a fixed arrow, and arrows go one way since the radii differ. So draw all arrows once and walk from every bomb to see how many it can reach. Viewers play, pause, step or scrub, switch language, change speed and try random a few bombs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 2, 1], [4, 2, 2], [4, 4, 2], [7, 4, 3], [1, 4, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [2, 3, 1], [3, 4, 2], [4, 5, 3], [5, 6, 4]]] },
    ex1: { name: ["Chỉ một chiều", "One way only"], input: [[[2, 1, 3], [6, 1, 4]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const seen = new Set(); return [arr(r(1, 6), () => [r(1, 9), r(1, 7), r(1, 4)]).filter((b) => !seen.has(b[0] + "," + b[1]) && seen.add(b[0] + "," + b[1]))];
  },
  code: [
    ["mũi tên i → j khi   (xi − xj)² + (yi − yj)² ≤ ri²", "arrow i → j if   (xi − xj)² + (yi − yj)² ≤ ri²"],
    ["với mỗi quả s:", "for each bomb s:"],
    ["    đi từ s theo mũi tên,     đếm số quả tới được          (DFS hoặc BFS)", "    walk from s along the arrows,     count the bombs reached          (DFS or BFS)"],
    ["    nhiều nhất = max(nhiều nhất,   số đếm)", "    best = max(best,   count)"],
    ["trả về nhiều nhất", "return best"],
  ],

  record([B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = B.length, G = B.map(([x, w, q], i) => B.map((_, j) => j).filter((j) => j !== i && (x - B[j][0]) ** 2 + (w - B[j][1]) ** 2 <= q * q)), E = []; G.forEach((q, i) => q.forEach((j) => E.push([i, j]))); const go = (s, H) => { const v = new Set([s]), q = [s]; while (q.length) { const u = q.shift(); H[u].forEach((x) => { if (!v.has(x)) { v.add(x); q.push(x); } }); } return [...v]; }, V = B.map((_, s) => go(s, G)), answer = Math.max(...V.map((v) => v.length)), bs = V.findIndex((v) => v.length === answer), Ud = G.map((q, i) => B.map((_, j) => j).filter((j) => q.includes(j) || G[j].includes(i))), ud = Math.max(...B.map((_, s) => go(s, Ud).length)), x0 = Math.min(...B.map((b) => b[0] - b[2])), x1 = Math.max(...B.map((b) => b[0] + b[2])), w0 = Math.min(...B.map((b) => b[1] - b[2])), w1 = Math.max(...B.map((b) => b[1] + b[2])), sm = n <= 7 && x1 - x0 <= 18 && w1 - w0 <= 16, nm = (i) => "ABCDEFG"[i]; const ex = E.length ? E[0] : null;
    push(0, ["Kích một quả, nổ được bao nhiêu?", "Detonate one, how many explode?"], ["Bom nổ kéo theo mọi quả có <b>tâm nằm trong vòng</b> của nó, rồi cứ thế lan tiếp.", "An explosion sets off every bomb whose <b>centre lies inside its circle</b>, and so on."], {});
    push(0, [`Nhiều nhất ${num(answer)} quả`, `At most ${numE(answer)}`], sm ? [`Kích quả ${nm(bs)}.`, `Detonate bomb ${nm(bs)}.`] : ["Chọn đúng quả để kích.", "By choosing the right one."], { V: sm ? V[bs] : [], s: bs, ar: true });
    push(1, ["Gần nhau thì cùng nổ?", "Close together means exploding together?"], ud > answer ? [`Gộp thành nhóm thì được <b>${num(ud)}</b>, sai. Quả to với tới quả nhỏ, nhưng <b>chiều ngược lại chưa chắc</b>.`, `Grouping gives <b>${numE(ud)}</b>, which is wrong. A big one reaches a small one, but <b>not always the other way</b>.`] : ["Không hẳn: quả to với tới quả nhỏ, nhưng <b>chiều ngược lại chưa chắc</b>.", "Not quite: a big one reaches a small one, but <b>not always the other way</b>."], {});
    push(2, ["Vẽ mũi tên i → j", "Draw arrows i → j"], sm && ex ? [`${nm(ex[0])} kéo theo ${nm(ex[1])}: khoảng cách² = ${(B[ex[0]][0] - B[ex[1]][0]) ** 2 + (B[ex[0]][1] - B[ex[1]][1]) ** 2} ≤ ${B[ex[0]][2] ** 2}. So <b>bình phương</b>, khỏi lấy căn.`, `${nm(ex[0])} sets off ${nm(ex[1])}: distance² = ${(B[ex[0]][0] - B[ex[1]][0]) ** 2 + (B[ex[0]][1] - B[ex[1]][1]) ** 2} ≤ ${B[ex[0]][2] ** 2}. Compare <b>squares</b>, no roots.`] : ["So <b>bình phương</b> khoảng cách với bình phương bán kính, khỏi lấy căn.", "Compare the <b>squared</b> distance with the squared radius, no roots."], { ar: true, lines: [0] });
    if (sm) { let b = 0; V.forEach((v, i) => { const up = v.length > b; b = Math.max(b, v.length); push(2, [`Kích ${nm(i)}: nổ ${v.length} quả`, `Detonate ${nm(i)}: ${v.length} explode${v.length === 1 ? "s" : ""}`], v.length > 1 ? [`Lan theo thứ tự ${v.map(nm).join(", ")}.${up ? " <b>Nhiều nhất</b> tới giờ." : ""}`, `It spreads in the order ${v.map(nm).join(", ")}.${up ? " The <b>most</b> so far." : ""}`] : ["Không kéo theo ai.", "It sets off nobody."], { ar: true, V: v, s: i, b, up, lines: [1, 2, 3] }); }); } else push(2, ["Đi từ từng quả", "Walk from every bomb"], ["Tối đa 100 quả nên thử hết được.", "At most 100 bombs, so try them all."], { lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b> quả.`, `At most <b>${numE(answer)}</b>.`], ["Đi từ mỗi quả qua mọi mũi tên: <b>O(n³)</b>, n ≤ 100.", "From each bomb over all arrows: <b>O(n³)</b>, n ≤ 100."], ["“Cái này kéo theo cái kia”? <b>Đồ thị có hướng</b>, rồi tìm nơi tới được.", "“This triggers that”? A <b>directed graph</b>, then reachability."], { V: sm ? V[bs] : [], s: bs, ar: true, lines: [4] });
    return { answer, steps, B: sm ? B : [], E: sm ? E : [], x0, x1, w0, w1, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { B, E, x0, x1, w0, w1, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(khoảng cách quá lớn để vẽ)", "(distances too large to draw)"]); else { const u = Math.min(32, (W - 16) / (x1 - x0), 270 / (w1 - w0)), X = (v) => W / 2 + (v - (x0 + x1) / 2) * u, yt = y + 10, Y = (v) => yt + (w1 - v) * u, V = st.V || [], ex = (i) => V.includes(i), R = 11; B.forEach(([a, b, q], i) => g.box("c" + i, X(a), Y(b), 2 * q * u, 2 * q * u, { t: "", r: q * u, c: ex(i) ? (st.s === i ? "red" : "g1") : "g" + [0, 2, 3, 4, 0, 2, 3][i], fill: "none", dash: !ex(i) && V.length > 0, on: ex(i), layer: 0 })); if (st.ar) E.forEach(([i, j], z) => { const a = X(B[i][0]), b = Y(B[i][1]), c = X(B[j][0]), d = Y(B[j][1]), L = Math.hypot(c - a, d - b); if (L < 2 * R + 6) return; const p = (c - a) / L, q = (d - b) / L, tw = E.some(([m, n]) => m === j && n === i) ? 4 : 0, on = ex(i); g.line("e" + z, a + p * R - q * tw, b + q * R + p * tw, c - p * (R + 2) - q * tw, d - q * (R + 2) + p * tw, { c: on ? "red" : "soft", w: on ? 2.8 : 1.6, arrow: true, layer: 1 }); }); B.forEach(([a, b], i) => g.box("b" + i, X(a), Y(b), R * 2, R * 2, { t: "ABCDEFG"[i], size: 13, bold: true, r: R, c: ex(i) ? "red" : "g0", fill: "solid", on: st.s === i, layer: 2 })); y = Y(w0) + 14; if (st.b != null) chips("m", [[`nhiều nhất: ${st.b}`, `most: ${st.b}`]], () => "g2" + (st.up ? "!" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`${out} quả`, `${outE} bomb${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
