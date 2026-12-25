const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1657, Determine if Two Strings Are Close. Ask what the moves can never change. Order is free and counts can be traded between letters, but the set of letters and the list of counts always stay. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabccbc", "bbabacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cabbba", "abbccc"] },
    ex1: { name: ["Khác bộ chữ cái", "Different letters"], input: ["uau", "ssx"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = "abcd".slice(0, r(1, 4)), n = r(1, 8), w = arr(n, () => s[r(0, s.length - 1)]), k = r(0, 3); let v = w.slice(); if (k === 0) v = arr(r(1, 8), () => s[r(0, s.length - 1)]); else if (k === 1) v = v.map((c) => (c === "a" ? "b" : c === "b" ? "a" : c)); else if (k === 2) v = v.map((c) => (c === "a" ? "e" : c)); return [w.join(""), v.sort(() => r(0, 1) - 0.5).join("")];
  },
  code: [
    ["khác độ dài → false", "different lengths → false"],
    ["c1, c2 = số lần của từng chữ     trong mỗi từ", "c1, c2 = count of each letter     in each word"],
    ["có chữ chỉ nằm ở một từ → false", "a letter in only one word → false"],
    ["xếp c1,     xếp c2", "sort c1,     sort c2"],
    ["trả về hai dãy có giống nhau không", "return whether the two lists match"],
  ],

  record([w1, w2]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cnt = (w) => { const m = {}; for (const c of w) m[c] = (m[c] || 0) + 1; return Object.keys(m).sort().map((c) => [c, m[c]]); }, C1 = cnt(w1), C2 = cnt(w2), len = w1.length === w2.length, ls = (C) => C.map((p) => p[0]).join(""), same = ls(C1) === ls(C2), so = (C) => C.map((p) => p[1]).sort((a, b) => b - a), eqc = so(C1).join() === so(C2).join(), answer = len && same && eqc, sm = w1.length <= 10 && w2.length <= 10 && C1.length <= 5 && C2.length <= 5, naive = JSON.stringify(C1) === JSON.stringify(C2), od = [...new Set([...ls(C1)].filter((c) => !ls(C2).includes(c)).concat([...ls(C2)].filter((c) => !ls(C1).includes(c))))], cut = (w) => (w.length > 20 ? w.slice(0, 20) + "…" : w);
    push(0, ["Biến từ này thành từ kia?", "Turn one word into the other?"], [`Được <b>đổi chỗ</b> hai ký tự bất kỳ, hoặc chọn hai chữ cái đang có rồi <b>hoán đổi toàn bộ</b> chúng cho nhau.`, `You may <b>swap</b> any two positions, or pick two letters present and <b>exchange all</b> of one with the other.`], { v: 0 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], [`${cut(w1)} ${answer ? "→" : "✗"} ${cut(w2)}`, `${cut(w1)} ${answer ? "→" : "✗"} ${cut(w2)}`], { v: 0 });
    push(1, ["Mỗi chữ phải xuất hiện bằng nhau?", "Must each letter's count match?"], answer && !naive ? ["Số lần của từng chữ khác nhau, vậy mà <b>vẫn biến được</b>. So kiểu này là sót, vì chữ cái đổi vai cho nhau được.", "The counts per letter differ, yet it <b>can be done</b>. This test misses that letters can trade roles."] : ["Đòi vậy là quá chặt: chữ cái có thể <b>đổi vai cho nhau</b>. Còn thử từng phép thì vô vàn nhánh.", "Too strict: letters can <b>trade roles</b>. And trying every move has far too many branches."], { v: 1 });
    push(2, ["Điều gì không bao giờ đổi?", "What can never change?"], ["Thứ tự thì tùy ý, nên chỉ còn <b>số lần</b>. Phép thứ hai <b>tráo số lần</b> giữa hai chữ đang có, nhưng không thêm hay mất chữ nào.", "Order is free, so only <b>counts</b> matter. The second move <b>trades counts</b> between two present letters, but never adds or loses a letter."], { v: 1, lines: [1] });
    if (!len) push(2, ["Khác độ dài", "Different lengths"], [`${num(w1.length)} và ${num(w2.length)} chữ: không phép nào thêm bớt được.`, `${numE(w1.length)} and ${numE(w2.length)} letters: no move adds or removes any.`], { v: 1, no: true, lines: [0] });
    else { push(2, same ? ["Cùng bộ chữ cái ✓", "Same set of letters ✓"] : ["Khác bộ chữ cái", "Different letters"], same ? [`Cả hai đều dùng ${[...ls(C1)].join(", ")}.`, `Both use ${[...ls(C1)].join(", ")}.`] : [`Chữ ${od.join(", ")} chỉ có ở một từ. <b>Không thể</b>.`, `${od.join(", ")} appear${od.length > 1 ? "" : "s"} in only one word. <b>Impossible</b>.`], { v: 1, od: same ? [] : od, no: !same, lines: [2] }); if (same) push(2, eqc ? ["Xếp số lần: giống hệt ✓", "Sort the counts: identical ✓"] : ["Xếp số lần: khác nhau", "Sort the counts: different"], [`${so(C1).join(", ")} và ${so(C2).join(", ")}. ${eqc ? "Tráo số lần cho khớp chữ, rồi đổi chỗ cho khớp thứ tự." : "Tráo cách nào cũng <b>không khớp</b>."}`, `${so(C1).join(", ")} and ${so(C2).join(", ")}. ${eqc ? "Trade counts to match the letters, then swap places to match the order." : "No trading can make them <b>match</b>."}`], { v: 2, ok: eqc, no: !eqc, lines: [3, 4] }); }
    end(answer ? ["Biến được: <b>true</b>.", "It can be done: <b>true</b>."] : ["Không biến được: <b>false</b>.", "It cannot be done: <b>false</b>."], ["Đếm rồi xếp 26 số: <b>O(n)</b>.", "Count, then sort 26 numbers: <b>O(n)</b>."], ["Hỏi <b>có biến được không</b>? Tìm những gì các phép <b>không bao giờ thay đổi</b>.", "Asked <b>whether A can become B</b>? Find what the moves <b>never change</b>."], { v: len && same ? 2 : 1, ok: answer, no: !answer, od: len && !same ? od : [], lines: [4] });
    return { answer, steps, w1: sm ? w1 : "", w2: sm ? w2 : "", C1: sm ? C1 : [], C2: sm ? C2 : [], sm, answer };
  },

  draw(st, g, { w1, w2, C1, C2, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(words too long to draw)"]); else { const LC = { a: "g0", b: "g1", c: "g3", d: "g4" }, col = (c) => LC[c] || "g2", hw = W / 2, mx = Math.max(...C1.concat(C2).map((p) => p[1])), bh = Math.min(20, 110 / mx); [[w1, C1], [w2, C2]].forEach(([w, C], s) => { const cx = hw * (s + 0.5), u = Math.min(22, (hw - 12) / w.length), y0 = y + 20; [...w].forEach((c, i) => { const x = cx + (i - (w.length - 1) / 2) * u; g.box(`w${s}_${i}`, x, y0, u - 2, 28, { t: c, size: Math.min(17, u * 0.85), bold: true, r: 4, c: col(c), fill: "tint" }); }); if (st.v) { const S = st.v === 2 ? C.slice().sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)) : C, k = Math.min(30, (hw - 14) / S.length), yb = y0 + 34 + mx * bh; S.forEach(([c, m], i) => { const x = cx + (i - (S.length - 1) / 2) * k, bd = (st.od || []).includes(c); for (let q = 0; q < m; q++) g.box(`c${s}_${c}_${q}`, x, yb - (q + 0.5) * bh, k - 5, bh - 3, { t: "", r: 3, c: bd ? "red" : col(c), fill: "tint", on: bd }); g.text(`l${s}_${c}`, x, yb + 13, c, { size: 16, bold: true, c: bd ? "red" : col(c) }); g.text(`n${s}_${c}`, x, yb + 32, String(m), { size: 14, c: st.v === 2 ? (st.ok ? "g2" : "red") : "soft", bold: st.v === 2 }); }); } }); const hh = st.v ? 104 + mx * bh : 42; g.line("mid", hw, y + 4, hw, y + hh - 8, { c: "line", w: 1.5 }); y += hh; }
    if (st.done) ans(answer ? ["Được: true", "Yes: true"] : ["Không: false", "No: false"]);
    g.text("floor", 0, y, "");
  },
};
