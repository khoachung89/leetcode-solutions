const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2221, Find Triangular Sum of an Array. The limits are small, so just build the triangle row by row. Going from left to right one array can be overwritten in place, since the right neighbour is still old when it is read. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 1, 8, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5]] },
    ex1: { name: ["Chỉ có một số", "Only one number"], input: [[5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(0, 9))];
  },
  code: [
    ["hàng = bản sao của nums", "row = copy of nums"],
    ["dài = n − 1,   n − 2,   …,   1:", "length = n − 1,   n − 2,   …,   1:"],
    ["    với i từ 0 tới dài − 1:     hàng[i] = (hàng[i] + hàng[i + 1]) mod 10", "    for i from 0 to length − 1:     row[i] = (row[i] + row[i + 1]) mod 10"],
    ["trả về hàng[0]", "return row[0]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9, R = sm ? [[...A]] : [], q = [...A]; let ops = 0; for (let L = n - 1; L > 0; L--) { for (let i = 0; i < L; i++) { q[i] = (q[i] + q[i + 1]) % 10; ops++; } if (sm) R.push(q.slice(0, L)); } const answer = q[0], pl = A.reduce((a, b) => a + b, 0) % 10;
    push(0, ["Cộng từng cặp kề nhau", "Add neighbouring pairs"], ["Mỗi lần thay dãy bằng tổng các cặp kề, <b>chỉ giữ chữ số cuối</b>. Lặp tới khi còn một số.", "Replace the row by the sums of neighbours, <b>keeping only the last digit</b>. Repeat until one number is left."], { k: 1 });
    push(0, [`Còn lại: ${answer}`, `What is left: ${answer}`], n > 1 ? [`Sau ${num(n - 1)} lần thu gọn.`, `After ${numE(n - 1)} round${es(n - 1)}.`] : ["Đã chỉ còn một số.", "There is just one number already."], { k: n });
    push(1, ["Cộng hết rồi lấy chữ số cuối?", "Add them all and keep the last digit?"], pl !== answer ? [`Được <b>${pl}</b>, trong khi đáp án là ${answer}. Các số ở giữa được cộng <b>nhiều lần hơn</b> hai đầu.`, `That gives <b>${pl}</b>, but the answer is ${answer}. Middle numbers are added <b>more often</b> than the ends.`] : ["Lần này trùng, nhưng các số ở giữa được cộng <b>nhiều lần hơn</b> hai đầu.", "It agrees here, but middle numbers are added <b>more often</b> than the ends."], { k: 1, pl });
    push(2, ["Cứ làm đúng như đề", "Just do what it says"], [`n tối đa ${num(1000)} nên chỉ khoảng <b>${num(500000)}</b> phép cộng.`, `With n up to ${numE(1000)} it is only about <b>${numE(500000)}</b> additions.`], { k: 1, lines: [0] });
    if (sm) for (let z = 1; z < n; z++) { const p = R[z - 1], o = p.findIndex((v, i) => i + 1 < p.length && v + p[i + 1] > 9), i = o >= 0 ? o : 0, s = p[i] + p[i + 1]; push(2, [`Lần ${z}: còn ${n - z} số`, `Round ${z}: ${n - z} number${es(n - z)} left`], [`Ví dụ ${p[i]} + ${p[i + 1]} = ${s}${s > 9 ? `, chỉ giữ <b>${s % 10}</b>` : ""}.`, `For example ${p[i]} + ${p[i + 1]} = ${s}${s > 9 ? `, keep only <b>${s % 10}</b>` : ""}.`], { k: z + 1, i, lines: [1, 2] }); } else push(2, ["Thu gọn từng hàng", "Shrink row by row"], [`Tổng cộng ${num(ops)} phép cộng.`, `${numE(ops)} additions in total.`], { lines: [1, 2] });
    push(2, ["Một mảng là đủ", "One array is enough"], ["Đi từ trái sang phải: lúc đọc <b>hàng[i + 1]</b> nó vẫn là số cũ, nên ghi đè hàng[i] được.", "Going left to right, <b>row[i + 1]</b> is still old when read, so row[i] can be overwritten."], { k: n, lines: [2] });
    end([`Số còn lại là <b>${answer}</b>.`, `The number left is <b>${answer}</b>.`], ["n hàng ngắn dần: <b>O(n²)</b>, bộ nhớ O(n).", "n shrinking rows: <b>O(n²)</b>, O(n) memory."], ["Giới hạn nhỏ? <b>Mô phỏng thẳng</b> là đủ.", "Small limits? <b>Plain simulation</b> will do."], { k: n, lines: [3] });
    return { answer, steps, n, R, sm, answer };
  },

  draw(st, g, { n, R, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const s = Math.min(46, (W - 12) / n), h = Math.min(40, 330 / n), b = Math.min(s, h) - 8, X = (z, i) => W / 2 + (i - (n - z - 1) / 2) * s, Y = (z) => y + 20 + z * h; for (let z = 0; z < n; z++) for (let i = 0; i < n - z; i++) { const on = z < st.k, last = z === st.k - 1, ex = st.i != null && last && i === st.i, sr = st.i != null && z === st.k - 2 && (i === st.i || i === st.i + 1), fin = z === n - 1 && on; if (z && on) { g.line(`a${z}_${i}`, X(z - 1, i), Y(z - 1), X(z, i), Y(z), { c: ex ? "g1" : "line", w: ex ? 3 : 1.6 }); g.line(`b${z}_${i}`, X(z - 1, i + 1), Y(z - 1), X(z, i), Y(z), { c: ex ? "g1" : "line", w: ex ? 3 : 1.6 }); } g.box(`c${z}_${i}`, X(z, i), Y(z), b + 4, b, { t: on ? String(R[z][i]) : "", size: Math.min(17, b * 0.6), bold: true, r: 6, c: !on ? "line" : fin ? "g2" : sr || ex ? "g1" : z ? "g3" : "g0", fill: !on ? "none" : fin || ex ? "solid" : "pane", dash: !on, on: sr }); } y = Y(n - 1) + b / 2 + 8; if (st.pl != null) chips("p", [[`tổng tận cùng là ${st.pl}`, `the sum ends in ${st.pl}`]], () => "red", { size: 14, h: 27 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
