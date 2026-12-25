const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3097, Shortest Subarray With OR at Least K II. Growing a window never lowers its OR, so a sliding window works, but an OR cannot be undone. Count for each bit how many numbers carry it; the bit disappears only when its count reaches zero. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 2, 1, 8, 5, 3], 13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1, 8], 10] },
    ex1: { name: ["Không bao giờ đạt k", "k is never reached"], input: [[1, 2, 1, 4], 9] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(0, 3) ? [1, 2, 4, 8, 3, 5, 6][r(0, 6)] : r(0, 15)), r(1, 15)];
  },
  code: [
    ["với mỗi đầu phải,   thêm số x vào cửa sổ:", "for each right end,   add its number x to the window:"],
    ["    mỗi bit có trong x:   đếm[bit] += 1", "    each bit of x:   count[bit] += 1"],
    ["    khi OR của cửa sổ ≥ k:", "    while the OR of the window ≥ k:"],
    ["        ngắn nhất = min(ngắn nhất,   độ dài cửa sổ)", "        shortest = min(shortest,   window length)"],
    ["        bỏ số bên trái:   đếm[bit] −= 1,     về 0 thì tắt bit đó", "        drop the left number:   count[bit] −= 1,     at 0 the bit turns off"],
    ["trả về ngắn nhất,     hoặc −1 nếu chưa từng đạt", "return shortest,     or −1 if never reached"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && k <= 15 && A.every((v) => v <= 15), C = new Int32Array(31), T = []; let l = 0, cur = 0, best = n + 1, bl = 0; const cp = () => [3, 2, 1, 0].map((b) => C[b]); for (let q = 0; q < n; q++) { const x = A[q]; for (let b = 0; b < 31; b++) if ((x >> b) & 1) C[b]++; cur |= x; if (sm) T.push({ q, l, cur, C: cp(), b: best <= n ? best : null, hit: cur >= k }); if (cur >= k) { let L = l; while (l <= q && cur >= k) { if (q - l + 1 < best) { best = q - l + 1; bl = l; } L = l; const w = A[l]; for (let b = 0; b < 31; b++) if ((w >> b) & 1 && --C[b] === 0) cur &= ~(1 << b); l++; } if (sm) T.push({ q, l, L, cur, C: cp(), b: best, cut: true, out: A[l - 1] }); } } const answer = best <= n ? best : -1;
    push(0, [`Đoạn ngắn nhất có OR ít nhất ${num(k)}`, `The shortest run with OR at least ${numE(k)}`], ["OR gộp mọi bit 1 của các số trong đoạn. Tìm đoạn liền nhau <b>ngắn nhất</b>.", "OR collects every 1 bit in the run. Find the <b>shortest</b> contiguous one."], {});
    push(0, answer < 0 ? ["Không có đoạn nào: −1", "No such run: −1"] : [`Ngắn nhất là ${num(answer)}`, `The shortest is ${numE(answer)}`], answer < 0 ? ["Gộp cả mảng vẫn chưa đủ.", "Even the whole array falls short."] : [sm ? `Đó là <b>${A.slice(bl, bl + answer).join(", ")}</b>.` : `Bắt đầu ở vị trí ${num(bl)}.`, sm ? `It is <b>${A.slice(bl, bl + answer).join(", ")}</b>.` : `It starts at place ${numE(bl)}.`], answer < 0 ? {} : { S: [bl, bl + answer - 1] });
    push(1, ["Bỏ một số ra thì OR còn bao nhiêu?", "What is the OR after removing one?"], ["Không tính ngược được: bit đó <b>có thể vẫn còn</b> ở số khác trong cửa sổ.", "It cannot be undone: another number <b>may still carry</b> that bit."], {});
    push(2, ["Đếm riêng từng bit", "Count each bit separately"], ["Nhớ <b>bao nhiêu số</b> trong cửa sổ có bit đó. Bit chỉ tắt khi số đếm <b>về 0</b>.", "Remember <b>how many</b> numbers in the window carry it. It turns off only <b>at 0</b>."], { bt: true, q: -1, l: 0, C: [0, 0, 0, 0], cur: 0, lines: [0] });
    T.forEach((t) => push(2, t.cut ? [`Co lại tới dài ${t.q - t.L + 1}, rồi hụt`, `Shrink to length ${t.q - t.L + 1}, then it fails`] : [`Thêm ${A[t.q]}: OR = ${t.cur}`, `Add ${A[t.q]}: OR = ${t.cur}`], t.cut ? [t.l > t.q ? `Bỏ cả ${t.out}, cửa sổ rỗng. Ngắn nhất: <b>${t.b}</b>.` : `Bỏ ${t.out} thì OR chỉ còn ${t.cur}. Ngắn nhất: <b>${t.b}</b>.`, t.l > t.q ? `Even ${t.out} is dropped and the window is empty. Shortest: <b>${t.b}</b>.` : `Dropping ${t.out} leaves OR ${t.cur}. Shortest: <b>${t.b}</b>.`] : t.hit ? [`Đã đạt ${k}: <b>co đầu trái</b>.`, `${k} is reached: <b>pull in the left end</b>.`] : [`Chưa tới ${k}, <b>nới tiếp</b>.`, `Not ${k} yet, <b>keep growing</b>.`], { ...t, bt: true, lines: t.cut ? [2, 3, 4] : [0, 1] })); if (!sm) push(2, ["Cửa sổ trượt với 31 bộ đếm", "A sliding window with 31 counters"], ["Mỗi số vào ra đúng một lần.", "Each number enters and leaves once."], { lines: [0, 1, 2, 3, 4] });
    end(answer < 0 ? ["Trả về <b>−1</b>.", "Return <b>−1</b>."] : [`Đoạn ngắn nhất dài <b>${num(answer)}</b>.`, `The shortest run has length <b>${numE(answer)}</b>.`], ["Mỗi số vào ra một lần, 31 bit: <b>O(31 · n)</b>.", "Each number in and out once, 31 bits: <b>O(31 · n)</b>."], ["Phép gộp <b>không đảo ngược được</b>? Đổi sang đếm, vì đếm thì trừ lại được.", "An operation that <b>cannot be undone</b>? Count instead; counts can go back."], answer < 0 ? { lines: [5] } : { S: [bl, bl + answer - 1], lines: [5] });
    return { answer, steps, A, k, n, sm };
  },

  draw(st, g, { A, k, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const c0 = Math.min(38, (W - 84) / n), X = (i) => W / 2 - 6 + (i - (n - 1) / 2) * c0, inn = (i) => (st.S ? i >= st.S[0] && i <= st.S[1] : st.q != null && i >= st.l && i <= st.q), y1 = y + 16; A.forEach((v, i) => g.box("a" + i, X(i), y1, c0 - 4, 32, { t: v, size: 16, bold: true, r: 6, ...look(st.S ? (inn(i) ? "g2!" : "-") : st.bt ? (inn(i) ? (i === st.q ? "g1!" : "g1") : "-") : "") })); y += 40; if (st.bt) { [8, 4, 2, 1].forEach((b, z) => { const yy = y + 13 + z * 27; g.text("bl" + z, X(0) - c0 / 2 - 16, yy, b, { size: 13, c: "soft" }); A.forEach((v, i) => g.box(`c${z}_${i}`, X(i), yy, c0 - 4, 23, { t: v & b ? 1 : 0, size: 13, bold: !!(v & b), r: 4, ...look(inn(i) ? (v & b ? "g1" : "") : "-") })); const c = st.C[z]; g.box("n" + z, X(n - 1) + c0 / 2 + 22, yy, 28, 23, { t: c, size: 14, bold: true, r: 4, ...look(c ? "g2!" : "-") }); }); y += 4 * 27 + 4; note("nn", ["mỗi bit có trong mấy số của cửa sổ", "how many window numbers have each bit"], { size: 12.5 }); chips("z", [[`OR = ${st.cur}, cần ${k}`, `OR = ${st.cur}, need ${k}`], ...(st.b ? [[`ngắn nhất: ${st.b}`, `shortest: ${st.b}`]] : [])], (_, i) => (i ? "g4" : st.cur >= k ? "g2!" : "red"), { size: 13 }); } }
    if (st.done) ans(answer < 0 ? ["−1", "−1"] : [`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
