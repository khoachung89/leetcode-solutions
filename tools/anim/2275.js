const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2275, Largest Combination With Bitwise AND Greater Than Zero. The AND of a group is not zero exactly when some bit is on in every member. So write the numbers in binary and count the ones in each column, the fullest column is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 9, 7, 10, 13]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[16, 17, 71, 62, 12, 24, 14]] },
    ex1: { name: ["Không bit nào chung", "No shared bit"], input: [[1, 2, 4, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 63))];
  },
  code: [
    ["nhiều nhất = 0", "best = 0"],
    ["với mỗi cột bit k:", "for each bit column k:"],
    ["    đếm = số các số có bit k bật", "    count = how many numbers have bit k on"],
    ["    nhiều nhất = max(nhiều nhất, đếm)", "    best = max(best, count)"],
    ["trả về nhiều nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = Math.max(...A).toString(2).length, bit = (v, j) => Math.floor(v / 2 ** (B - 1 - j)) % 2, sm = n <= 9 && B <= 8, CN = Array.from({ length: B }, (_, j) => A.filter((v) => bit(v, j)).length), answer = Math.max(...CN), bj = CN.indexOf(answer), all = A.reduce((a, b) => a & b), wn = A.filter((v) => bit(v, bj)), T = []; let rec = 0; CN.forEach((c, j) => { const up = c > rec; rec = Math.max(rec, c); if (sm) T.push({ j, c, up, rec, w: 2 ** (B - 1 - j), v: A.filter((v) => bit(v, j)) }); });
    push(0, ["Chọn nhóm có AND khác 0", "Pick a group whose AND is not 0"], ["Chọn <b>càng nhiều số càng tốt</b> sao cho AND của tất cả vẫn khác 0.", "Pick <b>as many numbers as possible</b> while the AND of all of them is not 0."], {});
    push(0, [`Chọn được ${num(answer)} số`, `${numE(answer)} number${es(answer)} can be picked`], sm ? [`Đó là <b>${wn.join(", ")}</b>: cùng bật bit ${2 ** (B - 1 - bj)}.`, `Namely <b>${wn.join(", ")}</b>: all have bit ${2 ** (B - 1 - bj)} on.`] : ["Các số cùng bật một bit.", "Numbers sharing one bit."], { win: bj });
    push(1, ["Thử mọi nhóm?", "Try every group?"], [n <= 30 ? `Có <b>${num(2 ** n - 1)}</b> nhóm chỉ với ${num(n)} số. Với 100.000 số thì không thể.` : "Số nhóm là 2 mũ n, <b>không thể</b> thử hết.", n <= 30 ? `There are <b>${numE(2 ** n - 1)}</b> group${es(2 ** n - 1)} of only ${numE(n)} number${es(n)}. With 100,000 it is impossible.` : "There are 2 to the power n groups, <b>impossible</b> to try."], {});
    push(2, ["AND khác 0 nghĩa là gì?", "What does a non-zero AND mean?"], ["Có ít nhất <b>một cột bit</b> mà số nào trong nhóm cũng có 1. Vậy chỉ cần đếm số 1 <b>theo từng cột</b>.", "At least <b>one bit column</b> where every member has a 1. So just count the ones <b>column by column</b>."], { k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Cột ${t.w}: ${t.c} số`, `Column ${t.w}: ${t.c}`], t.c ? [`Các số <b>${t.v.join(", ")}</b> cùng có bit này. ${t.up ? "Kỷ lục mới." : `Kỷ lục vẫn là ${t.rec}.`}`, `<b>${t.v.join(", ")}</b> ${t.c === 1 ? "has" : "share"} this bit. ${t.up ? "A new record." : `The record stays ${t.rec}.`}`] : ["Không số nào có bit này.", "No number has this bit."], { k: t.j + 1, j: t.j, lines: [1, 2, 3] })); else push(2, ["Đếm từng cột bit", "Count each bit column"], ["Chỉ có tối đa 24 cột.", "There are at most 24 columns."], { lines: [1, 2, 3] });
    end([`Nhiều nhất <b>${num(answer)}</b> số.`, `At most <b>${numE(answer)}</b> number${es(answer)}.`], ["24 cột, mỗi cột đếm một lượt: <b>O(24·n)</b>.", "24 columns, one count each: <b>O(24·n)</b>."], ["Chọn nhóm theo AND? <b>Nhìn theo cột bit</b> thay vì theo số.", "Choosing by AND? <b>Look at bit columns</b>, not at numbers."], { k: B, win: bj, lines: [4] });
    return { answer, steps, A: sm ? A : [], B, sm, CN, bj, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, sm, CN, bj, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ từng bit)", "(numbers too large to draw their bits)"]); else { const n = A.length, sw = 46, cw = Math.min(40, (W - sw - 20) / B), h = n > 6 ? 29 : 33, x0 = W / 2 - (sw + cw * B) / 2 + sw, X = (j) => x0 + (j + 0.5) * cw, y0 = y + 10, Y = (i) => y0 + 29 + i * h, bt = (v, j) => (v >> (B - 1 - j)) & 1, foc = st.win != null ? st.win : st.j; for (let j = 0; j < B; j++) g.text("w" + j, X(j), y0, String(2 ** (B - 1 - j)), { size: 12.5, c: foc === j ? (st.win != null ? "g2" : "g1") : "soft", bold: foc === j }); if (foc != null) g.box("col", X(foc), (Y(0) + Y(n - 1)) / 2, cw + 1, n * h + 2, { c: st.win != null ? "g2" : "g1", fill: "none", r: 7, layer: 0, dash: true }); A.forEach((v, i) => { const in1 = foc != null && bt(v, foc); g.text("a" + i, x0 - 24, Y(i), String(v), { size: 15, bold: true, c: in1 ? (st.win != null ? "g2" : "g1") : foc != null ? "soft" : "ink" }); for (let j = 0; j < B; j++) { const b = bt(v, j), hot = foc === j && b; g.box(`b${i}_${j}`, X(j), Y(i), cw - 5, h - 6, { t: String(b), size: 14.5, bold: !!b, r: 5, c: hot ? (st.win != null ? "g2" : "g1") : b ? "g0" : "line", ink: b ? undefined : "soft", fill: b ? "tint" : "none", on: !!hot }); } }); const yc = Y(n) + 6; g.line("sep", x0 - 42, yc - 19, x0 + cw * B + 4, yc - 19, { c: "soft", w: 1.6 }); g.text("cl", x0 - 24, yc, ["đếm", "count"], { size: 13, c: "soft" }); for (let j = 0; j < B; j++) { const s = j < (st.k || 0) || st.win === j; g.box("c" + j, X(j), yc, cw - 5, 26, { t: s ? String(CN[j]) : "", size: 15, bold: true, r: 5, c: s ? (st.win === j ? "g2" : "g3") : "line", fill: s ? "tint" : "none", dash: !s, on: foc === j && s }); } y = yc + 22; }
    if (st.done) ans([`${out} số`, `${outE} number${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
