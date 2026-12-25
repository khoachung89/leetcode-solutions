const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1282, Group the People Given the Group Size They Belong To. People with different numbers never share a group, and those with the same number are interchangeable. So keep one open group per size and close it as soon as it is full. Viewers play, pause, step or scrub, switch language, change speed and try random small crowds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 3, 2, 2, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 3, 3, 3, 1, 3]] },
    ex1: { name: ["Mỗi người một nhóm", "Everyone alone"], input: [[1, 1, 1]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const a = []; for (let q = r(1, 4); q--;) { const k = r(1, 4); if (a.length + k <= 11) for (let i = 0; i < k; i++) a.push(k); } if (!a.length) a.push(1); for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    ["mỗi cỡ k có một nhóm đang mở,     lúc đầu trống", "one open group for each size k,     empty at first"],
    ["với từng người i,     k = groupSizes[i]:", "for each person i,     k = groupSizes[i]:"],
    ["    cho i vào nhóm đang mở của cỡ k", "    put i into the open group of size k"],
    ["    nhóm đủ k người:     đóng lại, thêm vào kết quả,     mở nhóm mới", "    the group has k people:     close it, add it to the result,     open a new one"],
    ["trả về kết quả", "return the result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, op = {}, answer = [], T = [], SL = Array(n), cn = {}; A.forEach((k, i) => { op[k] = op[k] || []; op[k].push(i); cn[k] = cn[k] || 0; SL[i] = [k, cn[k]++]; const full = op[k].length === k, g = [...op[k]]; if (full) { answer.push(g); op[k] = []; } if (T.length < 14) T.push({ i, k, full, g }); }); if (Object.values(op).some((x) => x.length)) throw new Error("open"); const Ks = Object.keys(cn).map(Number).sort((a, b) => a - b), sm = n <= 12 && T.length === n && Ks.length <= 6 && Math.max(...Ks.map((k) => cn[k])) <= 10;
    push(0, ["Chia người vào nhóm đúng cỡ", "Put people into groups of the right size"], ["Người i muốn nhóm của mình có <b>đúng groupSizes[i] người</b>. Đề bảo đảm luôn chia được. Trả về một cách bất kỳ.", "Person i wants a group of <b>exactly groupSizes[i] people</b>. A solution always exists. Return any."], { k: 0 });
    push(0, [`${num(answer.length)} nhóm`, `${numE(answer.length)} group${es(answer.length)}`], [sm ? answer.map((g) => `[${g.join(", ")}]`).join(" ") : "Có một cách chia.", sm ? answer.map((g) => `[${g.join(", ")}]`).join(" ") : "There is a way."], { k: n });
    push(1, ["Thử ghép, sai thì làm lại?", "Try combinations and undo mistakes?"], ["Không cần. Hai người muốn cỡ <b>khác nhau</b> không bao giờ chung nhóm, còn cùng cỡ thì <b>ai thay ai cũng được</b>.", "No need. People wanting <b>different</b> sizes never share a group, and those wanting the same size are <b>interchangeable</b>."], { k: 0 });
    push(2, ["Mỗi cỡ một nhóm đang mở", "One open group per size"], ["Ai tới thì vào nhóm đang mở của cỡ mình. <b>Đủ người thì đóng</b>, người sau mở nhóm mới.", "Each person joins the open group of their size. <b>When full, close it</b>; the next one opens a new group."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, t.full ? [`Người ${t.i} vào nhóm cỡ ${t.k}: đủ`, `Person ${t.i} joins size ${t.k}: full`] : [`Người ${t.i} vào nhóm cỡ ${t.k}`, `Person ${t.i} joins size ${t.k}`], t.full ? [`Đóng nhóm <b>[${t.g.join(", ")}]</b>.`, `Close the group <b>[${t.g.join(", ")}]</b>.`] : [`Mới có ${t.g.length} trong ${t.k} người.`, `${t.g.length} of ${t.k} so far.`], { k: z + 1, i: t.i, lines: t.full ? [1, 2, 3] : [1, 2] })); else push(2, ["Lần lượt từng người", "Person by person"], ["Mỗi người xếp một lần.", "Each is placed once."], { k: 0, lines: [1, 2, 3] });
    end([`<b>${num(answer.length)}</b> nhóm.`, `<b>${numE(answer.length)}</b> group${es(answer.length)}.`], ["Mỗi người một lần tra bảng: <b>O(n)</b>.", "One lookup per person: <b>O(n)</b>."], ["Các phần <b>không ảnh hưởng nhau</b>? Tách ra và làm riêng từng phần.", "Parts that <b>do not affect each other</b>? Separate them and treat each alone."], { k: n, lines: [4] });
    return { answer, steps, A: sm ? A : [], SL: sm ? SL : [], Ks, cn: Ks.map((k) => cn[k]), n, sm, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { A, SL, Ks, cn, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const u = Math.min(38, (W - 12) / n), C = ["g0", "g1", "g3", "g4", "g2", "soft"], col = (k) => C[Ks.indexOf(k) % 6], y1 = y + 16, r = Math.min(28, u - 5), y2 = y1 + 50, h = 40, sw = 66, P = []; const cw = Math.min(30, (W - sw - 34) / Math.max(...cn)); A.forEach((k, i) => { const xt = W / 2 + (i - (n - 1) / 2) * u, [kk, j] = SL[i], row = Ks.indexOf(kk), ng = cn[row] / kk, tw = cn[row] * cw + (ng - 1) * 8, xs = sw + (W - sw - 8 - tw) / 2 * 0, gx = xs + 4 + (j + 0.5) * cw + Math.floor(j / kk) * 8; P.push([gx, y2 + 4 + (row + 0.5) * h]); if (i >= st.k) g.box("p" + i, xt, y1, r, r, { t: String(i), size: r < 24 ? 12.5 : 15, bold: true, r: r / 2, c: col(k), fill: "tint" }); g.text("w" + i, xt, y1 + 24, String(k), { size: 13, c: i >= st.k ? "soft" : "line" }); }); Ks.forEach((k, row) => { const yy = y2 + 4 + (row + 0.5) * h; g.text("l" + k, sw - 8, yy, [`cỡ ${k}`, `size ${k}`], { size: 13.5, bold: true, c: col(k), a: "end" }); for (let a = 0; a < cn[row] / k; a++) { const x0 = sw + 4 + a * (k * cw + 8), mem = A.map((_, i) => i).filter((i) => SL[i][0] === k && Math.floor(SL[i][1] / k) === a), full = mem.every((i) => i < st.k); g.box("g" + k + "_" + a, x0 + (k * cw) / 2, yy, k * cw + 2, 33, { t: "", r: 9, c: full ? "g2" : "line", fill: full ? "tint" : "pane", dash: !full, layer: 0 }); } }); A.forEach((k, i) => { if (i < st.k) g.box("p" + i, P[i][0], P[i][1], Math.min(cw - 3, 27), 27, { t: String(i), size: 14, bold: true, r: 13, c: col(k), fill: "tint", on: st.i === i }); }); y = y2 + 4 + Ks.length * h + 4; }
    if (st.done) ans([`${out} nhóm`, `${outE} group${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
