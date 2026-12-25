const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1922, Count Good Numbers. Positions are independent, so the counts simply multiply, 5 choices at even positions and 4 at odd ones. The two huge powers are built by repeated squaring. Viewers play, pause, step or scrub, switch language, change speed and try random values of n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4] },
    ex1: { name: ["Kết quả rất lớn", "A very large result"], input: [50] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 3) ? r(1, 13) : r(14, 1000000)];
  },
  code: [
    ["chẵn = ⌈n / 2⌉ vị trí,     lẻ = ⌊n / 2⌋ vị trí", "even = ⌈n / 2⌉ positions,     odd = ⌊n / 2⌋ positions"],
    ["kết quả = 5^chẵn × 4^lẻ          (mod 10⁹ + 7)", "result = 5^even × 4^odd          (mod 10⁹ + 7)"],
    ["luỹ thừa(a, e):", "power(a, e):"],
    ["    e lẻ:     tích × a", "    e odd:     product × a"],
    ["    a = a × a,     e = ⌊e / 2⌋,     lặp tới khi e = 0", "    a = a × a,     e = ⌊e / 2⌋,     until e = 0"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const MD = 1000000007n, sup = (v) => String(v).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""), pw = (a, e) => { let b = BigInt(a), x = BigInt(e), z = 1n, q = 1; const R = []; while (x > 0n) { const u = (x & 1n) === 1n; if (u) z = (z * b) % MD; R.push([q, num(Number(b)), numE(Number(b)), u, num(Number(z)), numE(Number(z))]); b = (b * b) % MD; x >>= 1n; q *= 2; } return { z, R }; }, ev = Math.ceil(n / 2), od = Math.floor(n / 2), A = pw(5, ev), B = pw(4, od), answer = Number((A.z * B.z) % MD), a5 = Number(A.z), b4 = Number(B.z), big = Math.pow(5, ev) * Math.pow(4, od) > 1e9;
    const lst = (R) => R.filter((r) => r[3]).map((r) => r[0]).join(" + ");
    push(0, ["Đếm các xâu chữ số “tốt”", "Count the “good” digit strings"], [`Dài <b>${num(n)}</b> chữ số. Vị trí 0, 2, 4, … phải là <b>chữ số chẵn</b>, vị trí 1, 3, 5, … phải là <b>số nguyên tố</b>.`, `They have <b>${numE(n)}</b> digit${es(n)}. Positions 0, 2, 4, … need <b>an even digit</b>, positions 1, 3, 5, … need <b>a prime digit</b>.`], { v: 0 });
    push(0, [`Có ${num(answer)} xâu`, `${numE(answer)} string${es(answer)}`], big ? ["Đã lấy dư cho 10⁹ + 7.", "Taken modulo 10⁹ + 7."] : ["Số 0 ở đầu vẫn được tính.", "Leading zeros are allowed."], { v: 1 });
    push(1, ["Nhân từng vị trí một?", "Multiply position by position?"], ["Đúng, nhưng n có thể tới <b>10¹⁵</b>: phải nhân một triệu tỉ lần.", "Correct, but n can be <b>10¹⁵</b>: a million billion multiplications."], { v: 1 });
    push(2, ["Các vị trí không ảnh hưởng nhau", "Positions don’t affect each other"], ["Chẵn: 0, 2, 4, 6, 8, có <b>5</b> cách. Nguyên tố: 2, 3, 5, 7, có <b>4</b> cách. Nhân tất cả lại.", "Even: 0, 2, 4, 6, 8, so <b>5</b> ways. Prime: 2, 3, 5, 7, so <b>4</b> ways. Multiply them all."], { v: 1, ds: true, lines: [0] });
    push(2, [`5${sup(ev)} × 4${sup(od)}`, `5${sup(ev)} × 4${sup(od)}`], [`Có <b>${num(ev)}</b> vị trí chẵn và <b>${num(od)}</b> vị trí lẻ.`, `There ${ev === 1 ? "is" : "are"} <b>${numE(ev)}</b> even position${es(ev)} and <b>${numE(od)}</b> odd one${es(od)}.`], { v: 2, lines: [0, 1] });
    push(2, [`Tính 5${sup(ev)} bằng cách bình phương`, `Get 5${sup(ev)} by squaring`], [`Mỗi hàng là bình phương của hàng trên. ${num(ev)}${A.R.filter((r) => r[3]).length > 1 && ev < 5000 ? ` = ${lst(A.R)}` : ""}, nên <b>nhân các hàng có dấu ✓</b>.`, `Each row is the square of the one above. ${numE(ev)}${A.R.filter((r) => r[3]).length > 1 && ev < 5000 ? ` = ${lst(A.R)}` : ""}, so <b>multiply the rows marked ✓</b>.`], { T: 0, lines: [2, 3, 4] });
    if (od) push(2, [`Tương tự với 4${sup(od)}`, `The same for 4${sup(od)}`], [`${num(od)}${B.R.filter((r) => r[3]).length > 1 && od < 5000 ? ` = ${lst(B.R)}` : ""}. Kết quả là <b>${num(b4)}</b>.`, `${numE(od)}${B.R.filter((r) => r[3]).length > 1 && od < 5000 ? ` = ${lst(B.R)}` : ""}. The result is <b>${numE(b4)}</b>.`], { T: 1, lines: [2, 3, 4] });
    push(2, ["Nhân hai kết quả", "Multiply the two"], [`${num(a5)} × ${num(b4)}${Number(A.z) * Number(B.z) >= 1000000007 ? ", lấy dư cho 10⁹ + 7," : ""} = <b>${num(answer)}</b>.`, `${numE(a5)} × ${numE(b4)}${Number(A.z) * Number(B.z) >= 1000000007 ? ", modulo 10⁹ + 7," : ""} = <b>${numE(answer)}</b>.`], { v: 2, lines: [1] });
    end([`Có <b>${num(answer)}</b> xâu tốt.`, `<b>${numE(answer)}</b> good string${es(answer)}.`], ["Số mũ giảm một nửa mỗi lần: <b>O(log n)</b>.", "The exponent halves every time: <b>O(log n)</b>."], ["Nhân đi nhân lại một số? <b>Bình phương dần</b> thay cho nhân từng cái.", "Multiplying one number again and again? <b>Keep squaring</b> instead."], { v: 2, lines: [1] });
    return { answer, steps, n, ev, od, TA: A.R, TB: B.R, su: [sup(ev), sup(od)], fa: [num(a5), numE(a5)], fb: [num(b4), numE(b4)], out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, ev, od, TA, TB, su, fa, fb, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.T != null) { const R = st.T ? TB : TA, k = st.T ? 4 : 5, S = (v) => String(v).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join(""), sh = R.slice(0, 6), c0 = st.T ? "g1" : "g0"; sh.forEach((r, i) => { const yy = y + 22 + i * 36; g.box("e" + i, W / 2 - 96, yy, 66, 29, { t: k + S(r[0]), size: 16, bold: true, r: 6, c: r[3] ? c0 : "soft", fill: r[3] ? "tint" : "pane" }); g.text("q" + i, W / 2 - 52, yy, "=", { size: 15 }); g.box("v" + i, W / 2 + 24, yy, 126, 29, { t: [r[1], r[2]], size: 15, bold: r[3], r: 6, c: r[3] ? c0 : "soft", fill: r[3] ? "tint" : "pane" }); g.text("k" + i, W / 2 + 104, yy, r[3] ? "✓" : "✗", { size: 16, bold: true, c: r[3] ? "g2" : "soft" }); if (i) g.line("s" + i, W / 2 - 96, yy - 21, W / 2 - 96, yy - 15, { c: "soft", w: 1.6 }); }); y += 22 + sh.length * 36; if (R.length > 6) note("mo", [`… và thêm ${R.length - 6} hàng`, `… and ${R.length - 6} more row${R.length === 7 ? "" : "s"}`], { size: 13 }); chips("r", [[`${k}${su[st.T]} = ${st.T ? fb[0] : fa[0]}`, `${k}${su[st.T]} = ${st.T ? fb[1] : fa[1]}`]], () => "g2!", { size: 15, h: 30 }); } else { const sm = n <= 13, c = sm ? n : 9, u = Math.min(46, (W - 10) / c), X = (i) => W / 2 + (i - (c - 1) / 2) * u, yc = y + 46; for (let i = 0; i < c; i++) { const dot = !sm && i === 8, ek = i % 2 === 0, col = dot ? "line" : ek ? "g0" : "g1"; g.text("i" + i, X(i), yc - 28, dot ? "…" : String(i), { size: 13, c: "soft" }); g.box("b" + i, X(i), yc, u - 4, 34, { t: dot ? "…" : st.v ? (ek ? "5" : "4") : "", size: Math.min(18, u - 5), bold: true, r: 6, c: col, fill: "tint" }); } y = yc + 28; if (st.ds) { chips("e", [0, 2, 4, 6, 8], () => "g0", { size: 16, h: 29 }); chips("p", [2, 3, 5, 7], () => "g1", { size: 16, h: 29 }); } if (st.v === 2) chips("f", [`5${su[0]}`, `4${su[1]}`], (v, i) => (i ? "g1!" : "g0!"), { size: 17, h: 32 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
