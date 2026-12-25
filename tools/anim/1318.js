const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1318, Minimum Flips to Make a OR b Equal to c. OR works on each bit by itself, so each column is its own tiny problem. A target 1 needs a single 1 above it; a target 0 needs both to be 0. Viewers play, pause, step or scrub, switch language, change speed and try random small whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 14, 21] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 6, 5] },
    ex1: { name: ["Không cần lật", "No flips needed"], input: [1, 2, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 63), r(1, 63), r(1, 63)];
  },
  code: [
    ["lật = 0,     xét từng cột bit x, y, z của a, b, c", "flips = 0,     for each bit column x, y, z of a, b, c"],
    ["    z = 1:     x và y đều 0 thì lật + 1          (cần ít nhất một số 1)", "    z = 1:     flips + 1 if x and y are both 0          (one 1 is enough)"],
    ["    z = 0:     lật + x + y          (mọi số 1 phải tắt)", "    z = 0:     flips + x + y          (every 1 must go)"],
    ["trả về lật", "return flips"],
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = Math.max(a, b, c).toString(2).length, B = [a, b, c].map((v) => v.toString(2).padStart(L, "0").split("").map(Number)), T = []; let answer = 0; const na = [...B[0]], nb = [...B[1]]; for (let i = L - 1; i >= 0; i--) { const x = B[0][i], y = B[1][i], z = B[2][i], k = z ? (x || y ? 0 : 1) : x + y; if (z && !x && !y) na[i] = 1; if (!z) { na[i] = 0; nb[i] = 0; } answer += k; T.push({ i, x, y, z, k, s: answer }); } if (na.some((v, i) => (v | nb[i]) !== B[2][i])) throw new Error("plan"); const sm = L <= 10, or = (a | b) >>> 0, df = [...((or ^ c) >>> 0).toString(2)].filter((q) => q === "1").length;
    push(0, ["Lật ít bit nhất để a OR b = c", "Fewest bit flips so that a OR b = c"], [`a = ${num(a)}, b = ${num(b)}, c = ${num(c)}. Mỗi thao tác lật <b>một bit</b> của a hoặc b. OR cho 1 khi <b>ít nhất một</b> trong hai bit là 1.`, `a = ${numE(a)}, b = ${numE(b)}, c = ${numE(c)}. Each step flips <b>one bit</b> of a or b. OR gives 1 when <b>at least one</b> of the two is 1.`], { k: 0 });
    push(0, [`${num(answer)} lần lật`, `${numE(answer)} flip${es(answer)}`], ["Các bit được lật có viền đậm.", "The flipped bits have a thick outline."], { k: L, fx: 1 });
    push(1, ["Đếm số cột mà a OR b khác c?", "Count the columns where a OR b differs from c?"], df !== answer ? [`Ra ${num(df)}, <b>thiếu</b>. Cột cần 0 mà cả hai đều là 1 thì phải lật <b>hai lần</b>.`, `That gives ${numE(df)}, <b>too few</b>. A column that needs 0 but has two 1s takes <b>two flips</b>.`] : ["Chưa đủ: cột cần 0 mà cả hai đều là 1 thì phải lật <b>hai lần</b>.", "Not enough: a column that needs 0 but has two 1s takes <b>two flips</b>."], { k: 0, df: 1 });
    push(2, ["Mỗi cột là một bài toán riêng", "Each column is its own problem"], ["OR tính từng cột, cột này <b>không ảnh hưởng</b> cột kia. Tính riêng từng cột rồi cộng lại.", "OR works column by column, and columns <b>do not affect</b> each other. Solve each and add up."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, j) => push(2, [`Cần ${t.z}, đang có ${t.x} và ${t.y}: ${t.k} lần`, `Need ${t.z}, have ${t.x} and ${t.y}: ${t.k} flip${es(t.k)}`], t.z ? (t.k ? ["Cả hai đều 0. Lật một bit là đủ.", "Both are 0. Flipping one is enough."] : ["Đã có số 1, không phải làm gì.", "There is a 1 already, nothing to do."]) : t.k === 2 ? ["Cả hai số 1 đều phải tắt.", "Both 1s must go."] : t.k ? ["Tắt số 1 đó.", "Turn off that 1."] : ["Cả hai đã là 0.", "Both are 0 already."], { k: j + 1, i: t.i, s: t.s, lines: [t.z ? 1 : 2] })); else push(2, ["Lần lượt từng cột", "Column by column"], ["Tối đa 30 cột.", "At most 30 columns."], { k: 0, lines: [1, 2] });
    end([`<b>${num(answer)}</b> lần lật.`, `<b>${numE(answer)}</b> flip${es(answer)}.`], ["Tối đa 30 cột bit: <b>O(log c)</b>.", "At most 30 bit columns: <b>O(log c)</b>."], ["Phép AND, OR, XOR tính <b>từng bit riêng</b>: tách bài toán ra từng cột.", "AND, OR and XOR work <b>bit by bit</b>: split the problem into columns."], { k: L, fx: 1, s: answer, lines: [3] });
    return { answer, steps, B: sm ? B : [], NA: sm ? na : [], NB: sm ? nb : [], K: sm ? T.map((t) => t.k).reverse() : [], L, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { B, NA, NB, K, L, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const sw = 44, u = Math.min(46, (W - sw - 8) / L), x0 = Math.max(sw, W / 2 - (L * u) / 2 + 16), h = 40, X = (i) => x0 + (i + 0.5) * u; if (st.i != null) g.box("col", X(st.i), y + 1.5 * h + 8, u + 1, 3 * h + 18, { t: "", r: 8, c: "g1", fill: "none", dash: true, layer: 0 }); ["a", "b", "c"].forEach((nm, r) => { const yy = y + 20 + r * h + (r === 2 ? 8 : 0); g.text("l" + r, x0 - 12, yy, nm, { size: 16, bold: true, c: "soft", a: "end" }); B[r].forEach((v, i) => { const dn = i >= L - st.k, nv = r < 2 && dn ? (r ? NB : NA)[i] : v, fl = r < 2 && nv !== v, wr = st.df && r === 2 && (B[0][i] | B[1][i]) !== v; g.box("b" + r + "_" + i, X(i), yy, u - 6, h - 7, { t: String(nv), size: 17, bold: !!nv, r: 7, c: fl ? "g2" : wr ? "red" : r === 2 ? (v ? "g3" : "line") : nv ? "g0" : "line", fill: nv || fl || wr ? "tint" : "pane", on: fl || wr }); }); }); g.line("sep", x0, y + 2 * h + 5, x0 + L * u, y + 2 * h + 5, { c: "soft", w: 1.6 }); y += 3 * h + 14; if (st.k) { g.text("lk", x0 - 8, y + 12, ["lật", "flips"], { size: 13, c: "soft", a: "end" }); K.forEach((v, i) => { if (i >= L - st.k) g.text("k" + i, X(i), y + 12, String(v), { size: 15.5, bold: !!v, c: v ? "g2" : "soft" }); }); } y += 28; }
    if (st.done) ans([`${out} lần`, `${outE} flip${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
