const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1286, Iterator for Combination. Work like a counter: move the rightmost pointer that still has room one step on, and place all pointers after it right behind it. Nothing is built in advance. Viewers play, pause, step or scrub, switch language, change speed and try random iterator calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["CombinationIterator", "next", "next", "next", "next", "next", "next", "next", "hasNext"], [["abcde", 3], [], [], [], [], [], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["CombinationIterator", "next", "hasNext", "next", "hasNext", "next", "hasNext"], [["abc", 2], [], [], [], [], [], []]] },
    ex1: { name: ["Chọn hết các chữ", "Taking every letter"], input: [["CombinationIterator", "hasNext", "next", "hasNext"], [["abcd", 4], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 7), k = r(1, n), o = ["CombinationIterator"], a = [["abcdefghi".slice(0, n), k]]; let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); for (let q = r(2, 10); q--;) { if (c > 0 && r(0, 3)) { o.push("next"); c--; } else o.push("hasNext"); a.push([]); } return [o, a];
  },
  code: [
    ["chỉ số = 0, 1, …, k − 1", "pointers = 0, 1, …, k − 1"],
    ["next():     trả về các chữ ở các chỉ số,     rồi tiến một bước:", "next():     return the letters at the pointers,     then advance:"],
    ["    tìm chỉ số phải nhất còn chỗ để nhích          (chỉ số i không quá n − k + i)", "    find the rightmost pointer with room to move          (pointer i at most n − k + i)"],
    ["    nhích nó 1 ô,     các chỉ số sau nó xếp sát ngay phía sau", "    move it one place,     and put all later ones right behind it"],
    ["hasNext():     còn chỉ số nào nhích được không", "hasNext():     could any pointer still move"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const [s, k] = args[0], n = s.length, ix = Array.from({ length: k }, (_, i) => i), answer = [null], T = []; let has = true, last = null; for (let q = 1; q < ops.length; q++) { if (ops[q] === "hasNext") { answer.push(has); if (T.length < 16) T.push({ h: 1, v: has, ix: last ? [...last] : [], nx: has ? [...ix] : null }); continue; } const w = ix.map((i) => s[i]).join(""); answer.push(w); last = [...ix]; let i = k - 1; while (i >= 0 && ix[i] === n - k + i) i--; const mv = i; if (i < 0) has = false; else { ix[i]++; for (let j = i + 1; j < k; j++) ix[j] = ix[j - 1] + 1; } if (T.length < 16) T.push({ w, ix: last, mv, nx: has ? [...ix] : null, nw: has ? ix.map((x) => s[x]).join("") : "" }); } let C = 1; for (let i = 0; i < k; i++) C = (C * (n - i)) / (i + 1); const wd = answer.filter((x) => typeof x === "string"), sm = T.length === ops.length - 1;
    push(0, [`Lần lượt mọi cách chọn ${num(k)} chữ`, `Every choice of ${numE(k)} letter${es(k)}, one at a time`], [`Từ <b>${s}</b>. Mỗi lần gọi next() trả về cách chọn kế tiếp theo <b>thứ tự từ điển</b>; hasNext() cho biết còn nữa không.`, `From <b>${s}</b>. Each next() returns the following choice in <b>dictionary order</b>; hasNext() tells whether any is left.`], { ix: [] });
    push(0, wd.length && wd.length <= 10 ? [`Ra: ${wd.join(", ")}`, `Out come: ${wd.join(", ")}`] : [`${num(wd.length)} lần next()`, `${numE(wd.length)} next() call${es(wd.length)}`], [`Có tất cả ${num(C)} cách chọn.`, `There are ${numE(C)} choice${es(C)} in all.`], { ix: [] });
    push(1, ["Tạo sẵn cả danh sách?", "Build the whole list first?"], [`${num(C)} cách ở đây thì được. Nhưng 15 chữ đã có tới <b>6.435</b> cách, dù có khi người ta chỉ gọi next() vài lần.`, `${numE(C)} is fine here. But 15 letters give up to <b>6,435</b>, though perhaps only a few next() calls follow.`], { ix: [] });
    push(2, ["Từ cách này suy ra cách kế tiếp", "Get the following one from the current one"], ["Như đồng hồ đếm số: <b>mũi tên phải nhất còn chỗ</b> nhích một ô, các mũi tên sau nó quay về sát ngay phía sau.", "Like a counter: the <b>rightmost pointer with room</b> moves one place, and those after it come back right behind it."], { ix: Array.from({ length: k }, (_, i) => i), lines: [0] });
    if (sm) T.forEach((t) => { if (t.h) push(2, [`hasNext() → ${t.v}`, `hasNext() → ${t.v}`], t.v ? ["Vẫn còn cách chọn chưa trả về.", "There is still one not returned."] : ["Mọi mũi tên đã ở tận cùng bên phải.", "All pointers are at the far right."], { ix: t.ix, lines: [4] }); else push(2, [`next() → ${t.w}`, `next() → ${t.w}`], t.nx ? [t.mv === k - 1 ? `Lần sau: mũi tên cuối nhích một ô, thành <b>${t.nw}</b>.` : `Lần sau: ${k - 1 - t.mv > 1 ? `${k - 1 - t.mv} mũi tên cuối` : "mũi tên cuối"} hết chỗ. Mũi tên ở <b>${s[t.ix[t.mv]]}</b> nhích sang ${s[t.nx[t.mv]]}, phía sau xếp lại: <b>${t.nw}</b>.`, t.mv === k - 1 ? `Next time: the last pointer moves one place, giving <b>${t.nw}</b>.` : `Next time: the last ${k - 1 - t.mv > 1 ? `${k - 1 - t.mv} pointers have` : "pointer has"} no room. The one at <b>${s[t.ix[t.mv]]}</b> moves to ${s[t.nx[t.mv]]} and the rest follow: <b>${t.nw}</b>.`] : ["Không mũi tên nào nhích được nữa: đây là cách cuối cùng.", "No pointer can move any more: this was the last one."], { ix: t.ix, mv: t.nx ? t.mv : -1, nx: t.nx, lines: [1, 2, 3] }); }); else push(2, ["Mỗi lần gọi chỉ nhích vài mũi tên", "Each call moves only a few pointers"], ["Không cần nhớ các cách đã qua.", "Nothing already returned is kept."], { ix: [], lines: [1, 2, 3, 4] });
    end([wd.length && wd.length <= 10 ? `<b>${wd.join(", ")}</b>.` : `Đã trả về ${num(wd.length)} cách chọn.`, wd.length && wd.length <= 10 ? `<b>${wd.join(", ")}</b>.` : `${numE(wd.length)} choices returned.`], ["Mỗi next(): <b>O(k)</b>, chỉ nhớ k chỉ số.", "Each next(): <b>O(k)</b>, keeping just k pointers."], ["Bộ lặp tốt thì <b>lười</b>: chỉ tính cái tiếp theo khi được hỏi.", "A good iterator is <b>lazy</b>: it computes the next item only when asked."], { ix: last || [], lines: [] });
    return { answer, steps, s, n, k, sm, tx: wd.length && wd.join(", ").length <= 30 ? wd.join(", ") : "✓", answer };
  },

  draw(st, g, { s, n, k, sm, tx }) {
    const { W } = g;
    let y = 0;
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const u = Math.min(48, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 22; [...s].forEach((c, i) => { const on = st.ix.includes(i); g.box("c" + i, X(i), y0, u - 6, 36, { t: c, size: 18, bold: true, r: 7, c: on ? "g2" : "g0", fill: on ? "tint" : "pane", on }); }); y = y0 + 26; if (st.ix.length) { st.ix.forEach((i, j) => g.text("p" + j, X(i), y + 8, "▲", { size: 14, c: st.mv === j ? "g1" : "g2" })); } y += 22; if (st.nx) { const y1 = y + 4, y2 = y + 54; st.nx.forEach((i, j) => { const a = st.ix[j], ch = a !== i; g.box("a" + j, X(a), y1 + 5, 9, 9, { t: "", r: 4.5, c: ch ? "g1" : "soft", fill: "solid" }); g.line("m" + j, X(a), y1 + 11, X(i), y2 - 18, { c: ch ? "g1" : "soft", w: ch ? 2.8 : 1.6, arrow: true }); g.box("b" + j, X(i), y2, u - 10, 28, { t: s[i], size: 15.5, bold: true, r: 14, c: ch ? "g1" : "soft", fill: "tint" }); }); g.text("nl", W / 2, y2 + 26, ["cách chọn lần sau", "the choice after that"], { size: 13, c: "soft" }); y = y2 + 38; }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
