const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1562, Find Latest Group of Size M. Turning on one spot only touches the group on its left and the group on its right. Store each group's length at its two end cells, and the merge takes a moment. Viewers play, pause, step or scrub, switch language, change speed and try random orders and group sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 6, 4, 1, 8, 7, 2, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 5, 1, 2, 4], 1] },
    ex1: { name: ["Không bao giờ có", "It never appears"], input: [[3, 1, 5, 4, 2], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), q = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [q[i], q[j]] = [q[j], q[i]]; } return [q, r(1, n)];
  },
  code: [
    ["dài[ô] = 0,     số nhóm m = 0,     đáp án = −1", "len[cell] = 0,     groups of m = 0,     answer = −1"],
    ["bước thứ t, bật ô p:     trái = dài[p − 1],     phải = dài[p + 1]", "step t, turn on p:     left = len[p − 1],     right = len[p + 1]"],
    ["    mới = trái + 1 + phải,     ghi vào hai đầu của nhóm mới", "    size = left + 1 + right,     write it at both ends of the new group"],
    ["    trái, phải bằng m thì số nhóm m − 1,     mới bằng m thì + 1", "    left or right equal to m: groups of m − 1,     size equal to m: + 1"],
    ["    số nhóm m > 0 → đáp án = t", "    groups of m > 0 → answer = t"],
    ["trả về đáp án", "return answer"],
  ],

  record([A, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = Array(n + 2).fill(0), T = [], on = Array(n + 2).fill(false); let c = 0, answer = -1, first = -1; A.forEach((p, q) => { const a = D[p - 1], b = D[p + 1], z = a + b + 1; D[p - a] = D[p + b] = z; on[p] = true; if (a === m) c--; if (b === m) c--; if (z === m) c++; if (c > 0) { answer = q + 1; if (first < 0) first = q + 1; } if (n <= 10) { const G = []; for (let i = 1; i <= n; i++) if (on[i] && !on[i - 1]) { let j = i; while (on[j + 1]) j++; G.push([i, j]); } T.push({ t: q + 1, p, a, b, z, c, ans: answer, G }); } }); if (m === n) answer = n; const sm = n <= 10, av = String(answer).replace("-", "−"), GA = answer > 0 && sm ? T[answer - 1].G : [], S = (v) => String(v).replace("-", "−");
    push(0, ["Bật dần từng ô", "Turn the cells on one by one"], [`Mỗi bước bật một ô: ${n <= 10 ? A.join(", ") : `${num(n)} ô`}. Bước <b>cuối cùng</b> nào vẫn còn một nhóm liền nhau dài <b>đúng ${num(m)}</b>?`, `Each step turns on one cell: ${n <= 10 ? A.join(", ") : `${numE(n)} cells`}. Which is the <b>last</b> step that still leaves a group of length <b>exactly ${numE(m)}</b>?`], { G: [] });
    push(0, answer < 0 ? ["Không bước nào: −1", "No step: −1"] : [`Bước ${num(answer)}`, `Step ${numE(answer)}`], answer < 0 ? [`Chưa bao giờ có nhóm dài đúng ${num(m)}.`, `A group of exactly ${numE(m)} never appears.`] : [`Sau bước này vẫn còn nhóm dài ${num(m)}.`, `After it a group of ${numE(m)} is still there.`], { G: GA });
    push(1, ["Sau mỗi bước quét lại cả hàng?", "Rescan the row after each step?"], [`${num(n)} bước, mỗi bước ${num(n)} ô. Với 100.000 ô là <b>10 tỉ</b> lần xem.${first > 0 && first !== answer ? ` Cũng không được dừng ở lần đầu thấy (bước ${num(first)}).` : ""}`, `${numE(n)} step${es(n)} over ${numE(n)} cell${es(n)}. For 100,000 cells that is <b>10 billion</b> looks.${first > 0 && first !== answer ? ` Nor may you stop at the first sighting (step ${numE(first)}).` : ""}`], { G: [] });
    push(2, ["Chỉ đụng tới hai nhóm kề bên", "Only the two neighbor groups change"], ["Ghi độ dài của nhóm vào <b>hai ô đầu mút</b>. Bật ô p thì nhìn p − 1 và p + 1 là biết ngay hai nhóm kề, gộp lại thành một.", "Write each group's length at its <b>two end cells</b>. When p turns on, looking at p − 1 and p + 1 gives both neighbor groups, which merge into one."], { G: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Bước ${t.t}: bật ô ${t.p}`, `Step ${t.t}: turn on ${t.p}`], [`Dài ${t.a} + 1 + ${t.b} = <b>${t.z}</b>. ${t.c > 0 ? `Còn nhóm dài ${m}: đáp án tạm là <b>${t.t}</b>.` : `Không có nhóm dài ${m}, giữ ${S(t.ans)}.`}`, `Length ${t.a} + 1 + ${t.b} = <b>${t.z}</b>. ${t.c > 0 ? `A group of ${m} exists: answer for now <b>${t.t}</b>.` : `No group of ${m}, keep ${S(t.ans)}.`}`], { G: t.G, p: t.p, lines: t.c > 0 ? [1, 2, 3, 4] : [1, 2, 3] })); else push(2, ["Mỗi bước vài phép tính", "A few operations per step"], ["Đếm sẵn có bao nhiêu nhóm dài đúng m.", "Keep count of the groups of exactly m."], { G: [], lines: [1, 2, 3, 4] });
    end(answer < 0 ? ["Chưa bao giờ có: <b>−1</b>.", "It never happens: <b>−1</b>."] : [`Bước cuối cùng là <b>${num(answer)}</b>.`, `The last such step is <b>${numE(answer)}</b>.`], ["Mỗi bước vài phép tính: <b>O(n)</b>.", "A few operations per step: <b>O(n)</b>."], ["Các đoạn lớn dần rồi dính nhau? Chỉ cần nhớ độ dài ở <b>hai đầu mút</b>.", "Stretches growing and merging? Just remember the length at the <b>two ends</b>."], { G: GA, lines: [5] });
    return { answer, steps, n, m, sm, av, answer };
  },

  draw(st, g, { n, m, sm, av, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(42, (W - 12) / n), X = (i) => W / 2 + (i - 1 - (n - 1) / 2) * u, y0 = y + 26, gi = (i) => st.G.findIndex((q) => q[0] <= i && i <= q[1]); st.G.forEach(([a, b], q) => { const L = b - a + 1; g.box("g" + a, (X(a) + X(b)) / 2, y0, L * u - 1, 46, { t: "", r: 9, c: L === m ? "g2" : "line", fill: L === m ? "tint" : "pane", on: L === m, layer: 0 }); }); for (let i = 1; i <= n; i++) { const q = gi(i), G = q >= 0 ? st.G[q] : null, L = G ? G[1] - G[0] + 1 : 0, ed = G && (i === G[0] || i === G[1]); g.box("c" + i, X(i), y0, u - 9, 34, { t: ed ? String(L) : "", size: 17, bold: true, r: 6, c: st.p === i ? "g1" : G ? (L === m ? "g2" : "g0") : "line", fill: G ? "tint" : "pane", dash: !G, on: st.p === i }); g.text("i" + i, X(i), y0 + 35, String(i), { size: 13 }); } y = y0 + 46; note("lg", ["số trong ô đầu mút: độ dài nhóm", "numbers at the ends: group length"], { size: 14 }); }
    if (st.done) ans(answer < 0 ? av : [`bước ${av}`, `step ${av}`]);
    g.text("floor", 0, y, "");
  },
};
