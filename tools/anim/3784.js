const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3784, Minimum Deletion Cost to Make All Characters Equal. Ask what stays, not what goes. Every copy of the kept letter can stay for free, so add up the price of each letter and keep the one that is most expensive to delete. Viewers play, pause, step or scrub, switch language, change speed and try random strings and costs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacabacb", [4, 1, 9, 2, 5, 3, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabaac", [1, 2, 3, 4, 1, 10]] },
    ex1: { name: ["Không cần xóa", "Nothing to delete"], input: ["zzzz", [4, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10); return [arr(n, () => "abcd"[r(0, 3)]).join(""), arr(n, () => r(1, 9))];
  },
  code: [
    ["tổng = 0,   theoChữ = bảng băm rỗng", "total = 0,   perLetter = empty hash map"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    theoChữ[s[i]] += cost[i]", "    perLetter[s[i]] += cost[i]"],
    ["    tổng += cost[i]", "    total += cost[i]"],
    ["return tổng − max(theoChữ)", "return total − max(perLetter)"],
  ],

  record([s, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, P = {}, K = [...new Set(s)].sort(), tot = c.reduce((a, b) => a + b, 0); K.forEach((k) => (P[k] = 0)); [...s].forEach((h, i) => (P[h] += c[i])); const mx = Math.max(...K.map((k) => P[k])), bk = K.find((k) => P[k] === mx), answer = tot - mx, cnt = {}; [...s].forEach((h) => (cnt[h] = (cnt[h] || 0) + 1)); const mc = Math.max(...K.map((k) => cnt[k])), fk = K.find((k) => cnt[k] === mc && P[k] !== mx);
    push(0, ["Xóa đến khi chỉ còn một loại chữ", "Delete until only one letter remains"], ["Mỗi ký tự có giá xóa ghi bên dưới. Phần còn lại phải <b>khác rỗng</b>.", "Each character has its price below. What remains must be <b>non-empty</b>."], { t: 0 });
    push(0, [`Rẻ nhất: ${num(answer)}`, `The cheapest: ${numE(answer)}`], answer ? [`Giữ các chữ <b>${bk}</b>, xóa mọi chữ khác.`, `Keep every <b>${bk}</b>, delete all other letters.`] : ["Chuỗi đã chỉ có một loại chữ, <b>không cần xóa gì</b>.", "Only one letter already: <b>nothing to delete</b>."], { t: 0, keep: bk });
    push(1, ["Thử mọi tập ký tự để xóa?", "Try every set of deletions?"], [`Chuỗi dài n có <b>2ⁿ</b> tập. Vô vọng.`, `Length n gives <b>2ⁿ</b> sets. Hopeless.`], { t: 0 });
    push(1, ["Giữ chữ xuất hiện nhiều nhất?", "Keep the most frequent letter?"], fk ? [`Chữ <b>${fk}</b> có tới ${mc} bản, nhưng giữ nó thì tốn ${num(tot - P[fk])}, hơn ${num(answer)}. <b>Giá mới quan trọng</b>, không phải số lượng.`, `Letter <b>${fk}</b> has ${mc} cop${mc === 1 ? "y" : "ies"}, yet keeping it costs ${numE(tot - P[fk])}, more than ${numE(answer)}. <b>Price matters</b>, not count.`] : ["Không chắc đúng: quan trọng là <b>tổng giá</b> của chữ đó, không phải số lượng.", "Not safe: what matters is the letter's <b>total price</b>, not its count."], { t: 0, keep: fk || null });
    push(2, ["Hỏi xem giữ lại gì", "Ask what stays"], ["Đã chọn giữ một chữ thì chữ khác <b>phải xóa hết</b>, còn chữ đó thì <b>giữ hết</b>: xóa bớt chỉ tốn thêm.", "Once a letter is chosen, all others <b>must go</b>, and all its copies <b>stay</b>: deleting them only costs more."], { t: 0, lines: [0] });
    let q = 0; const G = {}; for (let i = 0; i < Math.min(n, 12); i++) { G[s[i]] = (G[s[i]] || 0) + c[i]; q += c[i]; push(2, [`Vị trí ${i}: chữ ${s[i]}, giá ${num(c[i])}`, `Place ${i}: letter ${s[i]}, price ${numE(c[i])}`], [`Tổng của ${s[i]}: <b>${num(G[s[i]])}</b>. Tổng tất cả: <b>${num(q)}</b>.`, `Total of ${s[i]}: <b>${numE(G[s[i]])}</b>. Grand total: <b>${numE(q)}</b>.`], { t: i + 1, at: i, lines: [1, 2, 3] }); }
    if (n > 12) push(2, ["Cộng nốt phần còn lại", "Add up the rest"], [`Tổng tất cả: <b>${num(tot)}</b>.`, `Grand total: <b>${numE(tot)}</b>.`], { t: n, lines: [1, 2, 3] });
    push(2, [`Giữ chữ đắt nhất: ${bk}`, `Keep the most expensive letter: ${bk}`], [`Phải trả ${num(tot)} − ${num(mx)} = <b>${num(answer)}</b>.`, `We pay ${numE(tot)} − ${numE(mx)} = <b>${numE(answer)}</b>.`], { t: n, keep: bk, lines: [4] });
    end([`Chi phí nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest cost is <b>${numE(answer)}</b>.`], ["Một lượt duyệt, nhớ 26 tổng: <b>thời gian tuyến tính</b>.", "One pass, 26 totals: <b>linear time</b>."], ["Nhiều cách xóa? Nghĩ ngược: <b>chọn thứ được giữ lại</b>.", "Too many ways to delete? Flip it: <b>choose what stays</b>."], { t: n, keep: bk, lines: [4] });
    return { answer, steps, s, c, K, mx };
  },

  draw(st, g, { s, c, K, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = s.length, cw = Math.min(44, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * cw, col = (h) => "g" + [0, 1, 3, 4][K.indexOf(h) % 4], kp = st.keep, y0 = y + 20;
    [...s].forEach((h, i) => { const gone = kp && h !== kp; g.box("c" + i, X(i), y0, cw - 5, 36, { t: h, size: 18, bold: true, r: 6, ...look(gone ? "red~" : kp ? "g2!" : i === st.at ? col(h) + "!" : i < st.t || !st.t ? col(h) : "-") }); g.text("p" + i, X(i), y0 + 30, c[i], { size: 14, bold: true, c: gone ? "red" : "ink" }); }); y = y0 + 44;
    if (st.t) { note("g", ["tổng giá của từng chữ", "total price per letter"], { size: 13 }); const P = {}, H = 86, bs = y + H + 4, sw = Math.min(64, (W - 10) / K.length); K.forEach((k, j) => { const x = W / 2 + (j - (K.length - 1) / 2) * sw; let yy = bs, sum = 0; [...s].forEach((h, i) => { if (h !== k || i >= st.t) return; const hh = H * c[i] / mx; g.box("s" + i, x, yy - hh / 2, sw - 20, Math.max(3, hh - 2), { t: hh > 17 ? c[i] : "", size: 12.5, r: 3, ...look(kp ? (k === kp ? "g2" : "red~") : col(k) + (i === st.at ? "!" : "")) }); yy -= hh; sum += c[i]; }); g.line("bl" + j, x - sw / 2 + 5, bs, x + sw / 2 - 5, bs, { c: "line", w: 1.5 }); g.text("k" + j, x, bs + 14, `${k}: ${sum}`, { size: 15, bold: true, c: "ink" }); }); y = bs + 28; }
    if (st.done) ans([`chi phí ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
