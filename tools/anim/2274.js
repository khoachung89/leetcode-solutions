const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2274, Maximum Consecutive Floors Without Special Floors. The special floors cut the building into pieces. Sort them, and measure only the pieces: below the first, between two neighbours, and above the last one. Viewers play, pause, step or scrub, switch language, change speed and try random small buildings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 17, [11, 6, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 9, [4, 6]] },
    ex1: { name: ["Tầng nào cũng đặc biệt", "Every floor is special"], input: [6, 8, [7, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = r(1, 9), b = a + r(0, 13), s = new Set(); for (let q = r(1, 5); q--;) s.add(r(a, b)); return [a, b, [...s]];
  },
  code: [
    ["sắp xếp các tầng đặc biệt", "sort the special floors"],
    ["nhất = max(đầu tiên − bottom,     top − cuối cùng)          (hai mảnh ở hai đầu)", "best = max(first − bottom,     top − last)          (the two end pieces)"],
    ["với mỗi cặp tầng đặc biệt kề nhau a, b:", "for each neighbouring pair a, b:"],
    ["    nhất = max(nhất,   b − a − 1)", "    best = max(best,   b − a − 1)"],
    ["trả về nhất", "return best"],
  ],

  record([lo, hi, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...Q].sort((a, b) => a - b), m = S.length, P = [[lo, S[0] - 1, 0], [S[m - 1] + 1, hi, 1]]; for (let i = 1; i < m; i++) P.push([S[i - 1] + 1, S[i] - 1, 2, S[i - 1], S[i]]); const len = P.map((p) => p[1] - p[0] + 1), answer = Math.max(...len), bi = len.indexOf(answer), sm = hi - lo <= 15, inn = Math.max(0, ...len.slice(2)), T = []; let rec = 0; P.forEach((p, z) => { const up = len[z] > rec; rec = Math.max(rec, len[z]); T.push([z, len[z], up, rec]); });
    push(0, ["Dãy tầng thường dài nhất", "The longest run of ordinary floors"], [`Thuê từ tầng ${num(lo)} tới ${num(hi)}. Tầng đặc biệt thì không tính. Có mấy tầng thường <b>liền nhau</b> nhiều nhất?`, `Floors ${numE(lo)} to ${numE(hi)} are rented. Special floors do not count. What is the longest <b>unbroken</b> run of ordinary floors?`], { k: 0 });
    push(0, [`Dài nhất ${num(answer)} tầng`, `The longest has ${numE(answer)} floor${es(answer)}`], answer ? [`Từ tầng ${num(P[bi][0])} tới tầng ${num(P[bi][1])}.`, `From floor ${numE(P[bi][0])} to floor ${numE(P[bi][1])}.`] : ["Tầng nào cũng là tầng đặc biệt.", "Every floor is special."], { k: 0, w: bi });
    push(1, ["Đi qua từng tầng?", "Go floor by floor?"], inn < answer ? [`Toà nhà có thể cao <b>1 tỉ</b> tầng. Còn nếu chỉ xét giữa hai tầng đặc biệt thì được ${num(inn)}, <b>quên hai đầu</b>.`, `The building may have <b>1 billion</b> floors. And looking only between special floors gives ${numE(inn)}, <b>forgetting the ends</b>.`] : ["Toà nhà có thể cao <b>1 tỉ</b> tầng, quá lâu.", "The building may have <b>1 billion</b> floors, far too slow."], { k: 0 });
    push(2, ["Tầng đặc biệt cắt nhà thành các mảnh", "Special floors cut the building"], ["Sắp xếp chúng, rồi chỉ <b>đo từng mảnh</b> bằng phép trừ.", "Sort them, then <b>measure each piece</b> with a subtraction."], { k: 0, lines: [0] });
    if (sm && P.length <= 12) T.forEach(([z, L, up, rc]) => { const p = P[z]; push(2, z === 0 ? [`Mảnh dưới cùng: ${L} tầng`, `The bottom piece: ${L}`] : z === 1 ? [`Mảnh trên cùng: ${L} tầng`, `The top piece: ${L}`] : [`Giữa ${p[3]} và ${p[4]}: ${L} tầng`, `Between ${p[3]} and ${p[4]}: ${L}`], [`${z === 0 ? `${S[0]} − ${lo}` : z === 1 ? `${hi} − ${S[m - 1]}` : `${p[4]} − ${p[3]} − 1`} = <b>${L}</b>.${up ? " Kỷ lục mới." : ` Kỷ lục vẫn là ${rc}.`}`, `${z === 0 ? `${S[0]} − ${lo}` : z === 1 ? `${hi} − ${S[m - 1]}` : `${p[4]} − ${p[3]} − 1`} = <b>${L}</b>.${up ? " A new record." : ` The record stays ${rc}.`}`], { k: z + 1, cur: z, lines: z < 2 ? [1] : [2, 3] }); }); else push(2, ["Đo mọi mảnh", "Measure every piece"], ["Hai đầu, rồi các mảnh ở giữa.", "The two ends, then those between."], { lines: [1, 2, 3] });
    end([`Dài nhất <b>${num(answer)}</b> tầng.`, `The longest run has <b>${numE(answer)}</b> floor${es(answer)}.`], ["Sắp xếp k tầng đặc biệt: <b>O(k log k)</b>.", "Sorting k special floors: <b>O(k log k)</b>."], ["Đừng đi từng ô. <b>Đo khoảng trống</b> giữa các mốc.", "Do not walk every cell. <b>Measure the gaps</b> between marks."], { k: P.length, w: bi, lines: [4] });
    return { answer, steps, lo, hi, S: sm ? S : [], P, len: len.slice(0, 12), sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { lo, hi, S, P, len, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(toà nhà quá cao để vẽ)", "(building too tall to draw)"]); else { const n = hi - lo + 1, h = Math.min(24, 250 / n), y0 = y + 4, Y = (f) => y0 + (hi - f + 0.5) * h, xb = W / 2 - 30, bw = 104, pc = (f) => P.findIndex((p) => f >= p[0] && f <= p[1]); for (let f = lo; f <= hi; f++) { const sp = S.includes(f), z = sp ? -1 : pc(f), win = st.w === z && z >= 0, cur = st.cur === z && z >= 0; g.box("f" + f, xb, Y(f), bw, h - 3, { t: sp ? [`${f}  đặc biệt`, `${f}  special`] : String(f), size: Math.min(13, Math.max(11, h - 6)), bold: sp || win || cur, r: 3, c: sp ? "red" : win ? "g2" : cur ? "g1" : "g0", fill: "tint", on: win || cur }); } g.line("gr", xb - bw / 2 - 10, y0 + n * h + 1, xb + bw / 2 + 10, y0 + n * h + 1, { c: "soft", w: 2 }); P.forEach((p, z) => { if (!len[z] || !(z < st.k || z === st.w)) return; const a = Y(p[1]) - h / 2 + 3, b = Y(p[0]) + h / 2 - 5, xx = xb + bw / 2 + 12, c = st.w === z ? "g2" : st.cur === z ? "g1" : "soft"; g.line("v" + z, xx, a, xx, b, { c, w: st.w === z || st.cur === z ? 3.4 : 2 }); g.text("t" + z, xx + 34, (a + b) / 2, [`${len[z]} tầng`, `${len[z]} floor${len[z] === 1 ? "" : "s"}`], { size: 13, bold: st.w === z || st.cur === z, c }); }); y = y0 + n * h + 12; }
    if (st.done) ans([`${out} tầng`, `${outE} floor${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
