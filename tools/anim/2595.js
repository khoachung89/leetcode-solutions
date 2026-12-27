const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2595, Number of Even and Odd Bits. Look at the lowest bit, add it to the counter of its position, even or odd, and shift right until nothing is left. Positions count from the right. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 1 to 1000.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50] },
    ex1: { name: ["Chỉ có vị trí chẵn", "Even positions only"], input: [21] },
    ex2: { name: ["Một bit 1", "A single 1"], input: [8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 1000)];
  },
  code: [
    "counts = [0, 0]",
    "i = 0",
    "while n:",
    "    counts[i & 1] += n & 1",
    "    n >>= 1",
    "    i += 1",
    "return counts",
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const B = [...n.toString(2)].map(Number), L = B.length, answer = [0, 0], S = []; let x = n, i = 0;
    while (x) { const b = x & 1; answer[i & 1] += b; S.push({ i, b, x, nx: x >> 1, c: [...answer] }); x >>= 1; i++; }
    let e = 0, o = 0; for (let j = 0; j < 12; j++) if (Math.floor(n / 2 ** j) % 2) j % 2 ? o++ : e++;
    if (e !== answer[0] || o !== answer[1]) throw new Error("recorded run differs");
    const wr = [0, 0]; B.forEach((b, j) => (wr[j % 2] += b)); const bad = wr[0] !== e;
    push(0, [`Đếm bit 1 của ${num(n)} theo vị trí`, `Count the 1 bits of ${numE(n)} by position`], [`Dạng nhị phân là <b>${B.join("")}</b>. Bao nhiêu số 1 nằm ở vị trí chẵn, bao nhiêu ở vị trí lẻ? Bit <b>ngoài cùng bên phải</b> là vị trí 0.`, `In binary it is <b>${B.join("")}</b>. How many 1s are at even positions, and how many at odd ones? The <b>rightmost</b> bit is position 0.`], { all: 1 });
    push(0, [`Chẵn: ${e}, lẻ: ${o}`, `Even: ${e}, odd: ${o}`], ["Các số 1 được tô theo vị trí: xanh dương là chẵn, tím là lẻ.", "The 1s are coloured by position: blue for even, purple for odd."], { all: 1, fin: 1, c: answer });
    push(1, ["Đếm vị trí từ bên trái?", "Count positions from the left?"], bad ? [`Ta quen đọc từ trái, nhưng như vậy được [${wr.join(", ")}], trong khi đáp án là [${answer.join(", ")}]. Vị trí phải tính từ <b>bên phải</b>.`, `Reading from the left is natural, but it gives [${wr.join(", ")}], while the answer is [${answer.join(", ")}]. Positions count from the <b>right</b>.`] : [`Với ${num(n)} thì tình cờ vẫn đúng, vì có ${L} bit, một số lẻ. Với số có số bit chẵn thì chẵn và lẻ bị <b>đổi chỗ</b>.`, `For ${numE(n)} it happens to work, because ${L} is an odd number of bits. With an even number of bits, even and odd get <b>swapped</b>.`], { all: 1, left: 1 });
    push(1, ["Đi từ bên phải, mỗi lần một bit", "Go from the right, one bit at a time"], ["<b>n &amp; 1</b> cho biết bit cuối. <b>n >> 1</b> bỏ bit đó đi, bit kế tiếp thành bit cuối.", "<b>n &amp; 1</b> reads the last bit. <b>n >> 1</b> drops it, and the next bit becomes the last."], { all: 1 });
    push(2, ["Hai bộ đếm bắt đầu từ 0", "Both counters start at 0"], ["Vị trí i cũng bắt đầu từ 0.", "The position i starts at 0 too."], { i: -1, c: [0, 0], lines: [0, 1] });
    S.forEach((q) => push(2, q.b ? [`Vị trí ${q.i} là 1: ${q.i % 2 ? "lẻ" : "chẵn"} thêm 1`, `Position ${q.i} holds 1: one more ${q.i % 2 ? "odd" : "even"}`] : [`Vị trí ${q.i} là 0: không đếm`, `Position ${q.i} holds 0: nothing to count`], [q.nx ? `Dịch phải: ${num(q.x)} thành ${num(q.nx)}. i tăng lên ${q.i + 1}${q.b ? "" : ", dù bit này là 0"}.` : "Dịch phải: n còn 0, vòng lặp dừng.", q.nx ? `Shift right: ${numE(q.x)} becomes ${numE(q.nx)}. i goes up to ${q.i + 1}${q.b ? "" : ", even though this bit is 0"}.` : "Shift right: n is now 0, so the loop stops."], { i: q.i, c: q.c, lines: [2, 3, 4, 5] }));
    end([`Đáp án: <b>[${answer.join(", ")}]</b>, chẵn trước, lẻ sau.`, `The answer: <b>[${answer.join(", ")}]</b>, even first, then odd.`], [`Mỗi bit xem một lần, ở đây là ${L} lần: <b>O(log n)</b>.`, `Each bit is seen once, ${L} time${es(L)} here: <b>O(log n)</b>.`], ["<b>n &amp; 1</b> rồi <b>n >> 1</b> đọc được mọi bit, từ thấp lên cao. Bài 0191 và 0338 cũng dùng cách này.", "<b>n &amp; 1</b>, then <b>n >> 1</b>, reads every bit from low to high. Problems 0191 and 0338 use it too."], { all: 1, fin: 1, c: answer, lines: [6] });
    return { answer, steps, B, L };
  },

  draw(st, g, { B, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const T = table("t", [B.map(String)], (v, i, j) => { const p = L - 1 - j, c = p % 2 ? "g3" : "g0"; if (st.left) return v === "1" ? "red" : "line"; if (st.i === p) return "g1#"; if (st.fin || (st.i !== undefined && p < st.i)) return v === "1" ? c + "#" : "line-"; return st.i !== undefined ? "line" : v === "1" ? c : "line"; }, { top: B.map((_, j) => String(st.left ? j : L - 1 - j)), h: 44, max: 46 });
    note("ps", st.left ? ["vị trí đánh từ bên trái: sai", "positions counted from the left: wrong"] : ["số nhỏ ở trên: vị trí của bit", "small numbers on top: the bit's position"], { size: 13, c: st.left ? "red" : undefined });
    if (st.c) { y += 4; const w = Math.min(140, W / 2 - 8); g.box("ev", W / 2 - w / 2 - 4, y + 19, w, 36, { t: [`chẵn: ${st.c[0]}`, `even: ${st.c[0]}`], size: 17, bold: true, c: "g0", ink: "ink", fill: "tint", r: 8, on: st.i >= 0 && st.i % 2 === 0 }); g.box("od", W / 2 + w / 2 + 4, y + 19, w, 36, { t: [`lẻ: ${st.c[1]}`, `odd: ${st.c[1]}`], size: 17, bold: true, c: "g3", ink: "ink", fill: "tint", r: 8, on: st.i >= 0 && st.i % 2 === 1 }); y += 44; }
    if (st.done) ans(`[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
