const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1625, Lexicographically Smallest String After Applying Operations. Guessing a clever order of moves is risky. But there are only a few strings you can ever reach, so visit them all in waves, never twice, and keep the smallest. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings, a and b.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["5746", 2, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["5525", 9, 2] },
    ex1: { name: ["Xoay lẻ: chữ số nào cũng cộng được", "Odd rotation: every digit can change"], input: ["74", 5, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(1, 3); return [arr(n, () => r(0, 9)).join(""), r(1, 9), r(1, n - 1)];
  },
  code: [
    ["đã gặp = {s},     hàng đợi = [s],     tốt nhất = s", "seen = {s},     queue = [s],     best = s"],
    ["lặp tới khi hàng đợi rỗng:     lấy x ra", "until the queue is empty:     take x"],
    ["    x nhỏ hơn tốt nhất → tốt nhất = x", "    x smaller than best → best = x"],
    ["    p = x sau khi cộng a ở các vị trí lẻ     (qua 9 thì về 0)", "    p = x with a added at odd positions     (past 9, back to 0)"],
    ["    q = x xoay phải b chỗ", "    q = x rotated right by b"],
    ["    p, q chưa gặp thì cho vào hàng đợi", "    add p and q to the queue if not seen"],
    ["trả về tốt nhất", "return best"],
  ],

  record([s, a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, add = (x) => [...x].map((c, i) => (i % 2 ? (+c + a) % 10 : c)).join(""), rot = (x) => x.slice(n - b) + x.slice(0, n - b), W = [[s]], seen = new Set([s]); let answer = s, tot = 1; for (;;) { const nx = []; for (const x of W[W.length - 1]) for (const z of [add(x), rot(x)]) if (!seen.has(z)) { seen.add(z); nx.push(z); tot++; if (z < answer) answer = z; } if (!nx.length) break; W.push(nx); } let hc = s; for (;;) { const z = [add(hc), rot(hc)].sort()[0]; if (z < hc) hc = z; else break; } const sm = n <= 6 && tot <= 24, L = sm ? W.flat() : [], bs = []; if (sm) { let m = s; W.forEach((w) => { w.forEach((z) => { if (z < m) m = z; }); bs.push(m); }); } const cut = (x) => (n <= 20 ? x : x.slice(0, 20) + "…"), ends = []; let e0 = 0; W.forEach((w) => { e0 += w.length; ends.push(e0); });
    push(0, ["Hai phép, làm bao nhiêu lần cũng được", "Two moves, as often as you like"], [`Cộng <b>${a}</b> vào mọi chữ số ở <b>vị trí lẻ</b> (qua 9 thì về 0), hoặc <b>xoay phải ${b}</b> chỗ. Tìm chuỗi nhỏ nhất theo từ điển.`, `Add <b>${a}</b> to every digit at an <b>odd position</b> (past 9, back to 0), or <b>rotate right by ${b}</b>. Find the smallest string in dictionary order.`], { w: s, k: 0 });
    push(0, [`Nhỏ nhất: ${cut(answer)}`, `The smallest: ${cut(answer)}`], answer === s ? ["Chuỗi ban đầu đã nhỏ nhất.", "The starting string is already the smallest."] : [`Bắt đầu từ ${cut(s)}.`, `Starting from ${cut(s)}.`], { w: answer, k: 0, ok: true });
    push(1, ["Chỉ làm khi chuỗi nhỏ đi?", "Only move when it gets smaller?"], hc !== answer ? [`Mắc kẹt ở <b>${cut(hc)}</b>: phép nào cũng làm nó lớn lên. Có lúc phải <b>đi lên trước</b> rồi mới xuống được.`, `Stuck at <b>${cut(hc)}</b>: either move makes it larger. Sometimes you must <b>go up first</b>.`] : ["Có thể mắc kẹt: nhiều khi phải <b>đi lên trước</b> rồi mới xuống thấp hơn được.", "You may get stuck: often you must <b>go up first</b> to get lower later."], { w: hc, k: 0, bad: hc !== answer });
    push(2, ["Có bao nhiêu chuỗi tới được?", "How many strings can be reached?"], ["Cộng 10 lần là về như cũ, xoay cũng chỉ có ít kiểu. Nhiều nhất cỡ <b>100 × n</b> chuỗi, nên <b>thăm hết</b> là được.", "Ten additions bring it back, and there are few rotations. At most about <b>100 × n</b> strings, so just <b>visit them all</b>."], { w: s, k: sm ? 1 : 0, lines: [0] });
    if (sm) W.forEach((w, i) => { if (i) push(2, [`Đợt ${i}: thêm ${w.length} chuỗi`, `Wave ${i}: ${w.length} new`], [`${bs[i] !== bs[i - 1] ? `Nhỏ nhất giờ là <b>${bs[i]}</b>.` : `Nhỏ nhất vẫn là ${bs[i]}.`} Chuỗi đã gặp thì bỏ qua.`, `${bs[i] !== bs[i - 1] ? `The smallest is now <b>${bs[i]}</b>.` : `The smallest is still ${bs[i]}.`} Seen strings are skipped.`], { w: bs[i], k: ends[i], f: ends[i - 1], ok: true, lines: [1, 2, 3, 4, 5] }); }); else push(2, ["Loang từ chuỗi đầu", "Spread from the first string"], [`Gặp tất cả ${num(tot)} chuỗi.`, `${numE(tot)} strings in all.`], { w: answer, k: 0, lines: [1, 2, 3, 4, 5] });
    end([`Trong ${num(tot)} chuỗi tới được, nhỏ nhất là <b>${cut(answer)}</b>.`, `Of ${numE(tot)} reachable string${es(tot)}, the smallest is <b>${cut(answer)}</b>.`], ["Cỡ 100n chuỗi, mỗi chuỗi n chữ số: <b>O(100 · n²)</b>.", "About 100n strings of n digits: <b>O(100 · n²)</b>."], ["Khó đoán chiến lược? <b>Đếm số trạng thái</b> trước. Nếu ít thì duyệt hết.", "Hard to guess a strategy? <b>Count the states</b> first. If few, visit them all."], { w: answer, k: L.length, ok: true, lines: [6] });
    return { answer, steps, n, L, ans1: cut(answer), sm, answer };
  },

  draw(st, g, { n, L, ans1, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 10) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(44, (W - 14) / n), y0 = y + 24; [...st.w].forEach((c, i) => { const odd = i % 2 === 1; g.box("w" + i, W / 2 + (i - (n - 1) / 2) * u, y0, u - 5, 40, { t: c, size: 21, bold: true, r: 7, c: st.bad ? "red" : st.ok ? "g2" : odd ? "g1" : "g0", fill: "tint", on: odd && !st.ok && !st.bad }); }); y = y0 + 30; if (sm && st.k) { const cw = Math.max(50, n * 9 + 14), cols = Math.min(L.length, Math.floor((W - 8) / cw), 6), y1 = y + 18; L.forEach((z, i) => { const sh = i < st.k, x = W / 2 + ((i % cols) - (cols - 1) / 2) * cw, yy = y1 + Math.floor(i / cols) * 32, bst = sh && z === st.w && st.ok, nw = st.f != null && i >= st.f && sh; g.box("s" + i, x, yy, cw - 6, 26, { t: sh ? z : "", size: 14.5, bold: bst, r: 6, c: bst ? "g2" : nw ? "g1" : sh ? "g0" : "line", fill: sh ? (bst ? "solid" : "tint") : "pane", dash: !sh, on: nw }); }); y = y1 + (Math.ceil(L.length / cols) - 1) * 32 + 20; } else if (!st.ok && !st.bad) note("lg", ["cam: vị trí lẻ (đếm từ 0)", "orange: odd positions (from 0)"], { size: 14 }); }
    if (st.done) ans(ans1);
    g.text("floor", 0, y, "");
  },
};
