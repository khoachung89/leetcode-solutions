const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3453, Separate Squares I. Raise a horizontal line from the bottom. The area below grows at a speed equal to the total width it crosses, and that speed changes only at the bottom or top of a square. Viewers play, pause, step or scrub, switch language, change speed and try random squares.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 0, 4], [3, 2, 3], [7, 1, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 2], [1, 1, 1]]] },
    ex1: { name: ["Có khoảng trống ở giữa", "A gap in the middle"], input: [[[0, 0, 2], [3, 5, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 4), () => [r(0, 6), r(0, 5), r(1, 4)])];
  },
  code: [
    ["mỗi hình cho hai mốc:   đáy (+cạnh)   và   đỉnh (−cạnh)", "each square gives two marks:   bottom (+side)   and   top (−side)"],
    ["sắp xếp các mốc theo độ cao,   diện tích = 0,   bề rộng = 0", "sort the marks by height,   area = 0,   width = 0"],
    ["với mỗi mốc ở độ cao y:", "for each mark at height y:"],
    ["    thêm = bề rộng · (y − độ cao trước)", "    gained = width · (y − previous height)"],
    ["    nếu diện tích + thêm ≥ một nửa tổng:", "    if area + gained ≥ half the total:"],
    ["        trả về độ cao trước + (nửa − diện tích) / bề rộng", "        return previous height + (half − area) / width"],
    ["    diện tích += thêm,   cập nhật bề rộng", "    area += gained,   update width"],
  ],

  record([Q]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ev = []; let tot = 0; Q.forEach(([x, z, l]) => { ev.push([z, l], [z + l, -l]); tot += l * l; }); ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); let area = 0, wd = 0, pv = ev[0][0], answer = null; const T = [], f2 = (v) => String(Math.round(v * 100) / 100), V = (v) => f2(v).replace(".", ","), H = tot / 2; for (const [z, d] of ev) { const gn = wd * (z - pv); if (wd > 0 && 2 * (area + gn) >= tot) { answer = pv + (tot - 2 * area) / (2 * wd); T.push({ hit: true, pv, z, wd, area, gn }); break; } if (z > pv && T.length < 12) T.push({ pv, z, wd, area, gn }); area += gn; wd += d; pv = z; } if (answer == null) answer = pv; const sm = Q.length <= 6 && Math.max(...Q.map((q) => Math.max(q[0], q[1]) + q[2])) <= 12, y0 = ev[0][0];
    push(0, ["Một đường ngang chia đôi diện tích", "One horizontal line halves the area"], [`Tổng diện tích là ${V(tot)}, mỗi phía phải có <b>${V(H)}</b>. Chỗ chồng nhau tính riêng cho từng hình.`, `The total area is ${f2(tot)}, so each side needs <b>${f2(H)}</b>. Overlaps count for each square.`], {});
    push(0, [`Đường ở độ cao ${V(answer)}`, `The line sits at ${f2(answer)}`], ["Nếu có nhiều đường, lấy đường <b>thấp nhất</b>.", "If several work, take <b>the lowest</b>."], { h: answer, ok: true });
    push(1, ["Lấy giữa đáy thấp nhất và đỉnh cao nhất?", "Halfway between the lowest and highest edge?"], ["Sai: các hình <b>phân bố không đều</b> theo chiều cao.", "Wrong: the squares are <b>not spread evenly</b> in height."], {});
    push(1, ["Thử từng độ cao?", "Try every height?"], ["Đáp án là <b>số thực</b>, có thể nằm giữa hai số nguyên.", "The answer is <b>a real number</b>, possibly between two integers."], {});
    push(2, ["Nâng đường từ dưới lên", "Raise the line from the bottom"], ["Tăng một đơn vị độ cao thì diện tích tăng đúng bằng <b>tổng bề rộng đang bị cắt</b>.", "One unit up adds exactly <b>the total width being crossed</b>."], { h: y0, a: 0, w: 0, lines: [0, 1] });
    if (sm) T.forEach((t) => { if (!t.hit) push(2, [`Từ ${V(t.pv)} lên ${V(t.z)}: thêm ${V(t.gn)}`, `From ${f2(t.pv)} to ${f2(t.z)}: add ${f2(t.gn)}`], t.wd ? [`Bề rộng bị cắt là ${V(t.wd)}. Bên dưới có <b>${V(t.area + t.gn)}</b>, chưa đủ ${V(H)}.`, `The crossed width is ${f2(t.wd)}. Below there is <b>${f2(t.area + t.gn)}</b>, short of ${f2(H)}.`] : ["Đoạn này <b>không cắt hình nào</b>.", "This stretch <b>crosses nothing</b>."], { h: t.z, fr: t.pv, a: t.area + t.gn, w: t.wd, lines: [2, 3, 6] }); else { push(2, [`Tới ${V(t.z)} thì đủ hoặc quá`, `By ${f2(t.z)} it is enough`], [`Bề rộng ${V(t.wd)}, bên dưới sẽ là <b>${V(t.area + t.gn)}</b> ≥ ${V(H)}. Đường nằm trong đoạn này.`, `Width ${f2(t.wd)}; below would be <b>${f2(t.area + t.gn)}</b> ≥ ${f2(H)}. The line is in this stretch.`], { h: t.z, fr: t.pv, a: t.area + t.gn, w: t.wd, over: true, lines: [2, 3, 4] }); push(2, [`Dừng đúng ở ${V(answer)}`, `Stop exactly at ${f2(answer)}`], [`Còn thiếu ${V(H - t.area)}: ${V(t.pv)} + ${V(H - t.area)} / ${V(t.wd)} = <b>${V(answer)}</b>.`, `Still missing ${f2(H - t.area)}: ${f2(t.pv)} + ${f2(H - t.area)} / ${f2(t.wd)} = <b>${f2(answer)}</b>.`], { h: answer, fr: t.pv, a: H, w: t.wd, ok: true, lines: [5] }); } }); else push(2, ["Quét qua các mốc", "Sweep over the marks"], [`Dừng ở độ cao <b>${V(answer)}</b>.`, `Stop at height <b>${f2(answer)}</b>.`], { lines: [2, 3, 4, 5, 6] });
    end([`Độ cao: <b>${V(answer)}</b>.`, `Height: <b>${f2(answer)}</b>.`], ["Sắp xếp các mốc rồi quét một lượt: <b>O(n log n)</b>.", "Sort the marks and sweep once: <b>O(n log n)</b>."], ["Đại lượng tăng <b>đều giữa các mốc</b>? Nhảy theo mốc rồi giải trong đoạn cuối.", "Something grows <b>steadily between marks</b>? Jump by marks and solve inside the last stretch."], { h: answer, ok: true, lines: [5] });
    return { answer, steps, Q, sm, H, tot, s: [V(answer), f2(answer)] };
  },

  draw(st, g, { Q, sm, H, tot, s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(tọa độ quá lớn để vẽ)", "(coordinates too large to draw)"]); else { const mX = Math.max(...Q.map((q) => q[0] + q[2])), mY = Math.max(...Q.map((q) => q[1] + q[2])), u = Math.min(30, (W - 80) / mX, 230 / mY), x0 = W / 2 - mX * u / 2 - 4, top = y + 10, X = (v) => x0 + v * u, Y = (v) => top + (mY - v) * u, co = ["g0", "g1", "g3", "g4"], h = st.h, f2 = (v) => String(Math.round(v * 100) / 100), ls = [...new Set(Q.flatMap((q) => [q[1], q[1] + q[2]]))]; g.line("ax", x0 - 5, Y(0), X(mX) + 5, Y(0), { c: "line", w: 1.5 }); ls.forEach((v) => { g.text("l" + v, x0 - 12, Y(v), v, { size: 13, a: "end", bold: v === h }); g.line("m" + v, x0 - 6, Y(v), x0, Y(v), { c: "soft", w: 1.5 }); });
    Q.forEach(([a, b, l], i) => { const q = h == null ? 0 : Math.max(0, Math.min(l, h - b)); if (q > 0) g.box("f" + i, X(a + l / 2), Y(b + q / 2), l * u, q * u, { t: "", r: 1, ...look(co[i % 4]) }); g.box("s" + i, X(a + l / 2), Y(b + l / 2), l * u, l * u, { t: "", r: 1, c: co[i % 4], fill: "none", layer: 2 }); });
    if (h != null) { g.line("h", x0 - 5, Y(h), X(mX) + 8, Y(h), { c: st.ok ? "g2" : "red", w: 4, layer: 2 }); g.text("hv", X(mX) + 12, Y(h), [f2(h).replace(".", ","), f2(h)], { size: 15, bold: true, a: "start", c: st.ok ? "g2" : "red" }); }
    y = Y(0) + 14; note("n", ["bên trái: các mốc; phần tô: nằm dưới đường", "left: the marks; shaded: below the line"], { size: 13 }); if (st.a != null && !st.done) chips("z", [[`dưới đường: ${f2(st.a).replace(".", ",")}`, `below: ${f2(st.a)}`], [`cần ${f2(H).replace(".", ",")}`, `need ${f2(H)}`], [`bề rộng ${st.w}`, `width ${st.w}`]], (_, i) => (i ? (i === 2 ? "g4" : "") : st.ok ? "g2!" : st.over ? "red" : "g0"), { size: 14 }); }
    if (st.done) ans(s);
    g.text("floor", 0, y, "");
  },
};
