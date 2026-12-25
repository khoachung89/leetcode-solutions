const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1452, People Whose List of Favorite Companies Is Not a Subset of Another List. Turn each list into a set so that asking whether a name is in it is instant. A list can only sit inside a strictly longer one, so compare each person just with those who have more names. Viewers play, pause, step or scrub, switch language, change speed and try random lists of short names.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["fern", "kite", "moss"], ["kite", "wave"], ["moss", "fern"], ["kite"], ["lark"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["leetcode", "google", "facebook"], ["google", "microsoft"], ["google", "facebook"], ["google"], ["amazon"]]] },
    ex1: { name: ["Ai cũng khác nhau", "Everyone is different"], input: [[["x", "y"], ["y", "z"], ["z", "x"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const seen = new Set(), out = []; for (let q = r(1, 6); q--;) { const l = ["a", "b", "c", "d"].filter(() => r(0, 1)); if (!l.length) l.push("a"); if (seen.has(l.join())) continue; seen.add(l.join()); out.push(r(0, 1) ? l : l.reverse()); } return [out];
  },
  code: [
    ["đổi mỗi danh sách thành một tập hợp", "turn each list into a set"],
    ["với mỗi người i:", "for each person i:"],
    ["    với mỗi người j có danh sách dài hơn i:", "    for each person j with a longer list than i:"],
    ["        mọi tên của i đều có trong tập của j:     i bị loại", "        every name of i is in the set of j:     i is out"],
    ["    không bị loại thì ghi i vào kết quả", "    not out:     add i to the result"],
    ["trả về kết quả", "return the result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.map((x) => new Set(x)), answer = [], T = [], C = [...new Set(A.flat())], sm = n <= 6 && C.length <= 6 && C.every((c) => c.length <= 9); for (let i = 0; i < n; i++) { let cv = -1; const lg = []; for (let j = 0; j < n && cv < 0; j++) if (j !== i && S[j].size > S[i].size) { let ms = null; for (const x of A[i]) if (!S[j].has(x)) { ms = x; break; } if (ms === null) cv = j; else lg.push([j, ms]); } if (cv < 0) answer.push(i); if (sm) T.push({ i, cv, lg, R: [...answer], o: Object.fromEntries([...T.map((t) => [t.i, t.cv >= 0 ? 0 : 1]), [i, cv >= 0 ? 0 : 1]]) }); } const M = sm ? A.map((x, i) => C.map((c) => (S[i].has(c) ? 1 : 0))) : [], F = T.length ? T[T.length - 1].o : {}, txt = n <= 12 ? answer.join(", ") : "…", out = n - answer.length;
    push(0, ["Danh sách nào không nằm trọn trong danh sách khác?", "Whose list is not inside another?"], ["Mỗi hàng là một người, mỗi dấu là một công ty họ thích. Giữ lại những người mà danh sách <b>không nằm trọn</b> trong danh sách của ai khác.", "Each row is a person, each mark a company they like. Keep the people whose list is <b>not entirely inside</b> someone else's."], {});
    push(0, [n <= 12 ? `Giữ người ${txt}` : `Giữ ${num(answer.length)} người`, n <= 12 ? `Keep ${txt}` : `Keep ${numE(answer.length)}`], out ? [`Loại ${num(out)} người vì danh sách của họ nằm trọn trong danh sách khác.`, `${numE(out)} ${out === 1 ? "is" : "are"} out, their list being inside another.`] : ["Không ai bị loại.", "Nobody is out."], { o: F });
    push(1, ["Dò từng tên với từng tên?", "Compare name by name?"], ["100 người, mỗi người 500 tên thì tới <b>2,5 tỉ</b> lần so sánh hai tên.", "100 people with 500 names each means up to <b>2.5 billion</b> comparisons of two names."], {});
    push(2, ["Hai điều giúp nhanh hơn", "Two things that help"], ["Để tên vào <b>tập hợp</b> thì hỏi \"có tên này không\" được trả lời ngay. Và danh sách chỉ nằm trong được một danh sách <b>dài hơn</b> nó.", "With names in a <b>set</b>, \"is this name there\" is answered at once. And a list can only sit inside a <b>longer</b> one."], { o: {}, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.cv >= 0 ? [`Người ${t.i} nằm trọn trong người ${t.cv}`, `Person ${t.i} is inside person ${t.cv}`] : [`Người ${t.i} được giữ`, `Person ${t.i} stays`], t.cv >= 0 ? [`Người ${t.cv} có đủ: ${A[t.i].join(", ")}. <b>Loại</b> người ${t.i}.`, `Person ${t.cv} has all of: ${A[t.i].join(", ")}. Person ${t.i} is <b>out</b>.`] : t.lg.length ? [t.lg.slice(0, 2).map(([j, x]) => `Người ${j} không có ${x}.`).join(" ") + (t.lg.length > 2 ? " Những người khác cũng thiếu." : ""), t.lg.slice(0, 2).map(([j, x]) => `Person ${j} lacks ${x}.`).join(" ") + (t.lg.length > 2 ? " The others lack something too." : "")] : ["Không ai có danh sách dài hơn, khỏi so.", "Nobody has a longer list, nothing to compare."], { i: t.i, cv: t.cv, lg: t.lg.map((x) => x[0]), o: t.o, lines: t.cv >= 0 ? [1, 2, 3] : [1, 2, 4] })); else push(2, ["Xét từng người", "Check each person"], ["Chỉ so với người có danh sách dài hơn.", "Compare only with longer lists."], { lines: [1, 2, 3, 4] });
    end([n <= 12 ? `<b>[${txt}]</b>` : `Giữ ${num(answer.length)} người.`, n <= 12 ? `<b>[${txt}]</b>` : `${numE(answer.length)} people stay.`], ["n người, mỗi người m tên: <b>O(n² · m)</b> lần tra.", "n people with m names: <b>O(n² · m)</b> lookups."], ["\"A nằm trong B\" chính là <b>mọi phần tử của A có trong B</b>: để B vào tập hợp.", "\"A is inside B\" means <b>every item of A is in B</b>: put B into a set."], { o: F, lines: [5] });
    return { answer, steps, C: sm ? C : [], M, n, sm, txt: txt.length < 30 ? `[${txt}]` : "✓", answer };
  },

  draw(st, g, { C, M, n, sm, txt }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều người để vẽ)", "(too many people to draw)"]); else { const m = C.length, c = Math.min(64, (W - 60) / m), h = 34, x0 = W / 2 - (m * c) / 2 + 16, X = (j) => x0 + (j + 0.5) * c, lg = C.some((x) => x.length > 5) && m > 3, y0 = y + (lg ? 38 : 24), Y = (i) => y0 + (i + 0.5) * h; C.forEach((x, j) => g.text("c" + j, X(j), y0 - 10 - (lg && j % 2 ? 17 : 0), x, { size: 13, bold: st.i != null && M[st.i][j], c: st.i != null && M[st.i][j] ? "g1" : "soft" })); M.forEach((w, i) => { const s = st.o ? st.o[i] : undefined, cur = st.i === i, by = st.cv === i, cmp = st.lg && st.lg.includes(i); g.box("p" + i, x0 - 22, Y(i), 30, 27, { t: String(i), size: 15, bold: true, r: 13, c: s === 0 ? "red" : s === 1 ? "g2" : "line", fill: s != null ? "tint" : "pane", on: cur }); w.forEach((v, j) => { const need = st.i != null && M[st.i][j], miss = cmp && need && !v; g.box("m" + i + "_" + j, X(j), Y(i), c - 8, h - 8, { t: v ? "✓" : miss ? "✗" : "", size: 14, bold: true, r: 6, c: miss ? "red" : cur && v ? "g1" : by && need ? "g1" : v ? "g0" : "line", fill: v ? "tint" : "pane", dim: st.i != null && !cur && !by && !cmp, on: (cur && !!v) || (by && !!need) || miss }); }); }); y = y0 + n * h + 8; if (st.o) note("lg", ["số bên trái: xanh giữ, đỏ loại", "left numbers: green stays, red is out"], { size: 13 }); }
    if (st.done) ans(txt);
    g.text("floor", 0, y, "");
  },
};
