const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2997, Minimum Number of Operations to Make Array XOR Equal to K. Flipping a bit in any element flips exactly that bit of the total XOR, so which element is chosen never matters. Compare the XOR of the array with k: every differing bit costs one flip. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 12, 6], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 3, 4], 1] },
    ex1: { name: ["Đã bằng sẵn", "Already equal"], input: [[2, 0, 2, 0], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(0, 15)), r(0, 15)];
  },
  code: [
    ["X = nums[0] ⊕ nums[1] ⊕ ...", "X = nums[0] ⊕ nums[1] ⊕ ..."],
    ["khác = X ⊕ k          (bit 1 ở những cột X và k khác nhau)", "diff = X ⊕ k          (a 1 bit wherever X and k differ)"],
    ["trả về số bit 1 của khác", "return the number of 1 bits in diff"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let X = 0; for (const v of A) X ^= v; const D = X ^ k, answer = D.toString(2).replaceAll("0", "").length, sm = n <= 8, B = Math.max(2, ...A.slice(0, 50).map((v) => v.toString(2).length), k.toString(2).length, X.toString(2).length); const fx = [...A]; fx[n - 1] ^= D;
    push(0, [`Đưa XOR của mảng về ${num(k)}`, `Bring the XOR of the array to ${numE(k)}`], ["Mỗi thao tác <b>lật một bit</b> của một số bất kỳ. Cần ít nhất mấy lần?", "Each operation <b>flips one bit</b> of any number. How few are needed?"], {});
    push(0, [`Ít nhất ${num(answer)} lần lật`, `At least ${numE(answer)} flip${es(answer)}`], answer ? [`Ví dụ chỉ sửa số cuối: ${num(A[n - 1])} thành <b>${num(fx[n - 1])}</b>.`, `For example change only the last number: ${numE(A[n - 1])} to <b>${numE(fx[n - 1])}</b>.`] : ["XOR đã đúng sẵn.", "The XOR is right already."], { xr: true, df: true });
    push(1, ["Thử lật bit nào của số nào?", "Try which bit of which number?"], [`Có ${num(n)} số × ${B} bit để chọn, rồi lại chọn tiếp. Quá nhiều hướng.`, `${numE(n)} number${es(n)} × ${B} bits to choose from, again and again. Far too many ways.`], {});
    push(2, ["Mỗi cột bit tính riêng", "Every bit column stands alone"], ["Bit của XOR là <b>chẵn lẻ</b> của số bit 1 trong cột.", "A bit of the XOR is the <b>parity</b> of the 1 bits in its column."], { xr: true, lines: [0] });
    push(2, ["Lật ở đâu cũng như nhau", "Any place in a column is the same"], ["Lật một bit trong cột, ở <b>bất kỳ số nào</b>, thì bit XOR của cột đó đổi.", "Flip one bit in a column, in <b>any number</b>, and that column's XOR bit changes."], { xr: true, fl: true, lines: [0] });
    push(2, [`So XOR với k = ${num(k)}`, `Compare the XOR with k = ${numE(k)}`], [`Khác nhau ở <b>${answer}</b> cột (màu đỏ). Cột giống nhau thì để yên.`, `They differ in <b>${answer}</b> column${es(answer)} (red). Equal columns stay as they are.`], { xr: true, df: true, lines: [1] });
    push(2, ["Mỗi cột khác cần đúng một lần lật", "Each differing column needs one flip"], [`Tổng cộng <b>${answer}</b> lần.`, `That makes <b>${answer}</b> in total.`], { xr: true, df: true, lines: [2] });
    end([`Ít nhất <b>${num(answer)}</b> lần lật.`, `At least <b>${numE(answer)}</b> flip${es(answer)}.`], ["XOR cả mảng: <b>O(n)</b>.", "XOR the whole array: <b>O(n)</b>."], ["Với XOR, hãy nhìn <b>từng cột bit</b>: chúng không ảnh hưởng nhau.", "With XOR look at <b>each bit column</b>: they never affect one another."], { xr: true, df: true, lines: [2] });
    return { answer, steps, A, k, X, D, B, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, k, X, D, B, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bt = (v) => Array.from({ length: B }, (_, j) => Math.floor(v / 2 ** (B - 1 - j)) % 2), o = { sw: 74, max: 38, h: 27, size: 15 }, dj = (j) => bt(D)[j] === 1; if (sm) { const top = Array.from({ length: B }, (_, j) => (B <= 8 ? 2 ** (B - 1 - j) : "")); table("t", A.map(bt), (v, i, j) => (st.fl && j === B - 1 ? "g1!" : v ? "g0" : ""), { ...o, top, side: A }); } else note("b", ["(mảng quá dài để vẽ hết)", "(array too long to draw)"]);
    if (st.xr) table("x", [bt(X)], (v, _, j) => (st.df ? (dj(j) ? "red!" : "g2") : st.fl && j === B - 1 ? "g1!" : "g3"), { ...o, side: [`XOR = ${X}`], size: 15 });
    table("k", [bt(k)], (v, _, j) => (st.df ? (dj(j) ? "red!" : "g2") : "g4"), { ...o, side: [`k = ${k}`] });
    if (st.df) table("d", [Array.from({ length: B }, (_, j) => (dj(j) ? "✗" : ""))], (v) => (v ? "red#" : "-"), { ...o, side: [["khác", "differ"]] });
    if (st.done) ans([`${out} lần lật`, `${outE} ${one ? "flip" : "flips"}`]);
    g.text("floor", 0, y, "");
  },
};
