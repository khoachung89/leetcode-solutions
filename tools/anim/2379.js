const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2379, Minimum Recolors to Get K Consecutive Black Blocks. Painting a window of k blocks costs exactly the number of white blocks in it. Slide the window one step at a time: one block comes in, one goes out, and keep the smallest count. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 6 to 11 blocks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["WBWWBBWBBW", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["WBBWWBBWBW", 7] },
    ex1: { name: ["Có sẵn đoạn đen", "Already black"], input: ["WBWBBBW", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(6, 11); return [arr(n, () => "WB"[r(0, 1)]).join(""), r(2, 5)];
  },
  code: [
    "whites = blocks[:k].count(\"W\")",
    "best = whites",
    "for i in range(k, len(blocks)):",
    "    whites += (blocks[i] == \"W\") - (blocks[i - k] == \"W\")",
    "    best = min(best, whites)",
    "return best",
  ],

  record([s, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, cnt = (i) => [...s.slice(i, i + k)].filter((c) => c === "W").length, all = Array.from({ length: n - k + 1 }, (_, i) => cnt(i)), plain = Math.min(...all), at = all.indexOf(plain), big = n > 20;
    const runs = s.match(/B+/g) || [], long = runs.reduce((m, v) => Math.max(m, v.length), 0), run = long ? s.indexOf("B".repeat(long)) : -1, naive = Math.max(0, k - long), wh = (v) => `${v} white block${es(v)}`;
    push(0, [`Cần ${k} ô đen liền nhau`, `We need ${k} black block${es(k)} in a row`], ["B là ô đen, W là ô trắng. Mỗi lần được sơn <b>một ô trắng thành đen</b>. Hỏi ít nhất mấy lần.", "B is a black block, W a white one. One operation paints <b>one white block black</b>. How few operations are enough?"], {});
    push(0, plain ? [`Ít nhất ${plain} lần sơn`, `At least ${plain} repaint${es(plain)}`] : ["Có sẵn rồi: 0 lần", "Already there: 0"], [`Đoạn từ vị trí ${at} đến ${at + k - 1} có <b>${plain}</b> ô trắng.`, `The stretch from ${at} to ${at + k - 1} has <b>${wh(plain)}</b>.`], { L: at, good: true });
    push(1, long ? [`Nối dài đoạn đen dài nhất: ${long} ô?`, `Extend the longest black run: ${long}?`] : ["Nối dài đoạn đen dài nhất?", "Extend the longest black run?"], naive > plain ? [`Phải sơn thêm ${k} − ${long} = <b>${naive}</b> ô, chưa phải ít nhất. Một ô trắng <b>nối hai đoạn đen ngắn</b> có thể lợi hơn.`, `That takes ${k} − ${long} = <b>${naive}</b> repaints, which is not the fewest. A white block that <b>joins two short runs</b> can do better.`] : [`Ở ví dụ này cũng ra ${naive}, nhưng không phải lúc nào cũng đúng: một ô trắng <b>nối hai đoạn đen ngắn</b> có thể lợi hơn.`, `It also gives ${naive} here, but not always: a white block that <b>joins two short runs</b> can do better.`], { run: long ? [run, run + long - 1] : null });
    push(1, ["Giá của một đoạn = số ô trắng trong đó", "The price of a stretch = its white blocks"], [`Vậy tìm đoạn dài ${k} có <b>ít ô trắng nhất</b>. Hai đoạn liền nhau chỉ khác <b>hai ô</b>: một ô vào, một ô ra, không cần đếm lại.`, `So find the stretch of length ${k} with the <b>fewest white blocks</b>. Two neighbouring stretches differ in <b>two blocks</b>: one enters, one leaves. No recount needed.`], {});
    let w = cnt(0), best = w; push(2, [`Đoạn đầu tiên: ${w} ô trắng`, `The first stretch: ${wh(w)}`], [`Chỉ lần này phải đếm đủ ${k} ô.`, `Only this time do we count all ${k} block${es(k)}.`], { L: 0, w, best, lines: [0, 1] });
    for (let i = k; i < n; i++) { const a = s[i] === "W", b = s[i - k] === "W", o = w, ob = best; w += a - b; best = Math.min(best, w); if (!big) push(2, [a === b ? `Vào ${s[i]}, ra ${s[i - k]}: vẫn ${w} trắng` : `Vào ${s[i]}, ra ${s[i - k]}: ${o} → ${w} trắng`, a === b ? `${s[i]} in, ${s[i - k]} out: still ${w} white` : `${s[i]} in, ${s[i - k]} out: ${o} → ${w} white`], best < ob ? [`Ít hơn ${ob}: kỷ lục mới là <b>${best}</b>.`, `Fewer than ${ob}: the new best is <b>${best}</b>.`] : [`Không ít hơn ${ob}, giữ nguyên.`, `Not fewer than ${ob}, so the best stays.`], { L: i - k + 1, w, best, out: i - k, inn: i, lines: [2, 3, 4] }); }
    if (big && n > k) push(2, ["Trượt cửa sổ tới cuối", "Slide the window to the end"], ["Mỗi bước chỉ xem hai ô.", "Each step looks at two blocks only."], { L: n - k, w, best, lines: [2, 3, 4] });
    const answer = best; if (answer !== plain) throw new Error("recorded run differs from counting every window");
    end([`Ít nhất <b>${answer}</b> lần sơn.`, `At least <b>${answer}</b> repaint${es(answer)}.`], ["Mỗi ô vào và ra một lần: <b>O(n)</b>. Đếm lại từng đoạn thì tốn O(n · k). Bộ nhớ O(1).", "Each block enters and leaves once: <b>O(n)</b>. Recounting every stretch costs O(n · k). Memory O(1)."], ["Đoạn có <b>độ dài cố định</b>: trượt cửa sổ, cộng ô mới vào, trừ ô vừa ra. Xem thêm bài 643.", "Stretches of a <b>fixed length</b>: slide a window, add the block coming in, subtract the one going out. See also problem 643."], { L: at, good: true });
    return { answer, steps, s, k, n };
  },

  draw(st, g, { s, k, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    // Real black and white, the same in the light and the dark theme.
    const shade = (v, s) => (v === "B" ? { c: "dark, #39414f", ink: "white, #ffffff", fill: "solid" } : s ? look(s) : { c: "light, #dfe3ea", ink: "black, #10131a", fill: "solid" });
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...shade(v, f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8; const has = st.L !== undefined, inW = (i) => has && i >= st.L && i < st.L + k, R = cells("a", [...s], (v, i) => (inW(i) ? (st.good ? "g2#" : "g1#") : ""), { max: 46 });
    if (has) g.box("win", (R.X(st.L) + R.X(st.L + k - 1)) / 2, R.y, k * R.c + 1, R.h + 10, { t: "", r: 9, c: st.good ? "g2" : "g1", fill: "none", on: true, layer: 0 });
    if (st.run) g.box("run", (R.X(st.run[0]) + R.X(st.run[1])) / 2, R.y, (st.run[1] - st.run[0] + 1) * R.c + 1, R.h + 10, { t: "", r: 9, c: "red", fill: "none", on: true, layer: 0 });
    const yy = y + 8; if (st.inn !== undefined) { g.text("out", R.X(st.out), yy, ["ra", "out"], { size: 13.5, bold: true, c: "red" }); g.text("in", R.X(st.inn), yy, ["vào", "in"], { size: 13.5, bold: true, c: "g1" }); }
    y = yy + 16;
    if (st.w !== undefined) { const p = Math.min(26, (W - 150) / k); [["w", ["trắng lúc này", "white now"], st.w, "g1"], ["b", ["ít nhất tới giờ", "fewest so far"], st.best, "g2"]].forEach(([id, t, v, c]) => { g.text("t" + id, 8, y + 14, t, { size: 13.5, a: "start", c }); for (let q = 0; q < v; q++) g.box(id + q, 122 + q * p, y + 14, p - 4, 20, { t: "", r: 4, c, fill: "tint", on: true }); g.text("n" + id, W - 10, y + 14, String(v), { size: 18, bold: true, a: "end", c }); y += 32; }); }
    else if (!st.done) { note("lg", ["B: đen, W: trắng", "B: black, W: white"], { size: 14 }); y += 39; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
