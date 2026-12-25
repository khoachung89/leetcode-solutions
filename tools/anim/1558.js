const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1558, Minimum Numbers of Function Calls to Make Target Array. Write the numbers in binary. Doubling shifts every number one bit to the left at once, adding 1 sets a last bit in one number. So count the ones, plus the length of the longest number minus one. Viewers play, pause, step or scrub, switch language, change speed and try random target arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 11, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5]] },
    ex1: { name: ["Đích toàn số 0", "All zeros already"], input: [[0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(0, r(1, 40)))];
  },
  code: [
    ["cộng = 0,     dài nhất = 0", "adds = 0,     longest = 0"],
    ["với mỗi số x:", "for each number x:"],
    ["    cộng + số bit 1 của x", "    adds + ones in x's binary form"],
    ["    dài nhất = max(dài nhất, số bit của x)", "    longest = max(longest, bits of x)"],
    ["trả về cộng + (dài nhất − 1)          (toàn số 0 thì 0)", "return adds + (longest − 1)          (0 if all are zero)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bl = (x) => (x ? x.toString(2).length : 0), pc = (x) => [...x.toString(2)].filter((c) => c === "1").length, ad = A.reduce((a, x) => a + pc(x), 0), L = Math.max(...A.map(bl)), db = Math.max(0, L - 1), answer = ad + db, al = A.reduce((a, x) => a + pc(x) + Math.max(0, bl(x) - 1), 0), sm = n <= 6 && L <= 7, B = sm ? A.map((x) => x.toString(2).padStart(Math.max(1, L), "0").split("").map(Number)) : [], pre = (k) => A.map((x) => (k ? Math.floor(x / 2 ** (L - k)) : 0));
    push(0, ["Từ toàn số 0 tới mảng đích", "From all zeros to the target"], ["Mỗi thao tác: <b>cộng 1</b> vào một số, hoặc <b>nhân đôi cả mảng</b>. Cần ít nhất mấy thao tác?", "One call either <b>adds 1</b> to one number, or <b>doubles the whole array</b>. How few calls?"], {});
    push(0, [`Ít nhất ${num(answer)}`, `At least ${numE(answer)}`], [`${num(ad)} lần cộng 1 và ${num(db)} lần nhân đôi.`, `${numE(ad)} addition${es(ad)} and ${numE(db)} doubling${es(db)}.`], {});
    push(1, ["Dựng riêng từng số?", "Build each number on its own?"], al > answer ? [`Tính riêng thì tốn ${num(al)}. Nhưng nhân đôi tác động lên <b>mọi số cùng lúc</b>, nên dùng chung được.`, `Counted separately, that is ${numE(al)}. But doubling acts on <b>every number at once</b>, so it is shared.`] : ["Nhân đôi tác động lên <b>mọi số cùng lúc</b>, nên phải tính chung, không tính riêng.", "Doubling acts on <b>every number at once</b>, so count it once, not per number."], {});
    push(2, ["Nhìn bằng nhị phân", "Look at it in binary"], ["Nhân đôi là <b>dịch mọi số sang trái một bit</b>. Cộng 1 là <b>bật bit cuối</b> của một số. Cứ viết các bit từ trái sang phải.", "Doubling <b>shifts every number left by one bit</b>. Adding 1 <b>turns on the last bit</b> of one number. So write the bits from left to right."], { k: 0, v: sm ? pre(0) : [], ops: 0, lines: [0] });
    if (sm && L) { let ops = 0; for (let k = 1; k <= L; k++) { if (k > 1) { ops++; push(2, [`Nhân đôi: thao tác ${ops}`, `Double: call ${ops}`], ["Cả mảng dịch sang trái, thêm một cột 0.", "The whole array shifts left, with a new column of 0."], { k: k - 1, z: true, v: pre(k - 1).map((x) => 2 * x), ops, lines: [3] }); } const c = B.filter((q) => q[k - 1]).length; ops += c; push(2, c ? [`Cộng 1 cho ${c} số: ${ops} thao tác`, `Add 1 to ${c}: ${ops} call${es(ops)}`] : ["Cột này không có bit 1", "No ones in this column"], c ? [`Những số có bit 1 ở cột này: ${A.filter((_, i) => B[i][k - 1]).join(", ")}.`, `Those with a 1 in this column: ${A.filter((_, i) => B[i][k - 1]).join(", ")}.`] : ["Không phải cộng gì.", "Nothing to add."], { k, now: k - 1, v: pre(k), ops, lines: [1, 2] }); } } else if (!L) push(2, ["Không phải làm gì", "Nothing to do"], ["Mọi số đã là 0.", "Every number is already 0."], { k: 0, v: sm ? pre(0) : [], ops: 0, lines: [1, 2, 3] }); else push(2, ["Đếm bit 1 và độ dài", "Count ones and lengths"], ["Mỗi số chỉ có chừng 30 bit.", "Each number has only about 30 bits."], { lines: [1, 2, 3] });
    end([`${num(ad)} + ${num(db)} = <b>${num(answer)}</b> thao tác.`, `${numE(ad)} + ${numE(db)} = <b>${numE(answer)}</b> call${es(answer)}.`], ["Mỗi số khoảng 30 bit: <b>O(n log M)</b>.", "About 30 bits per number: <b>O(n log M)</b>."], ["Có phép <b>nhân đôi</b> và <b>cộng 1</b>? Hãy viết mọi thứ ra nhị phân.", "See <b>doubling</b> and <b>adding 1</b>? Write everything in binary."], { k: L, v: sm ? A : [], lines: [4] });
    return { answer, steps, A: sm ? A : [], B, L, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, L, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const T = Math.max(1, L); if (st.k == null) { cells("a", A.map(String), () => "g0", { idx: false, max: 54, h: 40, size: 20 }); } else { const sw = 52, u = Math.min(42, (W - sw - 70) / T), h = 36, x0 = (W - sw - 62 - T * u) / 2 + sw, X = (j) => x0 + (j + 0.5) * u, y0 = y + 20, Yv = (i) => y0 + (i + 0.5) * h; g.text("hd", x0 - 28, y + 6, ["đích", "goal"], { size: 13 }); g.text("hv", x0 + T * u + 32, y + 6, ["đang có", "now"], { size: 13 }); A.forEach((x, i) => { g.text("t" + i, x0 - 28, Yv(i), String(x), { size: 17, bold: true }); for (let j = 0; j < T; j++) { const sh = j < st.k, z = st.z && j === st.k, one = B[i][j]; g.box(`b${i}_${j}`, X(j), Yv(i), u - 5, h - 6, { t: sh ? String(one) : z ? "0" : "", size: 16, bold: sh && one === 1, r: 6, c: sh && one ? (st.now === j ? "g1" : "g0") : z ? "g3" : "line", fill: (sh && one) || z ? "tint" : "pane", dash: !sh && !z, on: (sh && one === 1 && st.now === j) || !!z }); } g.box("v" + i, x0 + T * u + 32, Yv(i), 44, h - 6, { t: String(st.v[i]), size: 16, bold: true, r: 6, c: st.v[i] === x && st.k === L ? "g2" : "g3", fill: "tint" }); }); y = y0 + n * h + 6; if (st.ops != null) chips("op", [[`${st.ops} thao tác`, `calls: ${st.ops}`]], () => "g1", { size: 15, h: 27 }); } }
    if (st.done) ans([`${out} thao tác`, `calls: ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
