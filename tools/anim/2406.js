const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2406, Divide Intervals Into Minimum Number of Groups. Take the intervals by their left end and give each one to a group that is already free. A new group opens only when every group is busy at that moment, so the count equals the largest pile-up at one point. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of intervals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, 10], [1, 4], [5, 7], [2, 6], [9, 11], [4, 8]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[5, 10], [6, 8], [1, 5], [2, 3], [1, 10]]] },
    ex1: { name: ["Chạm đầu mút cũng là giao", "Touching counts as overlap"], input: [[[1, 5], [5, 9]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 7), () => { const a = r(1, 12); return [a, a + r(0, 5)]; })];
  },
  code: [
    ["sắp xếp các đoạn theo đầu trái", "sort the intervals by left end"],
    ["heap = rỗng          (điểm kết thúc của từng nhóm,   sớm nhất ở đỉnh)", "heap = empty          (last end of each group,   earliest on top)"],
    ["với mỗi đoạn [l, r]:", "for each interval [l, r]:"],
    ["    đỉnh heap < l:   nhóm đó đã rảnh,   lấy đỉnh ra", "    top < l:   that group is free,   pop it"],
    ["    không thì:   mở nhóm mới", "    otherwise:   open a new group"],
    ["    đưa r vào heap", "    push r"],
    ["trả về số nhóm          (kích thước heap)", "return the number of groups          (size of the heap)"],
  ],

  record([L0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = L0.map((q, i) => [...q, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), n = L.length, S = [...L0.map((q) => q[0])].sort((a, b) => a - b), N0 = [...L0.map((q) => q[1])].sort((a, b) => a - b); let answer = 0, j = 0; for (const s of S) if (N0[j] < s) j++; else answer++; const lo = S[0], hi = N0[n - 1], sm = n <= 8 && hi - lo <= 40, T = [], G = [], ln = {}; if (sm) L.forEach(([l, z, id]) => { let b = -1; G.forEach((e, g0) => { if (e < l && (b < 0 || e < G[b])) b = g0; }); const nw = b < 0, pe = nw ? Math.min(...G) : G[b]; if (nw) { b = G.length; G.push(z); } else G[b] = z; ln[id] = b; T.push({ id, l, z, b, nw, pe, ln: { ...ln }, c: G.length }); }); let bx = lo, bc = 0; if (sm) for (let x = lo; x <= hi; x++) { const c = L0.filter((q) => q[0] <= x && x <= q[1]).length; if (c > bc) { bc = c; bx = x; } }
    push(0, ["Xếp các đoạn vào ít nhóm nhất", "Put the intervals into few groups"], ["Trong một nhóm <b>không có hai đoạn giao nhau</b>. Chạm nhau ở đầu mút cũng tính là giao.", "Inside a group <b>no two may overlap</b>. Touching at an end counts as overlapping."], { ln: {} });
    push(0, [`Cần ${num(answer)} nhóm`, `${numE(answer)} group${es(answer)} needed`], sm ? ["Mỗi màu là một nhóm.", "Each colour is one group."] : ["Bằng số đoạn chồng lên nhau nhiều nhất tại một điểm.", "Equal to the largest number overlapping at one point."], { ln });
    push(1, ["Thử từng nhóm cho mỗi đoạn?", "Check every group for every interval?"], ["Có thể tới 100.000 đoạn và 100.000 nhóm: <b>O(n²)</b>.", "Up to 100,000 intervals and 100,000 groups: <b>O(n²)</b>."], { ln: {} });
    push(2, ["Không thể ít hơn số đoạn chồng nhau", "Never fewer than the pile-up"], sm ? [`Tại điểm ${bx} có <b>${bc}</b> đoạn cùng phủ, chúng phải nằm ở ${bc} nhóm khác nhau.`, `Point ${bx} is covered by <b>${bc}</b> interval${es(bc)}, which need ${bc} different group${es(bc)}.`] : ["Các đoạn cùng phủ một điểm phải nằm ở các nhóm khác nhau.", "Intervals covering one point need different groups."], { ln: {}, at: sm ? bx : null });
    push(2, ["Xét theo đầu trái, dùng lại nhóm rảnh", "By left end, reuse a free group"], ["Chỉ cần nhìn nhóm <b>kết thúc sớm nhất</b>. Nó chưa xong thì nhóm nào cũng đang bận.", "Look only at the group that <b>ends earliest</b>. If it is not over, all groups are busy."], { ln: {}, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.nw ? [`[${t.l}, ${t.z}]: mở nhóm ${t.b + 1}`, `[${t.l}, ${t.z}]: open group ${t.b + 1}`] : [`[${t.l}, ${t.z}]: vào nhóm ${t.b + 1}`, `[${t.l}, ${t.z}]: into group ${t.b + 1}`], t.nw ? (t.c === 1 ? ["Chưa có nhóm nào.", "There is no group yet."] : [`Nhóm xong sớm nhất kết thúc ở ${t.pe}, <b>chưa trước ${t.l}</b>.`, `The earliest group ends at ${t.pe}, <b>not before ${t.l}</b>.`]) : [`Nhóm này đã xong ở ${t.pe}, <b>trước ${t.l}</b>.`, `That group ended at ${t.pe}, <b>before ${t.l}</b>.`], { ln: t.ln, cur: t.id, at: t.l, lines: t.nw ? [2, 4, 5] : [2, 3, 5] })); else push(2, ["Xếp lần lượt từng đoạn", "Place them one by one"], ["Mở nhóm mới chỉ khi mọi nhóm đang bận.", "A new group opens only when all are busy."], { lines: [2, 3, 4, 5] });
    end([`Cần ít nhất <b>${num(answer)}</b> nhóm.`, `At least <b>${numE(answer)}</b> group${es(answer)}.`], ["Sắp xếp và heap: <b>O(n log n)</b>.", "Sorting and a heap: <b>O(n log n)</b>."], ["Bài phòng họp: số nhóm = <b>độ chồng lớn nhất</b> tại một điểm.", "The meeting-room problem: groups = <b>largest pile-up</b> at one point."], { ln, lines: [6] });
    return { answer, steps, L0: sm ? L0 : [], n, lo, hi, sm, gs: answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { L0, n, lo, hi, sm, gs, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều đoạn để vẽ)", "(too many intervals to draw)"]); else { const h = 25, x0 = 40, x1 = W - 14, u = (x1 - x0) / (hi - lo + 1), X = (v) => x0 + (v - lo) * u, kd = ["g0", "g1", "g3", "g4", "g2", "red", "soft", "ink"], left = L0.map((_, i) => i).filter((i) => st.ln[i] == null), any = left.length < n || st.cur != null, rows = any ? gs : 0, y0 = y + 14, base = y0 + rows * h, tot = base + (any ? 8 : 0) + left.length * h; for (let i = 0; i < rows; i++) { g.text("g" + i, 18, y0 + i * h, ["n" + (i + 1), "g" + (i + 1)], { size: 13, bold: true, c: kd[i % 8] }); g.line("gl" + i, x0, y0 + (i + 0.5) * h, x1, y0 + (i + 0.5) * h, { c: "line", w: 1 }); } if (st.at != null) g.line("at", X(st.at) + u / 2, y0 - 13, X(st.at) + u / 2, y0 + (any ? Math.max(n, gs + left.length) : n) * h - 4, { c: "g1", w: 2, dash: true }); L0.forEach((q, i) => { const b = st.ln[i], cy = b != null ? y0 + b * h : base + (any ? 8 : 0) + left.indexOf(i) * h, w = (q[1] - q[0] + 1) * u, t = `${q[0]}–${q[1]}`; g.box("v" + i, X(q[0]) + w / 2, cy, w - 3, h - 6, { t: w > t.length * 7 + 6 ? t : w > 14 && q[0] === q[1] && String(q[0]).length * 7 + 4 < w ? String(q[0]) : "", size: 12.5, bold: true, r: 5, c: b != null ? kd[b % 8] : "soft", fill: "tint", on: i === st.cur }); }); y = y0 + (any ? Math.max(n, gs + left.length) : n) * h + 8; const ty = y + 4; const stp = Math.max(1, Math.ceil((hi - lo + 1) / 14)); for (let v = lo; v <= hi; v += stp) g.text("t" + v, X(v) + u / 2, ty, String(v), { size: 12, c: "soft" }); y = ty + 12; }
    if (st.done) ans([`${out} nhóm`, `${outE} group${gs === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
