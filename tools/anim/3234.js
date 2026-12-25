const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3234, Count the Number of Substrings With Dominant Ones. A dominant piece with z zeros needs at least z squared ones, so it can hold very few zeros. For each start, go through the possible zero counts and count each group of ends in one step. Viewers play, pause, step or scrub, switch language, change speed and try random short binary words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["011011101"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["00011"] },
    ex1: { name: ["Toàn số 0", "Only zeros"], input: ["0000"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => (r(0, 9) < 7 ? "1" : "0")).join("")];
  },
  code: [
    ["ghi lại vị trí của mọi chữ 0", "note the position of every 0"],
    ["với mỗi chỗ bắt đầu i:", "for each start i:"],
    ["    z = 0:   mọi chỗ kết thúc trước chữ 0 kế tiếp đều được", "    z = 0:   every end before the next 0 works"],
    ["    với z = 1, 2, …   khi z² + z ≤ độ dài còn lại:", "    for z = 1, 2, …   while z² + z ≤ the length left:"],
    ["        các chỗ kết thúc có đúng z chữ 0 là một đoạn liền", "        the ends with exactly z zeros form one stretch"],
    ["        chỉ tính những chỗ   ≥ i + z² + z − 1          (đủ z² chữ 1)", "        count only those   ≥ i + z² + z − 1          (enough ones)"],
    ["trả về tổng các số đã đếm", "return the sum of all counts"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, Z = [], sm = n <= 10, T = []; for (let i = 0; i < n; i++) if (s[i] === "0") Z.push(i); let answer = 0, q = 0; for (let i = 0; i < n; i++) { while (q < Z.length && Z[q] < i) q++; const c0 = Math.max(0, (q < Z.length ? Z[q] - 1 : n - 1) - i + 1), by = [[0, c0]]; let c = c0; for (let z = 1; q + z - 1 < Z.length; z++) { const nd = i + z * z + z - 1; if (nd >= n) break; const lo = Math.max(Z[q + z - 1], nd), hi = q + z < Z.length ? Z[q + z] - 1 : n - 1, k = Math.max(0, hi - lo + 1); c += k; if (sm) by.push([z, k]); } answer += c; if (sm) T.push({ i, c, by, a: answer }); }
    push(0, ["Trội: số chữ 1 ≥ (số chữ 0)²", "Dominant: ones ≥ (zeros)²"], ["Đếm các <b>chuỗi con liên tiếp</b> trội. Ví dụ có 2 chữ 0 thì cần ít nhất 4 chữ 1.", "Count the <b>contiguous pieces</b> that are dominant. With 2 zeros, for instance, 4 ones are needed."], {});
    push(0, [`Có ${num(answer)} chuỗi con trội`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [answer ? "Cộng số chuỗi con trội theo từng chỗ bắt đầu." : "Không có chữ 1 nào.", answer ? "Add them up start by start." : "There are no ones at all."], {});
    push(1, ["Xét mọi cặp đầu cuối?", "Look at every start and end?"], ["n tới <b>40.000</b> nên có hơn một tỉ cặp.", "n goes up to <b>40,000</b>, over a billion pairs."], {});
    push(2, ["Chuỗi trội chứa rất ít chữ 0", "Dominant pieces hold few zeros"], ["Có z chữ 0 thì dài ít nhất <b>z² + z</b>. Vậy z chỉ tới khoảng <b>√n</b>, thử hết được.", "With z zeros the length is at least <b>z² + z</b>. So z stays near <b>√n</b>; try them all."], { lines: [0, 3] });
    T.forEach((t) => push(2, [`Bắt đầu ở ${t.i}: thêm ${num(t.c)}`, `Start at ${t.i}: ${numE(t.c)} more`], [t.by.map(([z, k]) => `${z} chữ 0: <b>${k}</b>`).join("; ") + ".", t.by.map(([z, k]) => `${z} zero${es(z)}: <b>${k}</b>`).join("; ") + "."], { i: t.i, a: t.a, lines: t.by.length > 1 ? [1, 2, 3, 4, 5] : [1, 2] })); if (!sm) push(2, ["Mỗi chỗ bắt đầu thử vài chục giá trị z", "A few dozen values of z per start"], ["Mỗi giá trị chỉ cần một phép trừ.", "Each takes one subtraction."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> chuỗi con trội.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> dominant piece${es(answer)}.`], ["Mỗi chỗ bắt đầu thử tối đa √n số chữ 0: <b>O(n√n)</b>.", "At most √n zero counts per start: <b>O(n√n)</b>."], ["Điều kiện có <b>bình phương</b>? Đại lượng bị bình phương chỉ nhỏ cỡ √n, hãy duyệt theo nó.", "The rule has <b>a square</b>? The squared quantity is at most about √n, so loop over it."], { lines: [6] });
    return { answer, steps, s, n, sm };
  },

  draw(st, g, { s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g3", "g4", "g1"], X = cells("s", [...s], (c, i) => (st.i == null ? (c === "1" ? "g0" : "") : i < st.i ? "-" : i === st.i ? "g1!" : c === "1" ? "g0" : ""), { max: 42, h: 36 }); if (st.i != null) { const rw = (key, w, f) => { note(key + "n", w, { size: 13 }); for (let e = st.i; e < n; e++) f(e); y += 32; }, zc = (e) => s.slice(st.i, e + 1).split("0").length - 1; rw("z", ["số chữ 0, nếu kết thúc ở đó:", "zeros, if it ends there:"], (e) => g.box("zz" + e, X.X(e), y + 13, X.c, 25, { t: zc(e), size: 15, bold: true, r: 5, ...look(co[zc(e) % 4]) })); rw("o", ["số chữ 1 / cần:", "ones / needed:"], (e) => { const z = zc(e), o = e - st.i + 1 - z; g.box("oo" + e, X.X(e), y + 13, X.c, 25, { t: `${o}/${z * z}`, size: X.c < 30 ? 12 : 14, bold: true, r: 5, ...look(o >= z * z && o + z > 0 ? "g2!" : "red") }); }); chips("t", [[`tổng: ${st.a}`, `total: ${st.a}`]], () => "g4"); } }
    if (st.done) ans([`${answer} chuỗi con`, `${answer} piece${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
