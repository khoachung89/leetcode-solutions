const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1338, Reduce Array Size to The Half. Choosing a value removes all its copies, so only the counts matter. Take the most frequent values first until half of the array is gone. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 4, 6, 9, 1, 4, 2, 9, 5, 4, 6, 8, 7, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 3, 3, 3, 5, 5, 5, 2, 2, 7]] },
    ex1: { name: ["Mọi số đều khác nhau", "All different"], input: [[1, 2, 3, 4, 5, 6, 7, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(1, 7), () => { const v = r(1, 7); return r(0, 1) ? v : r(1, 3); })];
  },
  code: [
    ["đếm mỗi giá trị xuất hiện mấy lần", "count how often each value occurs"],
    ["xếp các số đếm từ lớn xuống nhỏ", "sort the counts from large to small"],
    ["đãXóa = 0,     lấy lần lượt từng số đếm:", "removed = 0,     take the counts one by one:"],
    ["    đãXóa + số đếm,     số giá trị đã chọn + 1", "    removed + count,     chosen + 1"],
    ["    đãXóa ≥ n / 2     →     trả về số giá trị đã chọn", "    removed ≥ n / 2     →     return chosen"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(); A.forEach((v) => M.set(v, (M.get(v) || 0) + 1)); const F = [...M].sort((x, y) => y[1] - x[1] || x[0] - y[0]), hf = n / 2, T = []; let rm = 0, answer = 0; for (const [v, c] of F) { rm += c; answer++; if (T.length < 12) T.push({ v, c, rm, k: answer }); if (rm >= hf) break; } const sm = n <= 16 && F.length <= 10 && T.length === answer, ch = F.slice(0, answer).map((x) => x[0]); let al = 0, s2 = 0; for (const c of [...M.values()].reverse()) { s2 += c; al++; if (s2 >= hf) break; }
    push(0, ["Xóa ít nhất một nửa mảng", "Remove at least half of the array"], [`Chọn một giá trị thì <b>mọi bản sao</b> của nó bị xóa. Phải xóa ít nhất <b>${num(hf)}</b> trong ${num(n)} số. Cần chọn ít nhất mấy giá trị?`, `Choosing a value removes <b>all its copies</b>. At least <b>${numE(hf)}</b> of the ${numE(n)} numbers must go. How few values will do?`], { m: 0, k: 0 });
    push(0, [`${num(answer)} giá trị`, `${numE(answer)} value${es(answer)}`], sm ? [`Ví dụ chọn ${ch.join(", ")}: xóa được ${num(rm)} số.`, `For example ${ch.join(", ")}: ${numE(rm)} numbers go.`] : [`Xóa được ${num(rm)} số.`, `${numE(rm)} numbers go.`], { m: 0, k: answer });
    push(1, ["Thử mọi nhóm giá trị?", "Try every group of values?"], [`${num(F.length)} giá trị khác nhau thì có 2^${num(F.length)} nhóm. Mỗi giá trị thêm vào là <b>gấp đôi</b>.`, `${numE(F.length)} different value${es(F.length)} give 2^${numE(F.length)} groups. Each extra value <b>doubles</b> that.`], { m: 0, k: 0 });
    push(2, ["Chỉ số lần xuất hiện là quan trọng", "Only the counts matter"], ["Chọn một giá trị thì xóa được đúng bằng <b>số lần nó xuất hiện</b>. Gom các số giống nhau thành cột.", "Choosing a value removes exactly <b>as many numbers as its count</b>. Stack equal numbers in columns."], { m: 1, k: 0, lines: [0] });
    push(2, ["Cột cao nhất trước", "Tallest column first"], ["Muốn chọn ít cột nhất thì lấy cột <b>cao nhất</b>. Thay một cột đã chọn bằng cột cao hơn chỉ có lợi thêm.", "To pick the fewest columns take the <b>tallest</b>. Swapping a chosen column for a taller one can only help."], { m: 2, k: 0, lines: [1] });
    if (sm) T.forEach((t) => push(2, [`Chọn ${t.v}: đã xóa ${t.rm}`, `Take ${t.v}: ${t.rm} removed`], t.rm >= hf ? [`${t.rm} ≥ ${hf}, đủ một nửa. <b>Dừng</b>.`, `${t.rm} ≥ ${hf}, that is half. <b>Stop</b>.`] : [`Thêm ${t.c} số. Vẫn chưa tới ${hf}.`, `${t.c} more number${es(t.c)}. Still below ${hf}.`], { m: 2, k: t.k, rm: t.rm, lines: t.rm >= hf ? [3, 4] : [2, 3] })); else push(2, ["Cộng dồn tới một nửa", "Add up until half"], ["Dừng ngay khi đủ.", "Stop as soon as it is enough."], { m: 2, k: 0, lines: [2, 3, 4] });
    end([`<b>${num(answer)}</b> giá trị.`, `<b>${numE(answer)}</b> value${es(answer)}.`], ["Đếm một lượt rồi xếp các số đếm: <b>O(n log n)</b>.", "Count once, then sort the counts: <b>O(n log n)</b>."], ["Cần ít món nhất để đủ một mức? Lấy <b>món lớn nhất</b> trước.", "Fewest items to reach a level? Take the <b>largest</b> first."], { m: 2, k: answer, rm, lines: [4] });
    return { answer, steps, A: sm ? A : [], F: sm ? F : [], O: sm ? [...M] : [], hf, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, F, O, hf, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const mx = Math.max(...F.map((x) => x[1])), rk = {}, seen = {}; F.forEach(([v], i) => { rk[v] = i; }); const id = A.map((v) => (seen[v] = (seen[v] || 0) + 1) - 1), ori = {}; O.forEach(([v], i) => { ori[v] = i; }); const h = 27, mxh = Math.max(mx, 2) * h; if (!st.m) { const u = Math.min(40, (W - 12) / Math.min(n, Math.max(8, Math.ceil(n / 2)))), per = Math.min(n, Math.floor((W - 8) / u)); A.forEach((v, i) => { const r = Math.floor(i / per), len = Math.min(per, n - r * per), del = rk[v] < st.k; g.box("a" + v + "_" + id[i], W / 2 + ((i % per) - (len - 1) / 2) * u, y + 18 + r * 36, 29, 29, { t: String(v), size: 15.5, bold: true, r: 6, c: del ? "red" : "g0", fill: del ? "none" : "tint", dash: del }); }); y += Math.ceil(n / per) * 36 + 4; } else { const m = F.length, u = Math.min(46, (W - 12) / m), X = (v) => W / 2 + ((st.m > 1 ? rk[v] : ori[v]) - (m - 1) / 2) * u, y0 = y + mxh + 4; A.forEach((v, i) => { const del = rk[v] < st.k; g.box("a" + v + "_" + id[i], X(v), y0 - (id[i] + 0.5) * h, Math.min(u - 4, 34), h - 3, { t: String(v), size: 15, bold: true, r: 6, c: del ? "g2" : "g0", fill: "tint", on: rk[v] === st.k - 1 && !st.done }); }); F.forEach(([v, c]) => g.text("c" + v, X(v), y0 + 12, String(c), { size: 13.5, bold: rk[v] < st.k, c: rk[v] < st.k ? "g2" : "soft" })); y = y0 + 28; if (st.m > 1) { const wd = Math.min(W - 30, 360), xl = W / 2 - wd / 2, p = Math.min(1, (st.rm || 0) / n); g.box("pb", W / 2, y + 10, wd, 14, { t: "", r: 7, c: "line", fill: "pane", layer: 0 }); if (p) g.box("pf", xl + (p * wd) / 2, y + 10, p * wd, 14, { t: "", r: 7, c: "g2", fill: "tint" }); g.line("ph", W / 2, y - 1, W / 2, y + 21, { c: "red", w: 2.5, layer: 2 }); g.text("pt", W / 2, y + 33, [`đã xóa ${st.rm || 0}, cần ${hf}`, `${st.rm || 0} removed, ${hf} needed`], { size: 13.5, c: "soft" }); y += 48; } } }
    if (st.done) ans([`${out} giá trị`, outE]);
    g.text("floor", 0, y, "");
  },
};
