const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2102, Sequentially Ordinal Rank Tracker. A dividing line moves down the ranking by one place per question, and two heaps keep the item on each side of the line at hand. Viewers play, pause, step or scrub, switch language, change speed and try random calls. It reads like a two heaps visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["SORTracker", "add", "add", "get", "add", "get", "add", "get", "add", "get", "get"], [[], ["bradford", 2], ["branford", 3], [], ["alps", 2], [], ["orland", 2], [], ["orlando", 3], [], []]] },
    tie: { name: ["Điểm bằng nhau", "Equal scores"], input: [["SORTracker", "add", "add", "add", "get", "get", "get"], [[], ["c", 5], ["b", 5], ["a", 5], [], [], []]] },
    push: { name: ["Mới luôn hay hơn", "Newcomers win"], input: [["SORTracker", "add", "get", "add", "get", "add", "get", "add", "get"], [[], ["d", 1], [], ["c", 2], [], ["b", 3], [], ["a", 4], []]] },
  },
  random() { const N = ["hue", "sapa", "dalat", "hoian", "vinh", "halong"].sort(() => Math.random() - 0.5), O = ["SORTracker"], A = [[]]; let a = 0, q = 0; while (O.length < 11) { if (q < a && (a === 6 || Math.random() < 0.5)) { O.push("get"); A.push([]); q++; } else if (a < 6) { O.push("add"); A.push([N[a++], 1 + Math.floor(Math.random() * 9)]); } else break; } return [O, A]; },
  input: (c) => (c.ops ? [c.ops, c.args] : c),
  code: [
    ["trên: những nơi đã hỏi, đỉnh là nơi kém nhất", "above: places already asked, worst on top"],
    ["dưới: những nơi còn lại, đỉnh là nơi tốt nhất", "below: all the others, best on top"],
    ["add(tên, điểm):", "add(name, score):"],
    ["    đưa vào trên, lấy nơi kém nhất của trên ra", "    push into above, pop its worst"],
    ["    đưa nơi đó xuống dưới", "    push that one into below"],
    ["get():", "get():"],
    ["    chuyển đỉnh của dưới lên trên, trả về nó", "    move the best of below to above, return it"],
  ],

  record([O, X]) {
    const bt = (a, b) => (a[1] !== b[1] ? b[1] - a[1] : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0), small = O.length <= 12 && O.filter((o) => o === "add").length <= 6 && X.every((x) => !x.length || x[0].length <= 10), mk = (lt) => { const h = []; return { h, push(x) { let i = h.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (!lt(h[i], h[p])) break; [h[i], h[p]] = [h[p], h[i]]; i = p; } }, pop() { const t = h[0], l = h.pop(); if (h.length) { h[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < h.length && lt(h[c], h[m])) m = c; if (m === i) break; [h[i], h[m]] = [h[m], h[i]]; i = m; } } return t; } }; }, up = mk((a, b) => bt(a, b) > 0), dn = mk((a, b) => bt(a, b) < 0), out = [null], log = [], all = []; let q = 0; const snap = () => ({ L: [...all].sort(bt), q });
    for (let i = 1; i < O.length; i++) { if (O[i] === "add") { const x = X[i]; up.push(x); const w = up.pop(); dn.push(w); all.push(x); out.push(null); if (small) log.push({ o: "add", x, w, ...snap() }); } else { const b = dn.pop(); up.push(b); q++; if (O.length <= 2000 && [...all].sort(bt)[q - 1] !== b) throw new Error("sorting afresh disagrees"); out.push(b[0]); if (small) log.push({ o: "get", x: b, ...snap() }); } }
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = small ? { L: [], q: 0 } : {};
    push(0, ["Lần hỏi thứ i, nơi hạng i", "The i-th question asks for rank i"], ["Địa điểm được thêm dần, mỗi nơi một điểm. Điểm cao hơn thì hơn; bằng nhau thì <b>tên đứng trước trong từ điển</b> hơn. Lần hỏi thứ i trả về <b>nơi hạng i</b> lúc đó.", "Places arrive one by one, each with a score. Higher is better; ties go to the <b>alphabetically smaller name</b>. The i-th question returns the place <b>ranked i</b> at that moment."], S);
    push(1, ["Xếp lại mỗi lần?", "Sort every time?"], ["Có tới 40\u00a0000 lần hỏi. Xếp lại từ đầu mỗi lần là <b>quá phí</b>, vì danh sách gần như không đổi.", "There can be 40,000 questions. Sorting afresh each time is <b>a waste</b>: the list barely changes."], S);
    push(2, ["Một vạch chia đôi bảng", "One line splits the ranking"], ["Vạch nằm sau những nơi <b>đã hỏi tới</b>. Mỗi lần hỏi, vạch <b>chỉ xuống một bậc</b>. Vậy chỉ cần biết nơi ngay trên và ngay dưới vạch: <b>hai đống</b> lo việc đó.", "The line sits below the ranks <b>already asked for</b>. Each question moves it <b>down one step</b>. So only the places just above and just below matter: <b>two heaps</b> supply them."], { ...S, lines: [0, 1] });
    if (small) log.forEach((l) => { const [nm, sc] = l.x; if (l.o === "add") { const self = l.w[0] === nm; push(2, [`Thêm ${nm}, ${sc} điểm`, `Add ${nm}, score ${sc}`], !l.q ? ["Chưa hỏi lần nào, nên vào <b>phần dưới vạch</b>.", "Nothing asked yet, so it goes <b>below the line</b>."] : self ? [`Kém hơn mọi nơi trên vạch, nên <b>nằm dưới</b>.`, "Worse than everything above the line, so it <b>stays below</b>."] : [`Chen vào trên vạch, đẩy <b>${l.w[0]}</b> xuống dưới.`, `It takes a place above the line and pushes <b>${l.w[0]}</b> below.`], { L: l.L, q: l.q, at: nm, mv: self ? null : l.w[0], lines: [2, 3, 4] }); } else push(2, [`Lần hỏi thứ ${l.q}`, `Question ${l.q}`], [`Nơi tốt nhất dưới vạch là <b>${nm}</b>: trả về nó, vạch xuống một bậc.`, `The best place below the line is <b>${nm}</b>: return it and move the line down.`], { L: l.L, q: l.q, at: nm, get: true, lines: [5, 6] }); });
    else push(2, ["Thêm và hỏi", "Add and ask"], ["Thêm: nơi thua cuộc ở trên <b>rớt xuống</b>. Hỏi: nơi tốt nhất ở dưới <b>đi lên</b>.", "Add: the loser above <b>drops down</b>. Ask: the best below <b>moves up</b>."], { lines: [2, 3, 4, 5, 6] });
    const got = out.filter((x) => x !== null), F = small ? { ...snap(), end: true } : {}; push(3, ["Kết quả", "Result"], got.length && got.length <= 8 ? [`Các câu trả lời lần lượt: <b>${got.join(", ")}</b>.`, `The answers in order: <b>${got.join(", ")}</b>.`] : [`Đã trả lời <b>${got.length} lần hỏi</b>.`, `<b>${got.length}</b> ${got.length === 1 ? "question" : "questions"} answered.`], { ...F, lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần thêm hay hỏi là <b>vài thao tác trên đống</b>: cỡ log n.", "Each call is <b>a few heap operations</b>: about log n."], F);
    push(3, ["Điều nên nhớ", "What to remember"], ["Cần món ở <b>một vị trí chia đôi</b> mà vị trí chỉ xê dịch chút một? Dùng <b>hai đống quay mặt vào nhau</b>, như khi tìm trung vị.", "Need the item at <b>a dividing point</b> that moves slowly? Use <b>two heaps facing each other</b>, as for a running median."], F);
    return { answer: out, steps, small, rows: Math.max(1, all.length), tot: O.length };
  },

  draw(st, g, { small, rows, tot }) {
    const { W } = g; if (!small) { g.text("big", W / 2, 60, [`${tot} lệnh`, `${tot} calls`], { size: 16 }); g.text("floor", 0, 200, ""); return; }
    const w = Math.min(190, W - 150), x = W / 2 + 10, h = 32, Y = (i) => 20 + i * h + (i >= st.q ? 16 : 0); if (!st.L.length) g.text("em", W / 2, 60, ["chưa có nơi nào", "no places yet"], { size: 15, c: "soft" }); st.L.forEach(([nm, sc], i) => { const me = st.at === nm && !st.end, mv = st.mv === nm; g.text("r" + i, x - w / 2 - 10, Y(i), [`hạng ${i + 1}`, `rank ${i + 1}`], { size: 14, a: "end", c: "soft" }); g.box("n" + nm, x, Y(i), w, h - 5, { t: nm, size: 16, bold: true, c: me ? (st.get ? "g2" : "g1") : mv ? "g1" : i < st.q ? "g3" : "g0", fill: me || i < st.q || mv ? "tint" : "pane", on: me, r: 6 }); g.text("s" + nm, x + w / 2 + 12, Y(i), String(sc), { size: 16, bold: true, a: "start" }); }); if (st.L.length) { const y = 20 + st.q * h - 8; g.line("cut", x - w / 2 - 60, y, x + w / 2 + 34, y, { c: "red", w: 3, layer: 0 }); }
    const y = 20 + rows * h + 20; g.text("cap", W / 2, y, st.L.length ? [`trên vạch đỏ: ${st.q} nơi đã hỏi tới`, `above the red line: ${st.q} already asked`] : "", { size: 14 }); g.text("floor", 0, y + 14, "");
  },
};
