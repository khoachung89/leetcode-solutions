const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 799, Champagne Tower. Forget the order in which glasses fill up. Just note how much flows into each glass in all: it keeps one cup and passes half of the rest to each glass below, row after row. Viewers play, pause, step or scrub, switch language, change speed and try random small towers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 3, 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 1, 1] },
    ex1: { name: ["Rót quá ít", "Too little poured"], input: [4, 3, 0] },
  },
  expected: (c) => +c.output.toFixed(6),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const q = r(0, 4); return [r(0, 14), q, r(0, q)];
  },
  code: [
    ["hàng = [số cốc rót vào]", "row = [cups poured in]"],
    ["lặp query_row lần:", "repeat query_row times:"],
    ["    với mỗi ly nhận a cốc:     thừa = (a − 1) / 2", "    for each glass receiving a cups:     extra = (a − 1) / 2"],
    ["        thừa > 0: cộng vào hai ly ngay dưới", "        extra > 0: add it to both glasses below"],
    ["    hàng = hàng dưới", "    row = the row below"],
    ["trả về min(1, hàng[query_glass])", "return min(1, row[query_glass])"],
  ],

  record([P0, R, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [[P0]]; for (let i = 0; i < R; i++) { const n = Array(i + 2).fill(0); T[i].forEach((a, j) => { const e = (a - 1) / 2; if (e > 0) { n[j] += e; n[j + 1] += e; } }); T.push(n); } const answer = +Math.min(1, T[R][Q]).toFixed(6), sm = R <= 4 && P0 < 1000, f = (v) => String(+v.toFixed(3)), vi = (t) => t.replace(".", ","), as = String(answer), up = (R * (R + 1)) / 2, nv = Math.max(0, Math.min(1, (P0 - up) / (R + 1))), F = sm ? T.map((q) => q.map(f)) : [], tr = T[R][Q];
    push(0, ["Tháp ly sâm panh", "A tower of glasses"], [`Mỗi ly chứa 1 cốc. Rót <b>${num(P0)}</b> cốc vào ly trên cùng; phần tràn ra <b>chia đều cho hai ly ngay dưới</b>. Ly ở hàng ${num(R)}, vị trí ${num(Q)} (đếm từ 0) đầy bao nhiêu?`, `Each glass holds 1 cup. Pour <b>${numE(P0)}</b> cup${es(P0)} into the top one; what overflows is <b>split evenly between the two glasses below</b>. How full is the glass in row ${numE(R)}, place ${numE(Q)} (counting from 0)?`], { z: -1 });
    push(0, [`Đầy ${vi(as)}`, `It holds ${as}`], [answer === 1 ? "Ly này đầy." : answer === 0 ? "Không giọt nào tới được ly này." : "Ly này chỉ đầy một phần.", answer === 1 ? "The glass is full." : answer === 0 ? "Not a drop gets there." : "The glass is only partly full."], { z: R });
    push(1, ["Đầy hết hàng này rồi mới tới hàng sau?", "One full row after another?"], Math.abs(nv - answer) > 1e-6 ? [`Tính thế thì ly này được ${vi(f(nv))}, sai. Ly ở mép chỉ nhận nước <b>từ một ly</b>, ly ở giữa nhận từ hai, nên chúng <b>không đầy đều nhau</b>.`, `That would give ${f(nv)}, wrong. A glass at the edge is fed <b>by one glass</b>, one in the middle by two, so they <b>do not fill evenly</b>.`] : ["Ở đây trùng kết quả, nhưng ly ở mép chỉ nhận nước <b>từ một ly</b>, ly ở giữa nhận từ hai, nên chúng <b>không đầy đều nhau</b>. Còn mô phỏng rót từng chút thì rất rối.", "It agrees here, but a glass at the edge is fed <b>by one glass</b>, one in the middle by two, so they <b>do not fill evenly</b>. And pouring drop by drop is a mess."], { z: -1 });
    push(2, ["Chỉ cần tổng lượng chảy vào", "Only the total inflow matters"], ["Ly nào đầy trước không quan trọng. Ly nhận a cốc thì <b>giữ lại 1</b>, phần thừa a − 1 chia đôi xuống dưới. Nhớ lượng chảy vào <b>chưa cắt về 1</b>, nếu không sẽ mất phần tràn.", "Which glass fills first does not matter. A glass receiving a cups <b>keeps 1</b> and passes the other a − 1 down in halves. Keep the inflow <b>without cutting it to 1</b>, or the overflow is lost."], { z: 0, lines: [0] });
    if (sm) for (let i = 1; i <= R; i++) { const s = T[i - 1].reduce((a, b) => a + Math.max(0, b - 1), 0); push(2, [`Hàng ${i} nhận ${vi(f(s))} cốc`, `Row ${i} receives ${f(s)} cup${es(s)}`], s > 0 ? [`Hàng ${i - 1} có ${T[i - 1].filter((a) => a > 1).length} ly tràn. Hàng ${i}: ${F[i].map(vi).join("; ")}.`, `${T[i - 1].filter((a) => a > 1).length} glass${T[i - 1].filter((a) => a > 1).length === 1 ? "" : "es"} of row ${i - 1} overflow${T[i - 1].filter((a) => a > 1).length === 1 ? "s" : ""}. Row ${i}: ${F[i].join(", ")}.`] : [`Hàng ${i - 1} không có ly nào tràn, nên không còn gì chảy xuống.`, `Nothing overflows in row ${i - 1}, so nothing flows down.`], { z: i, cur: i, lines: [1, 2, ...(s > 0 ? [3] : []), 4] }); } else push(2, ["Tính lần lượt từng hàng", "Row by row"], [`${num(R)} hàng, mỗi hàng chỉ cần hàng ngay trên.`, `${numE(R)} rows, each needs only the one above.`], { z: -1, lines: [1, 2, 3, 4] });
    end([tr > 1 ? `Nhận ${vi(f(tr))} cốc, giữ được <b>1</b>.` : `Đầy <b>${vi(as)}</b>.`, tr > 1 ? `It receives ${f(tr)} cups and keeps <b>1</b>.` : `It holds <b>${as}</b>.`], ["Mỗi ly tính một lần: <b>O(hàng²)</b>, tối đa 5.000 ly.", "Each glass is computed once: <b>O(rows²)</b>, at most 5,000 glasses."], ["Đừng mô phỏng theo thời gian. Hỏi <b>tổng cộng bao nhiêu đi qua mỗi chỗ</b>, rồi tính từ trên xuống.", "Don't simulate time. Ask <b>how much passes each place in total</b>, then go from top to bottom."], { z: R });
    return { answer, steps, F, T: sm ? T : [], R, Q, sm, as, answer };
  },

  draw(st, g, { F, T, R, Q, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(tháp quá cao để vẽ)", "(tower too tall to draw)"]); else { const u = Math.min(62, (W - 14) / (R + 1)), h = 34, dy = 78, y0 = y + 34, X = (i, j) => W / 2 + (j - i / 2) * u, Y = (i) => y0 + i * dy, w = Math.min(40, u - 12); T.forEach((q, i) => q.forEach((a, j) => { const on = i <= st.z, me = i === R && j === Q, v = on ? Math.min(1, a) : 0, x = X(i, j), yy = Y(i); if (i < R) [0, 1].forEach((k) => { const fl = i < st.z && a > 1; g.line("f" + i + "_" + j + "_" + k, x + (k ? 1 : -1) * (w / 2 + 1), yy - 4, X(i + 1, j + k) + (k ? -4 : 4), Y(i + 1) - h / 2 - 19, { c: fl ? (st.cur === i + 1 ? "g1" : "g0") : "line", w: fl ? 3 : 1, dash: !fl, layer: 0 }); }); g.box("g" + i + "_" + j, x, yy, w, h, { r: 5, c: me ? "g2" : "soft", fill: "pane", on: me, layer: 1 }); if (v > 0) g.box("v" + i + "_" + j, x, yy + h / 2 - 2 - (v * (h - 5)) / 2, w - 5, v * (h - 5), { r: 3, c: me ? "g2" : st.cur === i ? "g1" : "g0", fill: "tint", layer: 2 }); if (on) g.text("t" + i + "_" + j, x, yy - h / 2 - 9, g.t([F[i][j].replace(".", ","), F[i][j]]), { size: w < 38 ? 12 : 13, bold: true }); })); y = Y(R) + 24; note("lg", ["số trên ly: tổng lượng chảy vào", "number above a glass: total inflow"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([as.replace(".", ","), as]);
    g.text("floor", 0, y, "");
  },
};
