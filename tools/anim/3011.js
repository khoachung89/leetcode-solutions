const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3011, Find if Array Can Be Sorted. A number can never pass a neighbor with a different count of ones, so the array splits into fixed groups. Inside a group any order is possible; so each group just has to start no lower than the last one ends. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 2, 6, 5, 13, 7, 11]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 4, 2, 30, 15]] },
    ex1: { name: ["Bị kẹt vì ranh giới nhóm", "Stuck at a group border"], input: [[3, 16, 8, 4, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = []; let b = 1; for (let i = r(4, 8); i > 0; i--) { if (r(1, 3) === 1) b++; const L = [[1, 2, 4, 8], [3, 5, 6, 9], [7, 11, 13, 14], [15, 23]][Math.min(b, 4) - 1]; o.push(L[r(0, L.length - 1)] + (r(1, 9) === 1 ? 16 : 0)); } return [o];
  },
  code: [
    ["lớn nhất nhóm trước = 0", "max of previous group = 0"],
    ["với mỗi nhóm số đứng liền nhau có cùng số bit 1:", "for each run of neighbors with equally many 1 bits:"],
    ["    nhỏ nhất của nhóm < lớn nhất nhóm trước:   trả về sai", "    min of the group < max of the previous one:   return false"],
    ["    lớn nhất nhóm trước = lớn nhất của nhóm", "    max of previous group = max of the group"],
    ["trả về đúng", "return true"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12, bc = (v) => v.toString(2).replaceAll("0", "").length, Q = []; for (let i = 0; i < n; i++) { const b = bc(A[i]); if (!Q.length || Q.at(-1).b !== b) Q.push({ a: i, e: i, b, lo: A[i], hi: A[i] }); else { const q = Q.at(-1); q.e = i; q.lo = Math.min(q.lo, A[i]); q.hi = Math.max(q.hi, A[i]); } } let bad = -1; for (let i = 1; i < Q.length && bad < 0; i++) if (Q[i].lo < Q[i - 1].hi) bad = i; const answer = bad < 0; const srt = []; Q.forEach((q) => srt.push(...A.slice(q.a, q.e + 1).sort((a, b) => a - b))); const gi = []; Q.forEach((q, i) => { for (let j = q.a; j <= q.e; j++) gi.push(i); });
    push(0, ["Chỉ đổi chỗ hai số cùng số bit 1", "Swap only with equally many 1 bits"], ["Hai số phải <b>đứng cạnh nhau</b> và có cùng số bit 1. Có xếp tăng dần được không?", "The two must be <b>neighbors</b> with the same number of 1 bits. Can the array be sorted?"], {});
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Hàng dưới là kết quả sau khi đổi chỗ.", "The lower row shows the result after swapping."] : [`Số <b>${Q[bad].lo}</b> không thể vượt qua <b>${Q[bad - 1].hi}</b>.`, `<b>${Q[bad].lo}</b> can never get past <b>${Q[bad - 1].hi}</b>.`], { B: true, S: true, bd: bad });
    push(1, ["Mô phỏng sắp xếp nổi bọt?", "Simulate bubble sort?"], ["Chạy được nhưng <b>O(n²)</b>, và không cho thấy vì sao.", "It works but takes <b>O(n²)</b> and hides the reason."], {});
    push(2, ["Ranh giới không ai vượt được", "Nobody crosses a border"], [`Hàng xóm khác số bit 1 thì <b>chặn mãi mãi</b>. Dãy chia thành <b>${num(Q.length)}</b> nhóm cố định.`, `A neighbor with another count <b>blocks forever</b>. The array splits into <b>${numE(Q.length)}</b> fixed group${es(Q.length)}.`], { B: true, lines: [0, 1] });
    Q.slice(0, sm ? (bad < 0 ? Q.length : bad + 1) : 0).forEach((q, i) => push(2, [`Nhóm ${i + 1}: từ ${q.lo} đến ${q.hi}`, `Group ${i + 1}: from ${q.lo} to ${q.hi}`], i === 0 ? ["Trong nhóm đổi chỗ thoải mái, nên <b>xếp được</b>. Nhớ số lớn nhất.", "Inside a group swaps are free, so it <b>can be sorted</b>. Keep its maximum."] : i === bad ? [`Nhỏ nhất <b>${q.lo}</b> < ${Q[i - 1].hi} của nhóm trước: <b>không xếp được</b>.`, `Its minimum <b>${q.lo}</b> < ${Q[i - 1].hi} of the previous group: <b>impossible</b>.`] : [`Nhỏ nhất <b>${q.lo}</b> ≥ ${Q[i - 1].hi} của nhóm trước: nối tiếp được.`, `Its minimum <b>${q.lo}</b> ≥ ${Q[i - 1].hi} of the previous group: it follows on.`], { B: true, S: true, gr: i, bd: i === bad ? i : -1, up: i, lines: i === bad ? [1, 2] : [1, 2, 3] })); if (!sm) push(2, ["So từng nhóm với nhóm trước", "Compare each group with the last"], ["Chỉ cần nhớ số lớn nhất của nhóm trước.", "Only the previous maximum is kept."], { lines: [1, 2, 3] });
    end(answer ? ["<b>Đúng</b>: xếp tăng dần được.", "<b>True</b>: it can be sorted."] : ["<b>Sai</b>: không xếp được.", "<b>False</b>: it cannot be sorted."], ["Mỗi số xét một lần: <b>O(n)</b>.", "Each number is seen once: <b>O(n)</b>."], ["Bài đổi chỗ có luật? Tìm thứ <b>không bao giờ vượt qua nhau</b>.", "Swaps with rules? Find what can <b>never pass each other</b>."], { B: true, S: true, bd: bad, lines: answer ? [4] : [2] });
    return { answer, steps, A, sm, gi, srt, Q, bad, answer, bn: A.map((v) => v.toString(2)), cb: A.map(bc) };
  },

  draw(st, g, { A, sm, gi, srt, Q, bad, answer, bn, cb }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], cl = (i) => co[gi[i] % 4], f = (i) => (!st.B ? "" : st.gr != null ? (gi[i] === st.gr ? cl(i) + "!" : gi[i] > st.gr ? "-" : cl(i)) : cl(i)); cells("a", A, (_, i) => f(i), { idx: false, max: 48 }); note("bn", ["viết nhị phân, và số bit 1:", "in binary, and the count of 1 bits:"], { size: 13 }); cells("q", bn, (_, i) => (st.B ? f(i) : ""), { idx: false, max: 48, h: 24, size: 13 }); cells("c", cb, (_, i) => (st.B ? f(i) : ""), { idx: false, max: 48, h: 26, size: 15 }); if (st.S) { note("sn", ["sau khi xếp trong từng nhóm:", "after sorting inside each group:"], { size: 13 }); cells("s", srt.map((v, i) => (st.up != null && gi[i] > st.up ? "" : v)), (v, i) => (v === "" ? "~" : bad >= 0 && st.bd === bad && ((gi[i] === bad && i === Q[bad].a) || (gi[i] === bad - 1 && i === Q[bad].a - 1)) ? "red#" : cl(i)), { idx: false, max: 48 }); } }
    if (st.done) ans(answer ? ["đúng", "true"] : ["sai", "false"]);
    g.text("floor", 0, y, "");
  },
};
