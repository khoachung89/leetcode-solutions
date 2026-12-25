const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1209, Remove All Adjacent Duplicates in String II. Keep a stack of runs, each a letter with how many times in a row. When the top run reaches k it disappears, and the run below meets the next letters. Viewers play, pause, step or scrub, switch language, change speed and try random short strings and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["baacccab", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["deeedbbcccbdaa", 3] },
    ex1: { name: ["Không xoá được gì", "Nothing to remove"], input: ["abcd", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const m = r(2, 3); return [Array.from({ length: r(1, 13) }, () => "abc"[r(0, m - 1)]).join(""), r(2, 4)];
  },
  code: [
    ["ngăn xếp rỗng          (mỗi phần tử: chữ, số lần liền nhau)", "empty stack          (each entry: a letter and its count)"],
    ["với từng chữ c:", "for each letter c:"],
    ["    đỉnh cũng là c:     tăng số đếm của đỉnh lên 1", "    the top is also c:     raise its count by 1"],
    ["        số đếm = k:     bỏ đỉnh đi          (xoá cả khối)", "        count = k:     pop the top          (the block is removed)"],
    ["    đỉnh khác c:     đặt thêm (c, 1)", "    the top differs:     push (c, 1)"],
    ["ghép các khối còn lại thành chuỗi", "join the remaining runs into a string"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, K = [], T = []; let rm = 0; [...s].forEach((c, i) => { const t = K[K.length - 1]; let e = 0; if (t && t[0] === c) { t[1]++; e = 1; if (t[1] === k) { if (T.length < 60) T.push({ i, c, e: 2, K: K.map((x) => [...x]), rm }); K.pop(); rm++; const u = K[K.length - 1]; if (T.length < 60) T.push({ i, c, e: 3, K: K.map((x) => [...x]), rm, u: u ? [...u] : null }); return; } } else K.push([c, 1, i]); const v = K[K.length - 1]; if (T.length < 60) T.push({ i, c, e, K: K.map((x) => [...x]), v: v[1], rm }); }); const answer = K.map(([c, q]) => c.repeat(q)).join(""), sm = n <= 14 && k <= 6, q = (x) => (x === "" ? '""' : x.length > 14 ? x.slice(0, 13) + "…" : x), sh = []; T.forEach((t) => { if (t.e === 3) { sh[sh.length - 1] = { ...t, B: T[T.indexOf(t) - 1].K }; } else sh.push(t); });
    push(0, [`Xoá các khối ${num(k)} chữ giống nhau`, `Remove blocks of ${numE(k)} equal letters`], [`${num(k)} chữ <b>giống nhau đứng liền nhau</b> thì biến mất, hai bên nối lại. Lặp tới khi không xoá được nữa.`, `${numE(k)} <b>equal letters in a row</b> vanish and the sides join up. Repeat until nothing more can go.`], { i: -1 });
    push(0, [`Còn lại: ${q(answer)}`, `What is left: ${q(answer)}`], [`Xoá được ${num(rm)} khối.`, `${numE(rm)} block${es(rm)} removed.`], { i: -1 });
    push(1, ["Tìm một khối, xoá, rồi dò lại từ đầu?", "Find a block, remove it, start over?"], ["Sau mỗi lần xoá, hai bên có thể <b>ghép thành khối mới</b>. Dò lại từ đầu mỗi lần thì với 100.000 chữ là hàng <b>tỉ</b> bước.", "After each removal the sides may <b>form a new block</b>. Starting over each time costs <b>billions</b> of steps for 100,000 letters."], { i: -1 });
    push(2, ["Chỗ nối luôn nằm ở đỉnh ngăn xếp", "The joint is always at the top of a stack"], ["Đọc từ trái sang. Nhớ các khối đang có, mỗi khối là <b>một chữ và số lần</b>. Chữ mới chỉ gặp khối trên cùng.", "Read from the left. Remember the runs so far, each <b>a letter and a count</b>. A new letter meets only the last run."], { i: -1, K: [], lines: [0] });
    if (sm) sh.forEach((t) => push(2, t.e === 3 ? [`${t.c}: đủ ${k}, xoá khối`, `${t.c}: that makes ${k}, remove the block`] : t.e ? [`${t.c}: nối vào khối ${t.c}, thành ${t.v}`, `${t.c}: joins the ${t.c} run, now ${t.v}`] : [`${t.c}: khối mới`, `${t.c}: a new run`], t.e === 3 ? (t.u ? [`Khối <b>${t.u[0]} × ${t.u[1]}</b> lộ ra, sẵn sàng nối tiếp.`, `The <b>${t.u[0]} × ${t.u[1]}</b> run shows again, ready to grow.`] : ["Ngăn xếp rỗng.", "The stack is empty."]) : t.e ? [`Còn thiếu ${k - t.v} nữa mới xoá.`, `${k - t.v} more needed before it goes.`] : ["Khác chữ ở trên cùng, hoặc ngăn xếp đang rỗng.", "It differs from the top, or the stack is empty."], { i: t.i, K: t.K, B: t.B, e: t.e, lines: t.e === 3 ? [1, 2, 3] : t.e ? [1, 2] : [1, 4] })); else push(2, ["Mỗi chữ chỉ chạm vào đỉnh", "Each letter touches just the top"], [`Xoá ${num(rm)} khối trong một lượt.`, `${numE(rm)} block${es(rm)} removed in one pass.`], { i: n, K: [], lines: [1, 2, 3, 4] });
    end([`<b>${q(answer)}</b>`, `<b>${q(answer)}</b>`], ["Mỗi chữ xử lý một lần: <b>O(n)</b>.", "Each letter is handled once: <b>O(n)</b>."], ["Xoá ở giữa làm hai bên <b>chạm nhau</b>? Ngăn xếp giữ sẵn phần bên trái cho ta.", "Removing the middle makes the sides <b>touch</b>? A stack keeps the left part at hand."], { i: n, K: sm ? K.map((x) => [...x]) : [], lines: [5] });
    return { answer, steps, s: sm ? s : "", k, n, sm, mxk: Math.max(1, ...T.map((t) => t.K.length)), tx: q(answer), answer };
  },

  draw(st, g, { s, k, n, sm, mxk, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); else { const u = Math.min(38, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 16; [...s].forEach((c, i) => g.box("c" + i, X(i), y0, u - 4, 30, { t: c, size: u < 26 ? 14 : 16, bold: st.i === i, r: 6, c: st.i === i ? "g1" : i < st.i ? "line" : "g0", fill: i < st.i ? "pane" : "tint", on: st.i === i, dim: i < st.i })); y = y0 + 26; if (st.K) { const hb = Math.min(28, 120 / k), H = k * hb, w = Math.min(46, (W - 20) / mxk), yb = y + H + 14, x0 = W / 2 - (mxk * w) / 2, col = { a: "g0", b: "g3", c: "g4", d: "g1", e: "g2" }, draw = (R, gone) => R.forEach(([c, q], a) => { const top = a === R.length - 1; for (let z = 0; z < q; z++) g.box("r" + a + "_" + z, x0 + (a + 0.5) * w, yb - (z + 0.5) * hb, w - 8, hb - 2, { t: c, size: 14.5, bold: top, r: 5, c: gone && top ? "red" : col[c] || "g0", fill: "tint", on: top && !gone && !st.done && z === q - 1 && st.e != null, dash: gone && top }); }); g.line("lim", x0 - 8, yb - H, x0 + mxk * w + 8, yb - H, { c: "red", w: 1.6, dash: true }); g.line("bas", x0 - 8, yb + 1, x0 + mxk * w + 8, yb + 1, { c: "ink", w: 2 }); draw(st.B || st.K, !!st.B); y = yb + 8; note("cp", st.B ? [`chạm vạch ${k}: khối biến mất`, `it reached ${k}: the block vanishes`] : [`ngăn xếp, vạch đỏ là ${k}`, `the stack; red line at ${k}`], { size: 13, c: st.B ? "red" : "soft" }); } }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
