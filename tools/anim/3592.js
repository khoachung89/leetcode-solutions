const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3592, Inverse Coin Change. Go through the amounts in increasing order. Coins below i are already known, so their count for i is exact, and a coin of value i adds just one way: every decision is forced. Viewers play, pause, step or scrub, switch language, change speed and try random lists of counts.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 3, 3, 4, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 0, 2, 0, 3, 0, 4, 0, 5]] },
    ex1: { name: ["Mâu thuẫn", "A contradiction"], input: [[1, 2, 3, 4, 15]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(5, 10), w = [1, ...arr(n, () => 0)]; for (let c = 1; c <= n; c++) if (r(0, 9) < 4) for (let a = c; a <= n; a++) w[a] += w[a - c]; const o = w.slice(1); if (r(0, 4) === 0) o[r(0, n - 1)] += r(1, 2); return [o];
  },
  code: [
    ["cách[0] = 1,   các ô khác = 0,   chưa có xu nào", "ways[0] = 1,   all others = 0,   no coins yet"],
    ["với số tiền i = 1 … n:", "for each amount i = 1 … n:"],
    ["    nếu cách[i] = đề cho[i]:   không có xu i", "    if ways[i] = given[i]:   there is no coin i"],
    ["    nếu cách[i] + 1 = đề cho[i]:   có xu i,   cập nhật cách[a] += cách[a − i]", "    if ways[i] + 1 = given[i]:   coin i exists,   update ways[a] += ways[a − i]"],
    ["    còn lại:   return rỗng", "    otherwise:   return empty"],
    ["return các xu", "return the coins"],
  ],

  record([G]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = G.length, w = [1, ...Array(n).fill(0)], co = [], T = []; let bad = false; for (let i = 1; i <= n; i++) { const t = G[i - 1], v = w[i]; if (v === t) { if (T.length < 16) T.push({ i, k: 0, v, w: [...w], co: [...co] }); continue; } if (v + 1 !== t) { bad = true; T.push({ i, k: 2, v, w: [...w], co: [...co] }); break; } co.push(i); const o = [...w]; for (let a = i; a <= n; a++) w[a] += w[a - i]; if (T.length < 16) T.push({ i, k: 1, v, w: [...w], o, co: [...co] }); } const answer = bad ? [] : co, w0 = [1, ...Array(n).fill(0)], sh = `[${answer.slice(0, 14).join(", ")}]`;
    push(0, ["Biết số cách trả, tìm các đồng xu", "Given the number of ways, find the coins"], ["Mỗi cột là một số tiền. Con số là <b>bao nhiêu cách</b> trả số tiền đó, mỗi loại xu dùng thoải mái.", "Each column is an amount. The number is <b>how many ways</b> there are to pay it, with unlimited coins."], {});
    push(0, bad ? ["Không bộ xu nào khớp", "No set of coins fits"] : [`Bộ xu: ${sh}`, `The coins: ${sh}`], bad ? ["Trả về <b>danh sách rỗng</b>.", "Return an <b>empty list</b>."] : ["Bộ xu này sinh ra đúng các con số đã cho.", "These coins produce exactly the given numbers."], { co: answer });
    push(1, ["Thử mọi bộ xu?", "Try every set of coins?"], [`Có <b>2 mũ ${n}</b> bộ. Với n = 100 thì vô vọng.`, `There are <b>2 to the ${n}</b> sets. Hopeless for n = 100.`], {});
    push(1, ["Có khi nào phải đoán?", "Do we ever have to guess?"], ["Không. Số tiền i chỉ dùng xu <b>không quá i</b>, mà các xu nhỏ hơn đã biết hết.", "No. Amount i uses only coins <b>up to i</b>, and all smaller ones are already known."], {});
    push(2, ["Đi từ số tiền nhỏ lên", "Work up through the amounts"], ["Xu mệnh giá i thêm <b>đúng một cách</b> trả số tiền i: dùng một đồng xu i.", "A coin of value i adds <b>exactly one way</b> to pay i: that single coin."], { w: w0, co: [], lines: [0, 1] });
    T.forEach((t) => { const g1 = G[t.i - 1]; push(2, t.k === 1 ? [`Số tiền ${t.i}: có xu ${t.i}`, `Amount ${t.i}: coin ${t.i} exists`] : t.k ? [`Số tiền ${t.i}: mâu thuẫn`, `Amount ${t.i}: contradiction`] : [`Số tiền ${t.i}: không có xu ${t.i}`, `Amount ${t.i}: no coin ${t.i}`], t.k === 1 ? [`Đang có ${num(t.v)} cách, cần ${num(g1)}, <b>thiếu đúng 1</b>. Thêm xu ${t.i} và cập nhật các ô sau.`, `We have ${numE(t.v)} way${es(t.v)} and need ${numE(g1)}, <b>one short</b>. Add coin ${t.i} and update the rest.`] : t.k ? [`Đang có ${num(t.v)}, cần ${num(g1)}. Xu ${t.i} chỉ thêm được 1, <b>không cứu được</b>.`, `We have ${numE(t.v)} and need ${numE(g1)}. Coin ${t.i} adds just 1, so <b>nothing can fix it</b>.`] : [`Đã đủ <b>${num(t.v)}</b> cách.`, `Already <b>${numE(t.v)}</b> way${es(t.v)}, as needed.`], { w: t.w, o: t.o, i: t.i, k: t.k, co: t.co, lines: [1, t.k === 1 ? 3 : t.k ? 4 : 2] }); });
    end(bad ? ["Không có bộ xu nào: <b>[]</b>.", "No set of coins: <b>[]</b>."] : [`Các xu: <b>${sh}</b>.`, `The coins: <b>${sh}</b>.`], ["Mỗi xu cập nhật cả bảng: <b>O(n²)</b>.", "Each coin updates the table: <b>O(n²)</b>."], ["Bài toán ngược? Tìm <b>thứ tự</b> mà mỗi bước chỉ còn một khả năng.", "An inverse problem? Find an <b>order</b> in which each step has one option."], { w: T.at(-1).w, co: answer, bad, lines: [bad ? 4 : 5] });
    return { answer, steps, G, n };
  },

  draw(st, g, { G, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(danh sách quá dài để vẽ)", "(too long to draw)"]); else { const sw = 58, c = Math.min(46, (W - sw - 6) / n), x0 = (W - sw - n * c) / 2 + sw, X = (i) => x0 + (i - .5) * c, big = Math.max(...G) > 999, sz = big ? 9 : Math.min(17, c * .55), row = (key, yy, lab, f, lk) => { g.text(key + "l", x0 - sw / 2 - 2, yy, lab, { size: 13, c: "ink" }); for (let i = 1; i <= n; i++) g.box(key + i, X(i), yy, c - 5, 34, { t: f(i), size: sz, bold: true, r: 6, ...look(lk(i)) }); }; for (let i = 1; i <= n; i++) g.text("h" + i, X(i), y + 8, i, { size: 13, bold: st.co && st.co.includes(i), c: st.co && st.co.includes(i) ? "g1" : undefined }); g.text("hl", x0 - sw / 2 - 2, y + 8, ["số tiền", "amount"], { size: 13 }); y += 18; row("a", y + 19, ["đề cho", "given"], (i) => G[i - 1], (i) => (i === st.i ? (st.k === 2 ? "red!" : "g1!") : "")); y += 42;
    if (st.w) { row("w", y + 19, ["đang có", "so far"], (i) => st.w[i], (i) => (i === st.i ? (st.k === 2 ? "red!" : "g2!") : st.o && st.o[i] !== st.w[i] ? "g1" : i < st.i || (st.done && !st.bad) ? "g2" : "")); y += 42; if (st.o) { for (let a = st.i; a <= n; a++) if (st.o[a] !== st.w[a]) g.text("d" + a, X(a), y + 6, `+${st.w[a] - st.o[a]}`, { size: 13, bold: true, c: "g1" }); } y += 16; } }
    if (st.co) { note("cn", ["các xu đã tìm được", "coins found"], { size: 13 }); chips("z", st.co.length ? st.co.slice(0, 14) : [["chưa có", "none"]], (v) => (st.co.length ? "g1" + (v === st.i && st.k === 1 ? "!" : "") : "-"), { size: 15 }); } if (st.done) ans(`[${answer.slice(0, 14).join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
