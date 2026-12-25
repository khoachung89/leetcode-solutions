const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3639, Minimum Time to Activate String. Stars only appear, so the count of substrings with a star never drops: binary search the second. At one second, count the opposite, the substrings lying inside star-free blocks. Viewers play, pause, step or scrub, switch language, change speed and try random strings and orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["planets", [3, 0, 5, 1, 6, 2, 4], 22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cat", [0, 2, 1], 6] },
    ex1: { name: ["Không bao giờ đạt", "Never reached"], input: ["xy", [0, 1], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 8), o = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = r(0, i), t = o[i]; o[i] = o[j]; o[j] = t; } return [arr(n, () => "abcdefgh"[r(0, 7)]).join(""), o, r(2, n * (n + 1) / 2 + (r(0, 6) ? 0 : 2))];
  },
  code: [
    ["nếu n(n + 1) / 2 < k:   return −1", "if n(n + 1) / 2 < k:   return −1"],
    ["hợp lệ(t):", "valid(t):"],
    ["    đặt * ở order[0 … t],   chia chuỗi thành các khối không có *", "    put * at order[0 … t],   split into star-free blocks"],
    ["    return n(n + 1) / 2 − tổng L(L + 1) / 2 của từng khối dài L", "    return n(n + 1) / 2 − sum of L(L + 1) / 2 over blocks of length L"],
    ["lo = 0,   hi = n − 1", "lo = 0,   hi = n − 1"],
    ["khi lo < hi:   giữa = ⌊(lo + hi) / 2⌋", "while lo < hi:   mid = ⌊(lo + hi) / 2⌋"],
    ["    hợp lệ(giữa) ≥ k ?   hi = giữa   :   lo = giữa + 1", "    valid(mid) ≥ k ?   hi = mid   :   lo = mid + 1"],
    ["return lo", "return lo"],
  ],

  record([s, O, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, all = n * (n + 1) / 2, st = (t) => { const z = Array(n).fill(false); for (let i = 0; i <= t; i++) z[O[i]] = true; return z; }, blk = (t) => { const z = st(t), B = []; let a = -1; for (let i = 0; i <= n; i++) { if (i < n && !z[i]) { if (a < 0) a = i; } else if (a >= 0) { B.push([a, i - 1]); a = -1; } } return B; }, tri = (L) => L * (L + 1) / 2, val = (t) => all - blk(t).reduce((q, [a, b]) => q + tri(b - a + 1), 0); let lo = 0, hi = n - 1, answer = -1; const T = []; if (all >= k) { while (lo < hi) { const m = (lo + hi) >> 1, v = val(m), ok = v >= k; T.push({ m, v, ok, lo, hi, B: blk(m) }); if (ok) hi = m; else lo = m + 1; } answer = lo; } const seen = {};
    push(0, ["Mỗi giây thêm một dấu *", "One new * every second"], ["Vị trí lấy theo thứ tự cho trước. Đếm các chuỗi con <b>chứa ít nhất một *</b>.", "Positions follow the given order. Count substrings <b>with at least one *</b>."], { t: 0, od: true });
    push(0, [`Giây nào có đủ ${num(k)} chuỗi con?`, `When are there ${numE(k)} of them?`], answer < 0 ? [`Cả chuỗi chỉ có ${num(all)} chuỗi con, <b>không bao giờ</b> đủ.`, `There are only ${numE(all)} substrings in all: <b>never</b>.`] : [`Sớm nhất là giây <b>${num(answer)}</b>, đếm từ 0.`, `The earliest second is <b>${numE(answer)}</b>, counting from 0.`], { t: Math.max(answer, 0), od: true });
    push(1, ["Đếm lại sau mỗi giây?", "Recount every second?"], ["Mỗi giây đếm lại cả chuỗi: với n = 100.000 là <b>10 tỉ</b> bước.", "A full recount each second: <b>10 billion</b> steps for n = 100,000."], { t: 0, od: true });
    push(1, ["Chữ cái là gì có quan trọng không?", "Do the letters matter?"], ["Không. Chỉ <b>vị trí các dấu *</b> là đáng kể.", "No. Only <b>where the stars are</b> counts."], { t: 0, od: true });
    const t1 = Math.min(1, n - 1), B1 = blk(t1); push(2, ["Đếm phần ngược lại", "Count the opposite"], [`Chuỗi con không có * nằm gọn trong một khối không sao. Khối dài L có <b>L(L + 1) / 2</b> chuỗi con.`, `A star-free substring lies inside one star-free block. A block of length L has <b>L(L + 1) / 2</b>.`], { t: t1, B: B1, v: val(t1), lines: [1, 2, 3] });
    if (answer < 0) push(2, ["Kiểm tra tổng số trước", "Check the total first"], [`n(n + 1) / 2 = <b>${num(all)}</b> < ${num(k)}: trả về −1.`, `n(n + 1) / 2 = <b>${numE(all)}</b> < ${numE(k)}: return −1.`], { t: n - 1, B: [], v: all, lines: [0] });
    else { push(2, ["Dấu * chỉ thêm, không mất", "Stars never go away"], ["Số đếm được <b>không bao giờ giảm</b>. Vậy tìm nhị phân trên giây.", "The count <b>never drops</b>, so binary search over the seconds."], { t: null, lo: 0, hi: n - 1, seen: {}, lines: [4, 5] }); T.forEach((q) => { seen[q.m] = [q.v, q.ok]; push(2, [`Thử giây ${num(q.m)}: ${num(q.v)} chuỗi con`, `Try second ${numE(q.m)}: ${numE(q.v)} substrings`], q.ok ? [`${num(q.v)} ≥ ${num(k)}: đủ rồi, tìm <b>sớm hơn</b>.`, `${numE(q.v)} ≥ ${numE(k)}: enough, look <b>earlier</b>.`] : [`${num(q.v)} < ${num(k)}: chưa đủ, tìm <b>muộn hơn</b>.`, `${numE(q.v)} < ${numE(k)}: not enough, look <b>later</b>.`], { t: q.m, B: q.B, v: q.v, lo: q.lo, hi: q.hi, m: q.m, seen: { ...seen }, lines: [5, 6, 2, 3] }); }); }
    end(answer < 0 ? ["Không bao giờ đủ: <b>−1</b>.", "Never enough: <b>−1</b>."] : [`Sớm nhất: giây <b>${num(answer)}</b>.`, `The earliest second: <b>${numE(answer)}</b>.`], ["log n lần thử, mỗi lần đếm một lượt: <b>O(n log n)</b>.", "log n tries, one pass each: <b>O(n log n)</b>."], ["Hỏi <b>sớm nhất</b> trên một đại lượng chỉ tăng? Tìm kiếm nhị phân trên đáp án.", "Asked for the <b>earliest</b> moment of a growing quantity? Binary search the answer."], answer < 0 ? { t: n - 1, B: [], v: all, lines: [0] } : { t: answer, B: blk(answer), v: val(answer), lo: answer, hi: answer, seen, lines: [7] });
    return { answer, steps, s, O, k, n, all };
  },

  draw(st, g, { s, O, k, n, all, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mc = 46, S = new Set(st.t == null ? [] : O.slice(0, st.t + 1)), q = cells("s", [...s].map((c, i) => (S.has(i) ? "∗" : c)), (v, i) => (S.has(i) ? (O[st.t] === i ? "g1!" : "g1") : st.B ? "g0" : ""), { max: mc, h: 42, size: 19, idx: !st.B }); const c1 = Math.min(mc, (W - 10) / n);
    if (st.B) { const yy = y + 4; st.B.forEach(([a, b]) => { const L = b - a + 1; g.line("bl" + a, q.X(a) - c1 / 2 + 4, yy, q.X(b) + c1 / 2 - 4, yy, { c: "g0", w: 3 }); g.text("bt" + a, (q.X(a) + q.X(b)) / 2, yy + 14, L * (L + 1) / 2, { size: 15, bold: true, c: "g0" }); }); y = yy + 28; const F = st.B.reduce((z, [a, b]) => z + (b - a + 1) * (b - a + 2) / 2, 0); note("f", [`có *: ${all} − ${F} = ${st.v}`, `with *: ${all} − ${F} = ${st.v}`], { size: 16, bold: true, c: "ink" }); }
    if (st.od) { y += 4; note("on", [`thứ tự đặt dấu *, giây ${st.t}`, `order of the stars, second ${st.t}`], { size: 13 }); cells("o", O, (v, i) => (i === st.t ? "g1!" : i < st.t ? "g1" : ""), { max: mc, h: 32, size: 15 }); }
    if (st.seen) { y += 4; note("tn", [`mỗi giây: số chuỗi con có * (cần ${k})`, `each second: substrings with * (need ${k})`], { size: 13 }); cells("t", O.map((_, i) => (st.seen[i] ? st.seen[i][0] : "")), (v, i) => (i === st.m ? (st.seen[i][1] ? "g2!" : "red!") : st.done && i === answer ? "g2!" : i < st.lo || i > st.hi ? "-" : st.seen[i] ? "g2" : ""), { max: mc, h: 32, size: 15 }); }
    if (st.done) ans(answer < 0 ? "−1" : [`giây ${answer}`, `second ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
