const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1224, Maximum Equal Frequency. Numbers pile up into columns, and only three shapes can be levelled by removing one number. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a frequency table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 2, 1, 1, 5, 3, 3, 5]] },
    whole: { name: ["Được cả dãy", "The whole array"], input: [[1, 1, 1, 2, 2, 2, 3, 3, 3, 5]] },
    same: { name: ["Toàn số giống nhau", "All the same"], input: [[4, 4, 4, 4]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a); return [Array.from({ length: 5 + R(5) }, () => 1 + R(4))]; },
  code: [
    "for i, x in enumerate(nums):",
    ["    freq[count[x]] -= 1      # rời chiều cao cũ", "    freq[count[x]] -= 1      # leave the old height"],
    ["    count[x] += 1; freq[count[x]] += 1", "    count[x] += 1; freq[count[x]] += 1"],
    "    top = max(top, count[x]); L = i + 1",
    ["    if (top == 1                      # mọi cột cao 1", "    if (top == 1                      # all height 1"],
    ["        or freq[top]*top + 1 == L     # lẻ một số", "        or freq[top]*top + 1 == L     # one single extra"],
    ["        or freq[top-1]*(top-1) + top == L):  # dư một tầng", "        or freq[top-1]*(top-1) + top == L):  # one too tall"],
    "        best = L",
  ],

  record([nums]) {
    const n = nums.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const cols = [...new Set(nums)], cnt = new Map(), fq = {}, log = []; let top = 0, best = 0;
    nums.forEach((x, i) => { const old = cnt.get(x) || 0; if (old) fq[old]--; cnt.set(x, old + 1); fq[old + 1] = (fq[old + 1] || 0) + 1; top = Math.max(top, old + 1); const L = i + 1; let kind = 0, off = null;
      if (top === 1) { kind = 1; off = x; } else if (fq[top] * top + 1 === L) { kind = 2; off = cols.find((v) => cnt.get(v) === 1); } else if ((fq[top - 1] || 0) * (top - 1) + top === L) { kind = 3; off = cols.find((v) => cnt.get(v) === top); }
      if (kind) best = L;
      if (n <= 60) { const P = nums.slice(0, L), ok = P.some((_, q) => { const m = {}; P.forEach((v, z) => { if (z !== q) m[v] = (m[v] || 0) + 1; }); return new Set(Object.values(m)).size <= 1; }); if (ok !== !!kind) throw new Error(`prefix ${L}: trying every removal gives ${ok}`); }
      log.push({ L, x, kind, off, top, fq: { ...fq }, cnt: new Map(cnt) }); });
    const F = (e) => { const { top: t, fq: q, L } = e; return e.kind === 1 ? null : e.kind === 2 ? `${q[t]} × ${t} + 1 = ${L}` : `${q[t - 1] || 0} × ${t - 1} + ${t} = ${L}`; };
    const end = log.at(-1), win = log[best - 1], last = { L: best, off: win.off, best };

    push(0, ["Bỏ một số cho đều nhau", "Remove one to make it even"], ["Lấy một đoạn đầu dãy, <b>bỏ đúng một số</b>, sao cho mọi số còn lại xuất hiện <b>nhiều như nhau</b>. Đoạn đó dài nhất bao nhiêu?", "Take a prefix and <b>remove exactly one number</b> so all remaining values appear <b>equally often</b>. How long can it be?"], { L: 0 });
    push(0, ["Xếp số thành cột", "Pile the numbers up"], [`Mỗi giá trị một cột. Bỏ một số để các cột <b>cao bằng nhau</b>. Ở đây đoạn dài nhất là <b>${best}</b>.`, `One column per value. Remove one number to make the columns <b>equally tall</b>. Here the longest prefix is <b>${best}</b>.`], last);
    push(1, ["Thử bỏ từng số?", "Try removing each number?"], ["Mỗi đoạn lại thử bỏ từng số rồi đếm lại. Với 100 000 số là <b>hàng tỷ lần thử</b>, quá chậm.", "For every prefix, try each removal and recount. With 100,000 numbers that is <b>billions of tries</b>, far too slow."], { L: 0 });
    push(2, ["Chỉ có ba hình dạng được", "Only three shapes work"], ["Mọi cột cao 1; hoặc <b>lẻ ra một số</b>; hoặc một cột <b>cao hơn đúng một tầng</b>. Ô đỏ là số cần bỏ.", "All columns have height 1; or <b>one single extra</b>; or one column is <b>exactly one taller</b>. Red is the one to remove."], { shapes: true, lines: [4, 5, 6] });
    push(2, ["Kiểm tra bằng một phép tính", "Check with one sum"], ["Giữ bảng <b>có mấy cột cao f</b>. Cộng đủ các phần của một hình mà <b>bằng độ dài đoạn</b> thì đúng là hình đó.", "Keep a table of <b>how many columns have height f</b>. If the parts of a shape <b>add up to the prefix length</b>, it is that shape."], { shapes: true, sums: true, lines: [4, 5, 6] });
    log.slice(0, 16).forEach((e) => { const f = F(e), L = e.L;
      push(2, [`Thêm ${e.x}: ${e.kind ? `đoạn dài ${L} được` : `đoạn dài ${L} không được`}`, `Add ${e.x}: length ${L} ${e.kind ? "works" : "fails"}`], e.kind === 1 ? (L === 1 ? ["Chỉ có một số, <b>bỏ đi là xong</b>.", "Only one number: <b>remove it and done</b>."] : ["Mọi cột cao 1, <b>bỏ số nào cũng được</b>.", "All columns have height 1, so <b>any removal works</b>."]) : e.kind === 2 ? [`<b>${f}</b>, bằng độ dài đoạn. Bỏ số <b>${e.off}</b> lẻ ra.`, `<b>${f}</b>, the prefix length. Remove the single <b>${e.off}</b>.`] : e.kind === 3 ? [`<b>${f}</b>, bằng độ dài đoạn. Bớt một số <b>${e.off}</b>.`, `<b>${f}</b>, the prefix length. Remove one <b>${e.off}</b>.`] : ["Không khớp hình nào: <b>bỏ số nào các cột vẫn lệch</b>.", "No shape fits: <b>whatever you remove, the columns stay uneven</b>."], { L, off: e.off, now: e.x, table: true, bad: !e.kind, best: e.kind ? L : log.slice(0, L).filter((q) => q.kind).at(-1)?.L || 0, lines: e.kind ? [0, 1, 2, 3, 3 + e.kind, 7] : [0, 1, 2, 3, 4, 5, 6] }); });
    if (n > 16) push(2, ["Làm tiếp tới hết dãy", "Continue to the end"], ["Mỗi số thêm vào chỉ cần <b>một phép kiểm tra</b>.", "Each new number needs just <b>one check</b>."], { L: n, table: true, best });
    push(3, [`Kết quả: ${best}`, `Result: ${best}`], best === n ? [`Cả dãy đều được: bỏ một số <b>${win.off}</b>.`, `The whole array works: remove one <b>${win.off}</b>.`] : [`Đoạn đầu dài <b>${best}</b>: bỏ một số <b>${win.off}</b> là các cột bằng nhau.`, `The prefix of length <b>${best}</b>: remove one <b>${win.off}</b> and the columns are level.`], last);
    push(3, ["Chi phí", "Cost"], ["Mỗi số cập nhật vài ô rồi thử ba phép tính: thời gian và bộ nhớ <b>O(n)</b>.", "Each number updates a few cells and tries three sums: time and memory are <b>O(n)</b>."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng thử từng cách bỏ. Hãy hỏi <b>kết quả đúng trông thế nào</b>, rồi kiểm tra bằng <b>bảng đếm của bảng đếm</b>.", "Do not try each removal. Ask <b>what a valid result looks like</b>, then check it with a <b>count of the counts</b>."], last);
    return { answer: best, steps, nums, cols, log, high: end.top };
  },

  draw(st, g, { nums, cols, log, high }) {
    const { W } = g, side = W > 640, cx = W / 2, n = nums.length, cw = Math.min(side ? 48 : 40, (W - 8) / n), x0 = cx - (n * cw) / 2, bh = Math.min(28, 118 / Math.max(high, 3)), base = 76 + Math.max(high, 3) * bh, C = (v) => `g${cols.indexOf(v) % 5}`;
    g.text("floor", 0, base + 92, "");
    if (st.shapes) {
      const S = [[1, 1, 1], [2, 2, 1], [2, 2, 3]], off = [2, 2, 2], name = [["cao đều 1", "all height 1"], ["lẻ một số", "one single"], ["dư một tầng", "one too tall"]], sum = ["top = 1", "2 × 2 + 1 = 5", "2 × 2 + 3 = 7"], pw = Math.min(200, (W - 6) / 3), b = 150, bw = side ? 40 : 30;
      S.forEach((h, k) => { const px = cx + (k - 1) * pw; h.forEach((m, c) => { for (let q = 0; q < m; q++) { const red = c === off[k] && q === m - 1; g.box(`s${k}-${c}-${q}`, px + (c - 1) * (bw + 3), b - 15 - q * 31, bw, 28, { c: red ? "red" : `g${c}`, fill: red ? "pane" : "tint", dash: red, on: red, t: red ? "✕" : "" }); } }); g.line(`sl${k}`, px - bw * 1.7, b + 2, px + bw * 1.7, b + 2, { c: "line", w: 1.8 }); g.text(`sn${k}`, px, b + 20, name[k], { size: 14, c: "ink", bold: true }); if (st.sums) g.text(`sf${k}`, px, b + 44, sum[k], { size: 14 }); });
      return;
    }
    nums.forEach((v, i) => { const inn = i < st.L; g.box("n" + i, x0 + (i + 0.5) * cw, 24, cw - 4, 36, { t: String(v), size: 17, bold: true, c: inn || !st.L ? C(v) : "soft", fill: inn || !st.L ? "tint" : "pane", on: st.now !== undefined && i === st.L - 1, dim: st.L > 0 && !inn }); });
    if (st.best) { const x = x0 + st.best * cw; g.line("bl", x0 + 3, 50, x - 3, 50, { c: "g2", w: 4 }); }
    const e = log[(st.L || n) - 1], k = cols.length, w = Math.min(side ? 74 : 60, (W - 20) / k), X = (c) => cx + (c - (k - 1) / 2) * w;
    if (st.L) cols.forEach((v, c) => { const h = e.cnt.get(v) || 0; for (let q = 0; q < h; q++) { const red = st.off === v && q === h - 1; g.box(`b${c}-${q}`, X(c), base - (q + 0.5) * bh, w - 12, bh - 3, { t: String(v), size: 15, bold: true, c: red ? "red" : C(v), fill: red ? "pane" : "tint", dash: red, on: red, pop: st.now === v && q === h - 1 && !red }); } });
    if (st.L) { g.line("fl", X(0) - w / 2, base + 3, X(k - 1) + w / 2, base + 3, { c: "line", w: 1.8 }); if (!st.table) cols.forEach((v, c) => g.text("cv" + c, X(c), base + 18, String((e.cnt.get(v) || 0)), { size: 14 })); }
    if (st.table) { const m = Math.max(high, 2), tw = Math.min(64, (W - 90) / m), tx = cx - (m * tw) / 2 + 36; g.text("t1", tx - 8, base + 32, ["cao", "height"], { size: 14, a: "end" }); g.text("t2", tx - 8, base + 60, ["số cột", "columns"], { size: 14, a: "end" }); for (let f = 1; f <= m; f++) { const q = e.fq[f] || 0; g.text("h" + f, tx + (f - 0.5) * tw, base + 32, String(f), { size: 14, c: "ink" }); g.box("f" + f, tx + (f - 0.5) * tw, base + 60, tw - 6, 30, { t: String(q), size: 16, bold: true, c: q ? "g3" : "soft", fill: q ? "tint" : "pane", dim: !q }); } }
  },
};
