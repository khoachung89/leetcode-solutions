const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1324, Print Words Vertically. Row i of the result is the i-th letter of every word, in order. A word that is too short gives a space, and spaces at the end of a row are cut off. Viewers play, pause, step or scrub, switch language, change speed and try random short sentences in capitals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["GO FISH AT SEA"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["TO BE OR NOT TO BE"] },
    ex1: { name: ["Chỉ một từ", "A single word"], input: ["HELLO"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => arr(r(1, 5), () => "ABCDEFGH"[r(0, 7)]).join("")).join(" ")];
  },
  code: [
    ["từ = các từ của câu,     cao = độ dài từ dài nhất", "words = the words of the sentence,     height = longest length"],
    ["với i = 0, 1, …, cao − 1:", "for i = 0, 1, …, height − 1:"],
    ["    hàng = chữ thứ i của từng từ,     từ nào quá ngắn thì góp dấu cách", "    row = letter i of every word,     a space where a word is too short"],
    ["    cắt bỏ các dấu cách ở cuối hàng", "    cut the spaces at the end of the row"],
    ["trả về các hàng", "return the rows"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = s.split(" "), w = Q.length, H = Math.max(...Q.map((x) => x.length)), R = Array.from({ length: H }, (_, i) => Q.map((x) => x[i] || " ").join("")), answer = R.map((x) => x.trimEnd()), sm = w <= 8 && H <= 7, vis = (x) => `<b>${x.replace(/ /g, "·")}</b>`, sp = answer.findIndex((x) => x.includes(" ")), cut = R.findIndex((x, i) => x.length > answer[i].length);
    push(0, ["Viết các từ theo chiều dọc", "Write the words vertically"], ["Mỗi từ thành một <b>cột</b>, giữ thứ tự. Rồi đọc từng <b>hàng</b> từ trái sang phải. Hàng không được kết thúc bằng dấu cách.", "Each word becomes a <b>column</b>, in order. Then read each <b>row</b> from left to right. No row may end with a space."], { k: 0 });
    push(0, [`${num(H)} hàng`, `${numE(H)} row${es(H)}`], [sm ? `${answer.map(vis).join(", ")}. Dấu chấm giữa là dấu cách.` : "Số hàng bằng độ dài từ dài nhất.", sm ? `${answer.map(vis).join(", ")}. The middle dot stands for a space.` : "As many rows as the longest word has letters."], { k: H });
    push(1, ["Từ hết chữ thì bỏ qua?", "Skip words that have run out?"], sp >= 0 && sm ? [`Hàng ${sp + 1} sẽ thành <b>${answer[sp].replace(/ /g, "")}</b>: các chữ phía sau <b>trôi sang cột khác</b>. Phải chèn dấu cách để giữ chỗ.`, `Row ${sp + 1} would become <b>${answer[sp].replace(/ /g, "")}</b>: later letters <b>slide into other columns</b>. A space must hold the place.`] : ["Nếu phía sau còn từ dài hơn thì chữ của nó <b>trôi sang cột khác</b>. Phải chèn dấu cách để giữ chỗ.", "If a longer word follows, its letters <b>slide into other columns</b>. A space must hold the place."], { k: 0 });
    push(2, ["Hàng thứ i = chữ thứ i của mọi từ", "Row i = letter i of every word"], [`Số hàng bằng độ dài từ dài nhất: <b>${num(H)}</b>.`, `As many rows as the longest word has letters: <b>${numE(H)}</b>.`], { k: 0, lines: [0] });
    if (sm) R.forEach((x, i) => { const c = x.length - answer[i].length, inn = (answer[i].match(/ /g) || []).length; push(2, [`Chữ thứ ${i + 1} của mỗi từ`, `Letter ${i + 1} of each word`], [`${vis(x)}${c ? ` → cắt ${c} dấu cách ở cuối → ${vis(answer[i])}` : ""}.${inn ? " Dấu cách ở giữa phải giữ." : ""}`, `${vis(x)}${c ? ` → cut ${c} space${es(c)} at the end → ${vis(answer[i])}` : ""}.${inn ? " Spaces in the middle stay." : ""}`], { k: i + 1, i, lines: c ? [2, 3] : [2] }); }); else push(2, ["Dựng từng hàng", "Build row by row"], ["Rồi cắt dấu cách ở cuối.", "Then cut the spaces at the end."], { k: 0, lines: [1, 2, 3] });
    end([sm ? `${answer.map(vis).join(", ")}.` : `${num(H)} hàng.`, sm ? `${answer.map(vis).join(", ")}.` : `${numE(H)} rows.`], ["Mỗi ô của bảng một lần: <b>O(số từ · độ dài lớn nhất)</b>.", "Each cell once: <b>O(words · longest length)</b>."], ["Đổi hàng thành cột là <b>chuyển vị</b>. Khó ở chi tiết: chỗ nào giữ, chỗ nào cắt.", "Swapping rows and columns is a <b>transpose</b>. The care lies in what to keep and what to cut."], { k: H, lines: [4] });
    return { answer, steps, Q: sm ? Q : [], R: sm ? R : [], L: answer.map((x) => x.length), w, H, sm, hv: num(H), he: numE(H), answer };
  },

  draw(st, g, { Q, R, L, w, H, sm, hv, he }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(câu quá dài để vẽ)", "(sentence too long to draw)"]); else { const tw = Q.reduce((a, x) => a + x.length, 0), gp = 10, u0 = Math.min(30, (W - 12 - (w - 1) * gp) / tw), two = u0 < 19, rows = []; let cur = [], cw = 0; const u1 = two ? 26 : u0; Q.forEach((x, j) => { const q = x.length * u1 + gp; if (cw + q - gp > W - 10 && cur.length) { rows.push(cur); cur = []; cw = 0; } cur.push(j); cw += q; }); rows.push(cur); const C = ["g0", "g1", "g3", "g4"]; rows.forEach((row) => { let x = W / 2 - (row.reduce((a, j) => a + Q[j].length * u1 + gp, 0) - gp) / 2; row.forEach((j) => { [...Q[j]].forEach((c, i) => { const on = st.i === i, dn = i < st.k; g.box("q" + j + "_" + i, x + (i + 0.5) * u1, y + 17, u1 - 3, 28, { t: c, size: 15, bold: true, r: 5, c: C[j % 4], fill: dn && !on ? "pane" : "tint", on }); }); x += Q[j].length * u1 + gp; }); y += 36; }); y += 8; const u = Math.min(38, (W - 60) / w), h = 32, x0 = W / 2 - (w * u) / 2; for (let i = 0; i < H; i++) { const sh = i < st.k; for (let j = 0; j < w; j++) { const c = R[i][j], cut = sh && j >= L[i], mid = sh && c === " " && !cut; g.box("r" + i + "_" + j, x0 + (j + 0.5) * u, y + (i + 0.5) * h, u - 4, h - 5, { t: !sh || cut ? "" : mid ? "·" : c, size: mid ? 20 : 16, bold: true, r: 6, c: !sh ? "line" : cut ? "red" : mid ? "soft" : C[j % 4], fill: !sh ? "pane" : cut ? "none" : "tint", dash: !sh || cut, on: st.i === i && !cut }); } } y += H * h + 6; if (st.k && L.slice(0, st.k).some((x) => x < w)) note("lg", ["viền đỏ: dấu cách bị cắt", "red outline: spaces cut off"], { size: 13 }); }
    if (st.done) ans([`${hv} hàng`, `${he} row${H === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
