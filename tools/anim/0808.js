const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 808, Soup Servings. Work in portions of 25 ml and average the four next states. For huge pots the table would explode, but soup A drains faster, so the answer is practically 1 and a small table is enough. Viewers play, pause, step or scrub, switch language, change speed and try random pots of up to 150 ml.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [100] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [50] },
    ex1: { name: ["Nồi khổng lồ", "A gigantic pot"], input: [1000000000] },
  },
  expected: (c) => +c.output.toFixed(6),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 9) ? r(0, 150) : r(4800, 100000)];
  },
  code: [
    ["n ≥ 4800: trả về 1     (sai số dưới 0,00001)", "n ≥ 4800: return 1     (off by less than 0.00001)"],
    ["m = n / 25, làm tròn lên", "m = n / 25, rounded up"],
    ["p[0][0] = 0,5,     p[0][b] = 1,     p[a][0] = 0", "p[0][0] = 0.5,     p[0][b] = 1,     p[a][0] = 0"],
    ["với a, b = 1 … m:", "for a, b = 1 … m:"],
    ["    p[a][b] = trung bình của p[a−4][b],     p[a−3][b−1],     p[a−2][b−2],     p[a−1][b−3]     (âm thì coi là 0)", "    p[a][b] = average of p[a−4][b],     p[a−3][b−1],     p[a−2][b−2],     p[a−1][b−3]     (negative counts as 0)"],
    ["trả về p[m][m]", "return p[m][m]"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const OP = [[4, 0], [3, 1], [2, 2], [1, 3]], tb = (m) => { const p = Array.from({ length: m + 1 }, () => Array(m + 1).fill(0)); for (let a = 0; a <= m; a++) for (let b = 0; b <= m; b++) p[a][b] = !a ? (b ? 1 : 0.5) : !b ? 0 : OP.reduce((s, [x, y]) => s + p[Math.max(0, a - x)][Math.max(0, b - y)], 0) / 4; return p; }, big = n >= 4800, m = Math.ceil(n / 25), P = big ? null : tb(m), answer = big ? 1 : +P[m][m].toFixed(6), sm = !big && m <= 6, f = (v) => String(+v.toFixed(3)), vi = (t) => t.replace(".", ","), as = String(answer), PT = [100, 300, 600, 1200, 2400], CV = [[0, "0.5"], ...PT.map((x) => { const k = x / 25; return [x, tb(k)[k][k]]; }), [4800, 1]].map(([x, v]) => [x, +(+v).toFixed(4)]);
    push(0, ["Nồi súp A cạn trước", "Soup A runs out first"], [`Hai nồi A và B, mỗi nồi <b>${num(n)} ml</b>. Mỗi lượt chọn ngẫu nhiên một trong bốn cách múc (A; B): <b>(100; 0), (75; 25), (50; 50), (25; 75)</b>. Tính xác suất A cạn trước, cộng <b>một nửa</b> xác suất cả hai cạn cùng lúc.`, `Two pots A and B of <b>${numE(n)} ml</b> each. Every turn picks one of four servings (A, B) at random: <b>(100, 0), (75, 25), (50, 50), (25, 75)</b>. Find the chance that A is empty first, plus <b>half</b> the chance that both empty together.`], { z: -1 });
    push(0, [`Kết quả: ${vi(as)}`, `The result: ${as}`], [big ? "Nồi to thế này thì gần như chắc chắn A cạn trước." : "A bị múc nhiều hơn B, nên kết quả thường lớn hơn 0,5.", big ? "With pots this large A is practically sure to be empty first." : "More is taken from A than from B, so the result is usually above 0.5."], { z: m });
    push(1, ["Lập bảng cho mọi lượng còn lại?", "A table for every amount left?"], ["n có thể tới <b>một tỉ</b>: bảng một tỉ × một tỉ là không tưởng. Còn chơi thử ngẫu nhiên nhiều lần thì <b>không đủ chính xác</b>.", "n can be <b>a billion</b>: a table of a billion by a billion is out of the question. And playing it at random many times is <b>not exact enough</b>."], { z: -1 });
    push(2, ["Đếm theo phần 25 ml", "Count in portions of 25 ml"], [`Mọi lượng múc đều là bội của 25. Bốn cách thành (4; 0), (3; 1), (2; 2), (1; 3) phần. ${num(n)} ml là <b>${num(m)}</b> phần, làm tròn lên.`, `Every serving is a multiple of 25. The four become (4, 0), (3, 1), (2, 2), (1, 3) portions. ${numE(n)} ml is <b>${numE(m)}</b> portion${es(m)}, rounded up.`], { z: -1, lines: [1] });
    push(2, ["Nồi to thì kết quả tiến về 1", "Large pots push the result to 1"], [`Mỗi lượt A mất trung bình 2,5 phần, B chỉ 1,5. Từ <b>4800 ml</b> trở đi, kết quả cách 1 chưa tới 0,00001, nên trả luôn 1.${big ? " Ở đây dừng ngay." : ""}`, `Per turn A loses 2.5 portions on average, B only 1.5. From <b>4800 ml</b> on the result is within 0.00001 of 1, so just return 1.${big ? " That ends it here." : ""}`], { z: -1, cv: 1, lines: [0] });
    if (sm) { push(2, ["Có nồi đã cạn thì biết ngay", "With an empty pot the answer is known"], ["Cả hai cạn: 0,5. Chỉ A cạn: 1. Chỉ B cạn: 0.", "Both empty: 0.5. Only A empty: 1. Only B empty: 0."], { z: 0, lines: [2] }); for (let a = 1; a <= m; a++) { const s = OP.map(([x, y]) => [Math.max(0, a - x), Math.max(0, m - y)]), q = s.map(([i, j]) => f(P[i][j])); push(2, [`Còn ${a} phần A`, `${a} portion${es(a)} of A left`], [`Ô cuối hàng: (${q.map(vi).join(" + ")}) / 4 = <b>${vi(f(P[a][m]))}</b>.`, `Last cell of the row: (${q.join(" + ")}) / 4 = <b>${f(P[a][m])}</b>.`], { z: a, a, s, lines: [3, 4] }); } } else if (!big) push(2, ["Điền bảng theo phần", "Fill the table in portions"], [`Bảng ${num(m + 1)} × ${num(m + 1)}.`, `A table of ${numE(m + 1)} × ${numE(m + 1)}.`], { z: -1, cv: 1, lines: [2, 3, 4] });
    end([`Xác suất: <b>${vi(as)}</b>.`, `The chance: <b>${as}</b>.`], ["Bảng nhiều nhất 193 × 193, coi như <b>hằng số</b>, dù n lớn tới đâu.", "The table is at most 193 × 193, in effect <b>constant</b>, however large n is."], ["Đề cho phép sai số: hãy xem <b>khi nào kết quả không còn đổi đáng kể</b>, rồi cắt bài toán ở đó.", "When an error is allowed, see <b>where the result stops changing noticeably</b> and cut the problem there."], { z: m });
    return { answer, steps, T: sm ? P.map((q) => q.map(f)) : [], CV, m, sm, as, n, answer };
  },

  draw(st, g, { T, CV, m, sm, as, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const chart = () => { const x0 = 40, x1 = W - 22, y0 = y + 22, H = 150, X = (v) => x0 + Math.sqrt(v / 4800) * (x1 - x0), Y = (v) => y0 + H - ((v - 0.5) / 0.5) * H; g.line("ax", x0, y0 + H, x1, y0 + H, { c: "soft", w: 1.4 }); g.line("one", x0, y0, x1, y0, { c: "g2", w: 1.4, dash: true }); g.text("t1", x0 - 8, y0, "1", { size: 13, a: "end", c: "g2", bold: true }); g.text("t5", x0 - 8, y0 + H, g.t(["0,5", "0.5"]), { size: 13, a: "end", c: "soft" }); CV.forEach(([a, b], i) => { if (i) g.line("s" + i, X(CV[i - 1][0]), Y(CV[i - 1][1]), X(a), Y(b), { c: "g0", w: 3, layer: 1 }); g.box("p" + i, X(a), Y(b), 9, 9, { r: 4.5, c: i === CV.length - 1 ? "g2" : "g0", fill: "solid", layer: 2 }); if (i !== 0) g.text("x" + i, X(a), y0 + H + 16, String(a), { size: 12, c: "soft" }); }); y = y0 + H + 30; note("cl", ["ngang: số ml mỗi nồi, dọc: kết quả", "across: ml in each pot, up: the result"], { size: 12.5, c: "soft" }); }; if (st.cv || !sm) chart(); else { note("tl", ["hàng: phần A còn lại, cột: phần B còn lại", "row: portions of A left, column: of B left"], { size: 12.5, c: "soft" }); const S = st.s || []; table("t", T.map((q, i) => q.map((v, j) => (i <= st.z || (st.z >= 0 && !j) ? g.t([v.replace(".", ","), v]) : ""))), (v, i, j) => (st.a === i && j === m ? "g1!" : S.some((p) => p[0] === i && p[1] === j) ? "g0!" : st.a === i ? "g1" : i === m && j === m && st.z === m ? "g2!" : i <= st.z || (st.z >= 0 && !j) ? (!i || !j ? "g3" : "") : ""), { top: T.map((_, i) => String(i)), side: T.map((_, i) => String(i)), sw: 26, max: 52, h: 30, size: m > 4 ? 11.5 : 13 }); }
    if (st.done) ans([as.replace(".", ","), as]);
    g.text("floor", 0, y, "");
  },
};
