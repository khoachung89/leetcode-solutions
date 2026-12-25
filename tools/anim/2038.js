const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2038, Remove Colored Pieces if Both Neighbors are the Same Color. Removing an A never joins two groups of B or touches a B, so the players have separate budgets. A group of length L gives L − 2 moves, and Alice, who starts, needs strictly more. Viewers play, pause, step or scrub, switch language, change speed and try random short rows.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["AAAABBBABBAAAB"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["AAABABB"] },
    ex1: { name: ["Bằng nhau thì Alice thua", "A tie is a loss for Alice"], input: ["AAAABBBB"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let s = ""; while (s.length < r(5, 13)) s += (r(0, 1) ? "A" : "B").repeat(r(1, 5)); return [s.slice(0, 14)];
  },
  code: [
    ["alice = 0,     bob = 0", "alice = 0,     bob = 0"],
    ["với mỗi quân có đủ hai bên:", "for each piece with two neighbours:"],
    ["    ba quân liền nhau đều A:   alice += 1;     đều B:   bob += 1", "    all three are A:   alice += 1;     all are B:   bob += 1"],
    ["trả về alice > bob", "return alice > bob"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, R = []; for (let i = 0; i < n;) { let j = i; while (j < n && S[j] === S[i]) j++; R.push([i, j - 1, S[i]]); i = j; } const F = [...S].map((c, i) => i > 0 && i < n - 1 && S[i - 1] === c && S[i + 1] === c), a = F.filter((f, i) => f && S[i] === "A").length, b = F.filter((f, i) => f && S[i] === "B").length, answer = a > b, sm = n <= 14; const turns = Math.min(2 * a, 2 * b + 1), end0 = answer ? "Bob" : "Alice";
    push(0, ["Trò chơi xoá quân", "The removal game"], ["Alice được xoá một quân <b>A</b> có hai bên đều là A. Bob làm vậy với <b>B</b>. Alice đi trước, ai hết nước đi thì <b>thua</b>.", "Alice may remove an <b>A</b> with an A on both sides. Bob does the same with <b>B</b>. Alice starts, whoever cannot move <b>loses</b>."], {});
    push(0, answer ? ["Alice thắng", "Alice wins"] : ["Alice thua", "Alice loses"], [`Alice có ${num(a)} nước, Bob có ${num(b)} nước.`, `Alice has ${numE(a)} move${es(a)}, Bob ${numE(b)}.`], { f: n });
    push(1, ["Thử mọi cách chơi?", "Try every way to play?"], ["Số cách xoá bùng nổ. Nhưng có gì để tính toán không? Xoá một quân A có <b>giúp hay cản</b> Bob không?", "The number of plays explodes. But is there anything to plan? Does removing an A ever <b>help or hinder</b> Bob?"], {});
    push(2, ["Hai người không đụng tới nhau", "The players never affect each other"], ["Quân ở đầu nhóm không bao giờ bị xoá, nên các nhóm B <b>không bao giờ nhập lại</b>. Nhóm dài L cho đúng L − 2 nước.", "The end pieces of a group never go, so groups of B <b>never merge</b>. A group of length L gives exactly L − 2 moves."], { gr: true, f: 0, c: [0, 0], lines: [0] });
    if (sm) { let x = 0, z = 0; R.forEach(([i, j, c], q) => { const L = j - i + 1, m = Math.max(0, L - 2); if (c === "A") x += m; else z += m; push(2, [`Nhóm ${c} dài ${L}: ${m} nước cho ${c === "A" ? "Alice" : "Bob"}`, `Group of ${L} ${c}: ${m} for ${c === "A" ? "Alice" : "Bob"}`], m ? [`Bỏ hai quân ở hai đầu, còn ${m} quân xoá được.`, `Leave out the two ends: ${m} can go.`] : ["Ngắn quá, không xoá được quân nào.", "Too short, nothing can go."], { gr: true, f: j + 1, g: q, c: [x, z], lines: [1, 2] }); }); } else push(2, ["Đếm các quân ở giữa nhóm", "Count the inner pieces"], ["Một lượt qua cả hàng.", "One pass over the row."], { lines: [1, 2] });
    push(2, answer ? [`${num(a)} > ${num(b)}: Bob hết nước trước`, `${numE(a)} > ${numE(b)}: Bob runs out first`] : [`${num(a)} ≤ ${num(b)}: Alice hết nước trước`, `${numE(a)} ≤ ${numE(b)}: Alice runs out first`], a === b ? ["Bằng nhau thì Alice kẹt trước, vì cô ấy đi trước.", "On a tie Alice is stuck first, because she starts."] : ["Không có mẹo gì, ai cũng chỉ đi cho tới khi hết nước.", "There is no trick, both just move until they cannot."], { gr: true, f: n, c: [a, b], lines: [3] });
    end(answer ? ["Alice thắng: <b>true</b>.", "Alice wins: <b>true</b>."] : ["Alice thua: <b>false</b>.", "Alice loses: <b>false</b>."], ["Một lượt: <b>O(n)</b>, bộ nhớ O(1).", "One pass: <b>O(n)</b>, O(1) memory."], ["Trò chơi mà nước đi <b>không ảnh hưởng nhau</b>? Chỉ cần đếm.", "A game whose moves <b>do not interact</b>? Just count."], { gr: true, f: n, lines: [3] });
    return { answer, steps, X: sm ? S : "", F, R: sm ? R : [], n, sm, answer };
  },

  draw(st, g, { X, F, R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hàng quá dài để vẽ)", "(row too long to draw)"]); else { const s = Math.min(44, (W - 8) / n), Xc = (i) => W / 2 + (i - (n - 1) / 2) * s, yc = y + 36, d = Math.min(32, s - 2); if (st.gr) R.forEach(([i, j, c], q) => g.box("g" + q, (Xc(i) + Xc(j)) / 2, yc, (j - i + 1) * s - 2, d + 14, { t: "", r: (d + 14) / 2, c: c === "A" ? "g0" : "g1", fill: st.g === q ? "tint" : "none", on: st.g === q, layer: 0 })); [...X].forEach((c, i) => { const f = F[i] && st.f != null && i < st.f; g.box("p" + i, Xc(i), yc, d - 4, d - 4, { t: c, size: Math.min(15, d - 7), bold: true, r: d / 2, c: c === "A" ? "g0" : "g1", fill: f ? "solid" : "pane" }); }); y = yc + d / 2 + 18; if (st.c) { const [a, b] = st.c, m = Math.max(1, F.filter((f, i) => f && X[i] === "A").length, F.filter((f, i) => f && X[i] === "B").length), u = Math.min(22, (W - 110) / m); [["Alice", a, "g0"], ["Bob", b, "g1"]].forEach(([nm, v, c], z) => { const Yr = y + 14 + z * 30, x0 = W / 2 - (m * u + 90) / 2; g.text("w" + z, x0 + 22, Yr, nm, { size: 14, bold: true, c }); for (let i = 0; i < v; i++) g.box(`m${z}_${i}`, x0 + 58 + i * u, Yr, 15, 15, { t: "", r: 7.5, c, fill: "solid" }); g.text("v" + z, x0 + 60 + m * u + 14, Yr, String(v), { size: 16, bold: true, c }); }); y += 66; } }
    if (st.done) ans(answer ? ["Alice thắng", "Alice wins"] : ["Alice thua", "Alice loses"]);
    g.text("floor", 0, y, "");
  },
};
