const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1834, Single-Threaded CPU. Sort by arrival to know who is waiting, and keep the waiting tasks in a heap ordered by length. The clock jumps to the next finish or, when nobody waits, to the next arrival. Viewers play, pause, step or scrub, switch language, change speed and try random tasks with arrival and length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 4], [2, 5], [3, 1], [4, 2], [15, 2], [14, 3]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 4], [3, 2], [4, 1]]] },
    ex1: { name: ["Đến cùng lúc", "All arrive together"], input: [[[7, 10], [7, 12], [7, 5], [7, 4], [7, 2]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => [r(1, 10), r(1, 4)])];
  },
  code: [
    ["xếp việc theo giờ đến,     chờ = hàng đợi ưu tiên rỗng          (theo độ dài, số thứ tự)", "sort tasks by arrival,     waiting = empty heap          (by length, index)"],
    ["khi còn việc:", "while tasks remain:"],
    ["    chờ rỗng:     giờ nhảy tới lúc việc kế tiếp đến", "    waiting is empty:     time jumps to the next arrival"],
    ["    mọi việc đã đến:     cho vào chờ", "    every task that has arrived:     add to waiting"],
    ["    lấy việc ngắn nhất trong chờ,     chạy trọn vẹn,     giờ + độ dài", "    take the shortest waiting,     run it to the end,     time + length"],
    ["trả về thứ tự chạy", "return the order"],
  ],

  record([K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = K.length, O = K.map((_, i) => i).sort((a, b) => K[a][0] - K[b][0] || a - b), answer = [], T = [], H = []; const lt = (a, b) => K[a][1] < K[b][1] || (K[a][1] === K[b][1] && a < b), ph = (x) => { H.push(x); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (lt(H[i], H[p])) { [H[i], H[p]] = [H[p], H[i]]; i = p; } else break; } }, pp = () => { const r = H[0], z = H.pop(); if (H.length) { H[0] = z; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < H.length && lt(H[c], H[m])) m = c; if (m === i) break; [H[i], H[m]] = [H[m], H[i]]; i = m; } } return r; }; let t = 0, j = 0; while (answer.length < n) { let idle = false; if (!H.length && t < K[O[j]][0]) { idle = t > 0; t = K[O[j]][0]; } while (j < n && K[O[j]][0] <= t) ph(O[j++]); const W = n <= 8 ? H.slice().sort((a, b) => (lt(a, b) ? -1 : 1)) : [], x = pp(); if (n <= 8) T.push({ x, s: t, e: t + K[x][1], W, idle }); t += K[x][1]; answer.push(x); } const lo = Math.min(...K.map((k) => k[0])), sm = n <= 7 && t - lo <= 40, ff = O.join(",") !== answer.join(",");
    push(0, ["CPU chọn việc ngắn nhất đang chờ", "The CPU takes the shortest waiting task"], ["Mỗi việc có <b>giờ đến</b> và <b>độ dài</b>. Khi rảnh, CPU chạy trọn vẹn việc ngắn nhất đã đến (bằng nhau thì số nhỏ hơn). Thứ tự chạy là gì?", "Each task has <b>an arrival time</b> and <b>a length</b>. When free, the CPU runs the shortest one that has arrived (tie: smaller index). What is the order?"], { k: 0 });
    push(0, ["Thứ tự chạy", "The running order"], [n <= 10 ? `Lần lượt: ${answer.join(", ")}.` : `Có ${num(n)} việc.`, n <= 10 ? `In order: ${answer.join(", ")}.` : `There are ${numE(n)} tasks.`], { k: n });
    push(1, ["Chạy theo thứ tự đến?", "Run them in order of arrival?"], ff ? [n <= 10 ? `Sẽ là ${O.join(", ")}, sai: trong lúc CPU bận, <b>việc ngắn hơn đã đến</b> và được ưu tiên.` : "Sai: trong lúc CPU bận, <b>việc ngắn hơn đã đến</b> và được ưu tiên.", n <= 10 ? `That would be ${O.join(", ")}, which is wrong: while the CPU was busy, <b>shorter ones arrived</b> and go first.` : "Wrong: while the CPU was busy, <b>shorter ones arrived</b> and go first."] : ["Ở đây trùng nhau, nhưng trong lúc CPU bận thì <b>việc ngắn hơn có thể đến</b> và được ưu tiên.", "Same here, but while the CPU is busy <b>a shorter one may arrive</b> and go first."], { k: 0 });
    push(2, ["Hai câu hỏi", "Two questions"], ["Việc nào <b>đã đến</b>? Sắp xếp theo giờ đến và nhả dần. Việc nào <b>ngắn nhất</b>? Hàng đợi ưu tiên theo (độ dài, số thứ tự).", "Which <b>have arrived</b>? Sort by arrival and release them one by one. Which is <b>shortest</b>? A heap by (length, index)."], { k: 0, lines: [0] });
    if (sm) T.forEach((x, q) => push(2, x.idle ? [`Chờ tới giờ ${x.s}, chạy việc ${x.x}`, `Idle until ${x.s}, run task ${x.x}`] : [`Giờ ${x.s}: chạy việc ${x.x}`, `Time ${x.s}: run task ${x.x}`], x.W.length > 1 ? [`Đang chờ: ${x.W.map((i) => `${i} (dài ${K[i][1]})`).join(", ")}. Ngắn nhất là <b>${x.x}</b>.`, `Waiting: ${x.W.map((i) => `${i} (length ${K[i][1]})`).join(", ")}. The shortest is <b>${x.x}</b>.`] : [x.idle ? "Không có việc nào chờ nên <b>nhảy thẳng</b> tới giờ đến kế tiếp." : `Chỉ có việc ${x.x} đang chờ.`, x.idle ? "Nothing waits, so <b>jump straight</b> to the next arrival." : `Only task ${x.x} is waiting.`], { k: q + 1, now: x.s, x: x.x, W: x.W.filter((i) => i !== x.x), lines: x.idle || !q ? [2, 3, 4] : [3, 4] })); else push(2, ["Nhảy theo sự kiện", "Jump from event to event"], ["Mỗi việc vào và ra hàng đợi một lần.", "Each task enters and leaves the heap once."], { k: n, lines: [1, 2, 3, 4] });
    end([n <= 10 ? `Thứ tự chạy: <b>${answer.join(", ")}</b>.` : "Đã xếp xong thứ tự chạy.", n <= 10 ? `The order: <b>${answer.join(", ")}</b>.` : "The order is ready."], ["Sắp xếp và hàng đợi ưu tiên: <b>O(n log n)</b>.", "Sorting and the heap: <b>O(n log n)</b>."], ["Đồng hồ chỉ cần nhảy tới <b>lúc có chuyện xảy ra</b>, không đi từng giây.", "The clock only needs to jump to <b>when something happens</b>."], { k: n, lines: [5] });
    return { answer, steps, K: sm ? K : [], n, sm, X: sm ? T.map((x) => [x.x, x.s, x.e]) : [], lo, hi: t, sa: n <= 10 ? answer.join(", ") : "✓", answer };
  },

  draw(st, g, { K, n, sm, X, lo, hi, sa }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều việc để vẽ)", "(too many tasks to draw)"]); else { const x0 = 64, Q = (t) => x0 + ((t - lo) / (hi - lo)) * (W - x0 - 16), rh = 30, y0 = y + 6, ran = {}; X.slice(0, st.k).forEach(([x, s, e]) => { ran[x] = [s, e]; }); K.forEach(([a, d], i) => { const Yi = y0 + (i + 0.5) * rh, z = ran[i], now = st.x === i; g.text("n" + i, 30, Yi, [`việc ${i}`, `task ${i}`], { size: 13, bold: true, c: now ? "g1" : "soft" }); g.line("h" + i, x0, y0 + (i + 1) * rh, W - 14, y0 + (i + 1) * rh, { c: "line", w: 1 }); if (z && z[0] > a) g.line("w" + i, Q(a), Yi, Q(z[0]), Yi, { c: "soft", w: 2, dash: true }); const s = z ? z[0] : a, e = z ? z[1] : a + d, wd = Q(Math.min(e, hi)) - Q(s); g.box("b" + i, Q(s) + wd / 2, Yi, wd - 1.5, rh - 9, { t: wd > 15 ? String(d) : "", size: 14, bold: true, r: 4, c: z ? (now ? "g1" : "g2") : "g0", fill: z ? "tint" : "pane", on: now, dash: !z }); g.box("a" + i, Q(a), Yi, 7, 7, { t: "", r: 3.5, c: "g3", fill: "solid", layer: 2 }); }); const yb = y0 + n * rh, sp = hi - lo > 24 ? 5 : hi - lo > 12 ? 2 : 1; for (let t = lo; t <= hi; t += sp) g.text("t" + t, Q(t), yb + 12, String(t), { size: 12, c: st.now === t ? "g1" : "soft", bold: st.now === t }); if (st.now != null) g.line("now", Q(st.now), y0 - 2, Q(st.now), yb, { c: "g1", w: 2, dash: true, layer: 0 }); y = yb + 26; if (st.W) chips("cw", [st.W.length ? [`còn chờ: ${st.W.join(", ")}`, `still waiting: ${st.W.join(", ")}`] : ["không còn việc nào chờ", "nothing else waits"]], () => "g3", { size: 14, h: 27 }); }
    if (st.done) ans(sa);
    g.text("floor", 0, y, "");
  },
};
