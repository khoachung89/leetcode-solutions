const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2456, Most Popular Video Creator. Drop each video into its creator's row. Per creator keep two things only: the running total of views, and the best video so far, with ties going to the smaller id. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of videos.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["an", "bo", "cu", "an", "bo", "cu", "bo"], ["k", "c", "a", "m", "b", "d", "e"], [6, 4, 9, 5, 4, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["alice", "bob", "alice", "chris"], ["one", "two", "three", "four"], [5, 10, 5, 4]] },
    ex1: { name: ["Chưa ai xem", "No views at all"], input: [["zed", "amy", "kim", "amy", "zed"], ["q", "p", "r", "aa", "a"], [0, 0, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7), q = "abcdefghijkm".split("").sort(() => r(0, 1) - 0.5); return [arr(n, () => ["an", "bo", "cu"][r(0, 2)]), q.slice(0, n), arr(n, () => r(0, 9))];
  },
  code: [
    ["tổng = rỗng,     nhất = rỗng          (theo người tạo)", "total = empty,     best = empty          (by creator)"],
    ["với mỗi video (người, mã, lượt):", "for each video (creator, id, views):"],
    ["    tổng[người] += lượt", "    total[creator] += views"],
    ["    lượt nhiều hơn,   hoặc bằng mà mã nhỏ hơn:   nhất[người] = video này", "    more views,   or equal with a smaller id:   best[creator] = this video"],
    ["cao = tổng lớn nhất", "top = largest total"],
    ["trả về (người, mã của nhất[người]) với mọi người có tổng = cao", "return (creator, id of best[creator]) for all with total = top"],
  ],

  record([P, I, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, tot = new Map(), bs = new Map(), T = []; P.forEach((p, i) => { tot.set(p, (tot.get(p) || 0) + V[i]); const c = bs.get(p), up = c === undefined || V[i] > V[c] || (V[i] === V[c] && I[i] < I[c]), tie = c !== undefined && V[i] === V[c]; if (up) bs.set(p, i); if (n <= 8) T.push({ i, p, s: tot.get(p), up, tie, first: c === undefined, B: [...bs.values()] }); }); let top = -1; for (const s of tot.values()) top = Math.max(top, s); const answer = [...tot].filter((e) => e[1] === top).map((e) => [e[0], I[bs.get(e[0])]]), W0 = [...tot].filter((e) => e[1] === top).map((e) => e[0]), nm = [...tot.keys()], sm = n <= 8 && nm.length <= 5; let mv = 0; V.forEach((v, i) => { if (v > V[mv]) mv = i; });
    push(0, ["Người tạo nổi tiếng nhất", "The most popular creator"], ["Độ nổi tiếng là <b>tổng lượt xem</b>. Với mỗi người đứng đầu, kèm theo video được xem nhiều nhất của họ.", "Popularity is the <b>total views</b>. For each top creator also give their most viewed video."], { u: n });
    push(0, answer.length === 1 ? [`Đó là ${answer[0][0]}`, `It is ${answer[0][0]}`] : [`Có ${num(answer.length)} người cùng đứng đầu`, `${numE(answer.length)} creators share the top`], [`Tổng <b>${num(top)}</b> lượt. Hoà lượt xem giữa hai video thì lấy <b>mã nhỏ hơn</b>.`, `<b>${numE(top)}</b> view${es(top)} in total. If two videos tie, take the <b>smaller id</b>.`], { u: n, win: true, tt: true });
    push(1, ["Chọn người có video đông nhất?", "Pick the owner of the top video?"], !W0.includes(P[mv]) ? [`Video ${I[mv]} có ${num(V[mv])} lượt, nhưng <b>${P[mv]}</b> chỉ có tổng ${num(tot.get(P[mv]))}, thua ${num(top)}.`, `Video ${I[mv]} has ${numE(V[mv])} views, yet <b>${P[mv]}</b> totals only ${numE(tot.get(P[mv]))}, below ${numE(top)}.`] : ["Một video đông chưa chắc tổng đã cao. Còn quét lại cả danh sách cho từng người thì <b>O(n²)</b>.", "One big video need not mean a big total. And rescanning the list per creator is <b>O(n²)</b>."], { u: n, tt: true, mv: W0.includes(P[mv]) ? null : mv });
    push(2, ["Hai câu hỏi cho mỗi người", "Two questions per creator"], ["Tổng là bao nhiêu? Video nào nhất? Cả hai đều <b>cập nhật được ngay</b> khi gặp từng video.", "What is the total? Which video is best? Both can be <b>updated on the spot</b>."], { u: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${t.p}: thêm video ${t.i < n ? I[t.i] : ""}, ${num(V[t.i])} lượt`, `${t.p}: video ${I[t.i]}, ${numE(V[t.i])} view${es(V[t.i])}`], [`Tổng ${num(t.s)}. ${t.first ? "Video đầu tiên nên tạm là nhất." : t.up ? (t.tie ? "Hoà lượt xem, mã này <b>nhỏ hơn</b> nên thay." : "Nhiều lượt hơn: <b>thành nhất</b>.") : t.tie ? "Hoà nhưng mã lớn hơn, giữ video cũ." : "Ít lượt hơn, giữ video cũ."}`, `Total ${numE(t.s)}. ${t.first ? "The first video, so best for now." : t.up ? (t.tie ? "A tie, but this id is <b>smaller</b>: replace." : "More views: <b>new best</b>.") : t.tie ? "A tie, but the id is larger: keep the old one." : "Fewer views: keep the old one."}`], { u: t.i + 1, cur: t.i, B: t.B, tt: true, lines: [1, 2, 3] })); else push(2, ["Đi một lượt qua danh sách", "One pass over the list"], ["Cập nhật tổng và video nhất.", "Update the total and the best video."], { lines: [1, 2, 3] });
    push(2, ["Lọc những người có tổng cao nhất", "Keep those with the top total"], [`Tổng cao nhất là <b>${num(top)}</b>.`, `The top total is <b>${numE(top)}</b>.`], { u: n, win: true, tt: true, B: [...bs.values()].slice(0, 20), lines: [4, 5] });
    end([answer.length <= 3 ? `Kết quả: <b>${answer.map((a) => a.join(" – ")).join(", ")}</b>.` : `Có ${num(answer.length)} người đứng đầu.`, answer.length <= 3 ? `Result: <b>${answer.map((a) => a.join(" – ")).join(", ")}</b>.` : `${numE(answer.length)} creators share the top.`], ["Một lượt với hai bảng băm: <b>O(n)</b>.", "One pass with two hash tables: <b>O(n)</b>."], ["Hỏi theo từng nhóm? <b>Bảng băm theo nhóm</b>, cập nhật dần.", "Questions per group? A <b>hash table keyed by group</b>, updated as you go."], { u: n, win: true, tt: true, B: [...bs.values()].slice(0, 20), lines: [5] });
    return { answer, steps, P0: sm ? P : [], I0: sm ? I : [], V0: sm ? V : [], nm: sm ? nm : [], W0: sm ? W0 : [], sm, a0: answer.length <= 3 ? answer.map((a) => a.join(": ")).join(", ") : String(answer.length), answer };
  },

  draw(st, g, { P0, I0, V0, nm, W0, sm, a0, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều video để vẽ)", "(too many videos to draw)"]); else { const h = 36, mc = Math.max(...nm.map((p) => P0.filter((q) => q === p).length)), ln = Math.max(...nm.map((s) => s.length)) * 8 + 10, bw = Math.min(66, (W - ln - 46) / mc), B = st.B || [], y0 = y + 26; g.text("tl", W - 22, y0 - 20, ["tổng", "total"], { size: 12, c: "soft" }); g.text("tv", ln + 34, y0 - 20, ["mã: lượt", "id: views"], { size: 12, c: "soft" }); nm.forEach((p, i) => { const cy = y0 + 4 + i * h, win = st.win && W0.includes(p), idx = P0.map((_, q) => q).filter((q) => P0[q] === p && q < st.u); if (win) g.box("wb" + i, W / 2, cy, W - 4, h - 3, { c: "g2", fill: "none", on: true, layer: 0, r: 8 }); g.text("n" + i, ln / 2 + 2, cy, p, { size: 14, bold: true, c: win ? "g2" : idx.length ? "ink" : "soft" }); let sum = 0; idx.forEach((q, z) => { sum += V0[q]; const t = `${I0[q]}: ${V0[q]}`, on = q === st.cur, bb = B.includes(q); g.box("v" + q, ln + bw * (z + 0.5) + 2, cy, bw - 4, 25, { t, size: Math.min(13, ((bw - 8) / t.length) * 1.75), bold: true, r: 5, c: q === st.mv ? "red" : bb ? "g1" : "g0", fill: "tint", on: on || q === st.mv }); }); if (st.tt && idx.length) g.text("s" + i, W - 22, cy, String(sum), { size: 15, bold: true, c: win ? "g2" : "ink" }); }); y = y0 + nm.length * h - 8; if (st.B) note("lg", ["cam: video nhất của mỗi người", "orange: each creator's best video"], { size: 12.5 }); }
    if (st.done) ans(answer.length <= 3 ? a0 : [`${a0} người`, `${a0} creators`]);
    g.text("floor", 0, y, "");
  },
};
