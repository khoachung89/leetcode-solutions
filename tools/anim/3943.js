const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3943, Number of Pairs After Increment. The long array is cut into blocks of about square root size, each with a tally of its values and one shared increment; range additions touch whole blocks through the shared number and only the two edge blocks value by value. Viewers play, pause, step or scrub, switch language, change speed and try random queries. It reads like a sqrt decomposition visualizer with lazy tags.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 3, 7], [1, 3, 7, 3, 5, 3, 7, 2, 6], [[2, 10], [1, 2, 7, 1], [2, 10], [1, 0, 8, 2], [2, 13]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1], [2, 2, 3], [[2, 4], [1, 0, 1, 1], [2, 4]]] },
    wide: { name: ["Cộng gần cả dãy", "Adding to almost all"], input: [[1, 4], [2, 2, 5, 1, 2, 4], [[1, 0, 4, 3], [2, 9], [2, 6]]] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 4), v = (k) => 1 + Math.floor(Math.random() * k), add = () => { const x = Math.floor(Math.random() * 3); return [1, x, Math.min(n - 1, x + 2 + Math.floor(Math.random() * n)), v(3)]; };
    return [Array.from({ length: 1 + Math.floor(Math.random() * 3) }, () => v(5)), Array.from({ length: n }, () => v(6)), [[2, 4 + v(5)], add(), [2, 5 + v(6)], add(), [2, 6 + v(6)]]];
  },
  code: [
    ["chia nums2 thành khối dài cỡ sqrt(n)", "cut nums2 into blocks of about sqrt(n)"],
    ["cnt[b] = bảng đếm số đã ghi; lazy[b] = 0", "cnt[b] = tally of stored values; lazy[b] = 0"],
    "for q in queries:",
    ["    if q is add(x, y, val):", "    if q is add(x, y, val):"],
    ["        khối bị cắt dở: sửa từng số, chuyển ô trong cnt[b]", "        cut blocks: fix each number, move it in cnt[b]"],
    ["        khối nằm trọn: lazy[b] += val", "        whole blocks: lazy[b] += val"],
    ["    else:                          # hỏi tổng tot", "    else:                          # ask for sum tot"],
    ["        for each block b, each a in nums1:", "        for each block b, each a in nums1:"],
    "            total += cnt[b][tot - a - lazy[b]]",
  ],

  record([nums1, nums2, queries]) {
    const n = nums2.length, size = Math.max(1, Math.floor(Math.sqrt(n))), K = Math.ceil(n / size), steps = [], es = (x) => (x === 1 ? "" : "s"), arr = [...nums2], lazy = Array(K).fill(0), cnt = Array.from({ length: K }, (_, b) => { const m = new Map(); arr.slice(b * size, (b + 1) * size).forEach((v) => m.set(v, (m.get(v) || 0) + 1)); return m; }), need = [...nums1.reduce((m, a) => m.set(a, (m.get(a) || 0) + 1), new Map())], real = [...nums2], answer = [], small = n <= 12, whole = [];
    const snap = () => small ? { arr: [...arr], lazy: [...lazy], cnt: cnt.map((m) => [...m].sort((a, b) => a[0] - b[0])) } : null, push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 70) steps.push({ part, title, text, ...extra }); }, first = snap(), done = [], one = (i, d) => { const c = cnt[Math.floor(i / size)], o = arr[i]; if (c.get(o) === 1) c.delete(o); else c.set(o, c.get(o) - 1); arr[i] = o + d; c.set(o + d, (c.get(o + d) || 0) + 1); };
    const plan = queries.map((q) => q[0] === 1 ? [1, q[1], q[2], q[3]] : [2, q[1]]), direct = []; { const a = [...nums2]; for (const q of queries) { if (q[0] === 1) for (let i = q[1]; i <= q[2]; i++) a[i] += q[3]; else { let c = 0; for (const x of nums1) for (const y of a) c += x + y === q[1]; direct.push(c); } } let sh = 0; for (const q of queries) { if (q[0] === 1) sh += q[3]; else { let c = 0; for (const x of nums1) for (const y of nums2) c += x + y + sh === q[1]; whole.push(c); } } }
    const q0 = queries.findIndex((q) => q[0] === 2), badAt = direct.findIndex((x, i) => x !== whole[i]);

    push(0, ["Cộng một đoạn, rồi đếm cặp", "Add to a range, then count pairs"], [`Dãy trên rất ngắn, dãy dưới dài. Có hai loại lệnh: <b>cộng</b> thêm vào một đoạn của dãy dưới, và <b>hỏi</b> có bao nhiêu cặp (một số trên, một số dưới) có tổng cho trước.`, "The upper row is very short, the lower one long. Two commands: <b>add</b> to a range of the lower row, and <b>ask</b> how many pairs (one upper, one lower) reach a given sum."], { s: first, plainRow: true, done: [] });
    push(0, ["Trả lời theo thứ tự", "Answer in order"], direct.length ? [`Ở đây các câu hỏi có đáp án <b>${direct.join(", ")}</b>. Lệnh cộng chỉ ảnh hưởng các câu hỏi phía sau nó.`, `Here the answers are <b>${direct.join(", ")}</b>. An add only affects the asks after it.`] : ["Không có câu hỏi nào.", "There are no asks."], { s: first, plainRow: true, done: [] });
    push(1, ["Một bảng đếm cho cả dãy?", "One tally for the whole row?"], badAt >= 0 ? [`Hỏi thì rất nhanh. Nhưng khi cộng một đoạn, chỉ <b>một phần</b> các số đổi giá trị. Nếu dời cả bảng thì câu hỏi thứ ${badAt + 1} ra <b>${whole[badAt]}</b> thay vì <b>${direct[badAt]}</b>.`, `Asking is very fast. But adding to a range changes only <b>some</b> of the numbers. Shifting the whole tally makes ask number ${badAt + 1} give <b>${whole[badAt]}</b> instead of <b>${direct[badAt]}</b>.`] : ["Hỏi thì rất nhanh. Nhưng khi cộng một đoạn, chỉ <b>một phần</b> các số đổi giá trị, nên không thể dời cả bảng. Ở đây dời cả bảng tình cờ vẫn đúng.", "Asking is very fast. But adding to a range changes only <b>some</b> of the numbers, so the whole tally cannot shift. Here shifting it happens to give the right answers."], { s: first, plainRow: true, done: [] });
    push(1, ["Sửa và đếm từng số?", "Fix and count one by one?"], ["50.000 lệnh, mỗi lệnh đi qua 50.000 số: <b>2,5 tỉ</b> bước. Quá chậm.", "50,000 commands over 50,000 numbers each: <b>2.5 billion</b> steps. Too slow."], { s: first, plainRow: true, done: [] });
    push(2, ["Chia thành các khối", "Cut into blocks"], [`Cắt ${n} số thành các khối dài khoảng √${n}, ở đây là <b>${size}</b>. Mỗi khối có một <b>bảng đếm</b> riêng và một số <b>cộng chung</b> cho cả khối, lúc đầu là 0.`, `Cut the ${n} numbers into blocks of about √${n}, here <b>${size}</b>. Each block has its own <b>tally</b> and one <b>shared add</b> for the whole block, 0 at first.`], { s: first, done: [], lines: [0, 1] });
    push(2, ["Giá trị thật = số đã ghi + cộng chung", "Real value = stored + shared add"], ["Cộng cho cả khối thì chỉ sửa <b>một</b> con số cộng chung. Còn khi tìm giá trị v trong khối, ta tìm <b>v trừ phần cộng chung</b> trong bảng đếm.", "Adding to a whole block changes just <b>one</b> number, the shared add. To look for a value v in a block, look up <b>v minus the shared add</b> in its tally."], { s: first, done: [], lines: [1, 5, 8] });
    queries.forEach((q, qi) => {
      if (q[0] === 1) {
        const [, x, y, val] = q, bx = Math.floor(x / size), by = Math.floor(y / size), edge = [], full = []; for (let b = bx; b <= by; b++) { const lo = b * size, hi = Math.min(n, lo + size) - 1; if (x <= lo && y >= hi) full.push(b); else for (let i = Math.max(x, lo); i <= Math.min(y, hi); i++) edge.push(i); }
        for (let i = x; i <= y; i++) real[i] += val; edge.forEach((i) => one(i, val)); const mid = snap(); if (edge.length && small) push(2, [`Cộng ${val} vào ${x}–${y}: phần lẻ`, `Add ${val} to ${x}–${y}: the edges`], [`Khối bị cắt dở thì sửa <b>từng số</b> ở vị trí ${edge.join(", ")}, rồi chuyển ô trong bảng đếm. Mỗi lệnh chỉ có tối đa hai khối như vậy.`, `In a partly covered block, fix <b>each number</b> at place${es(edge.length)} ${edge.join(", ")} and move it in the tally. A command has at most two such blocks.`], { s: mid, range: [x, y], edge, q: qi, done: [...done], lines: [2, 3, 4] });
        full.forEach((b) => lazy[b] += val); done.push("ok"); if (full.length && small) push(2, [`Cộng ${val} vào ${x}–${y}: khối trọn`, `Add ${val} to ${x}–${y}: whole blocks`], [`${full.length === 1 ? "Khối" : `${full.length} khối`} nằm trọn trong đoạn: chỉ cộng ${val} vào số <b>cộng chung</b>, không đụng tới bảng đếm.`, `${full.length === 1 ? "One block lies" : `${full.length} blocks lie`} fully inside: just add ${val} to the <b>shared add</b>, leaving the tally alone.`], { s: snap(), range: [x, y], full, q: qi, done: [...done], lines: [2, 3, 5] });
      } else {
        const tot = q[1]; let total = 0; for (let b = 0; b < K; b++) { const hits = [], base = tot - lazy[b]; let got = 0; for (const [a, w] of need) { const c = cnt[b].get(base - a) || 0; if (c) hits.push(base - a); got += w * c; } total += got; if (small && K <= 5) push(2, [`Hỏi tổng ${tot}, khối ${b + 1}: thêm ${got}`, `Sum ${tot}, block ${b + 1}: add ${got}`], [`Cộng chung là ${lazy[b]}, nên tìm trong bảng: ${need.map(([a, w]) => `${tot} − ${a}${lazy[b] ? ` − ${lazy[b]}` : ""} = ${base - a} (${cnt[b].get(base - a) || 0} số${w > 1 ? `, nhân ${w}` : ""})`).join("; ")}. Tổng cộng <b>${total}</b>.`, `The shared add is ${lazy[b]}, so look up: ${need.map(([a, w]) => `${tot} − ${a}${lazy[b] ? ` − ${lazy[b]}` : ""} = ${base - a} (${cnt[b].get(base - a) || 0} found${w > 1 ? `, times ${w}` : ""})`).join("; ")}. Running total <b>${total}</b>.`], { s: snap(), block: b, hits, q: qi, done: b === K - 1 ? [...done, total] : [...done], calc: [{ c: "g2", t: [`Số cặp: <strong>${total}</strong>`, `Pairs: <strong>${total}</strong>`] }], lines: [2, 6, 7, 8] }); }
        done.push(total); answer.push(total); if (small && nums1.length * n < 1e4) { let c = 0; for (const x of nums1) for (const y of real) c += x + y === tot; if (c !== total) throw new Error("the blocks differ from counting every pair"); }
      }
    });
    const last = snap();
    push(3, [`Các đáp án: ${answer.join(", ") || "–"}`, `Answers: ${answer.join(", ") || "–"}`], ["Mỗi câu hỏi cho một số, theo đúng thứ tự đã hỏi.", "Each ask gives one number, in the order asked."], { s: last, done: [...done], lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lệnh chạm khoảng √n khối và nhiều nhất 2√n số lẻ: tổng <b>O(q · √n)</b> nhân tối đa 5 số của dãy ngắn. Bộ nhớ O(n).", "Each command touches about √n blocks and at most 2√n edge numbers: <b>O(q · √n)</b> in total, times at most 5 for the short row. Memory is O(n)."], { s: last, done: [...done] });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi thông tin <b>không gộp được</b> từ hai nửa (như đếm số bằng v), hãy <b>chia căn</b>: khối trọn thì ghi chung một số, khối dở thì sửa tay.", "When information <b>cannot be merged</b> from two halves (like counting values equal to v), use <b>square root blocks</b>: one shared number for whole blocks, by hand for the edges."], { s: last, done: [...done] });
    return { nums1, n, size, K, plan, answer, steps, deep: Math.min(4, size) };
  },

  draw(st, g, { nums1, n, size, K, plan }) {
    const { W } = g, side = W >= 640, s = st.s; if (!s) { g.text("floor", 0, 120, ""); return; }
    const gap = 6, a = Math.min(side ? 58 : 44, (W - 6 - gap * (K - 1)) / n), all = n * a + gap * (K - 1), x0 = W / 2 - all / 2, X = (i) => x0 + (i + .5) * a + Math.floor(i / size) * gap, B = a - 6, fs = (t, w, m) => Math.min(m, w * 1.65 / String(t).length), y1 = 20, y2 = 82, deep = Math.min(4, size), H = 278 + Math.max(0, deep - 3) * 22;
    nums1.forEach((v, i) => g.box("a" + i, W / 2 + (i - (nums1.length - 1) / 2) * 44, y1, 36, 30, { t: v, size: fs(v, 34, 16), bold: true, r: 7, c: "g4", fill: st.block !== undefined ? "solid" : "tint" }));
    if (st.range) g.box("range", (X(st.range[0]) + X(st.range[1])) / 2, y2, X(st.range[1]) - X(st.range[0]) + a + 2, 44, { c: "g1", fill: "tint", dash: true, r: 9, layer: 0 });
    s.arr.forEach((v, i) => { const b = Math.floor(i / size), hit = st.block === b && st.hits.includes(v), ed = st.edge?.includes(i); g.box("n" + i, X(i), y2, B, 32, { t: v, size: fs(v, B, 17), bold: true, r: 6, c: ed ? "g1" : hit ? "g2" : "g0", fill: ed || hit ? "solid" : "pane", dim: st.block !== undefined && st.block !== b && .5 }); g.text("i" + i, X(i), y2 - 27, i, { size: Math.min(12, a * .34), c: "soft" }); });
    if (st.plainRow) { g.text("cap", W / 2, y2 + 36, ["trên: dãy ngắn, dưới: dãy dài", "above: the short row, below: the long row"], { size: side ? 14 : 13, c: "soft" }); }
    else for (let b = 0; b < K; b++) {
      const lo = b * size, hi = Math.min(n, lo + size) - 1, cx = (X(lo) + X(hi)) / 2, bw = X(hi) - X(lo) + a - 2, on = st.block === b, fu = st.full?.includes(b), dim = st.block !== undefined && !on && .5, cw = Math.min(bw - 6, 92);
      g.box("blk" + b, cx, 160 + (deep - 3) * 11, bw, 108 + (deep - 3) * 22, { c: on ? "g3" : "line", fill: "pane", r: 9, on, layer: 0, dim });
      g.box("lz" + b, cx, 120, cw, 22, { t: `+${s.lazy[b]}`, size: fs("+" + s.lazy[b], cw, 14), bold: true, r: 6, c: fu ? "g1" : "g3", fill: fu ? "solid" : s.lazy[b] ? "tint" : "pane", dim });
      s.cnt[b].slice(0, deep).forEach(([v, c], z) => { const hit = on && st.hits.includes(v); g.box(`t${b}-${z}`, cx, 146 + z * 22, cw, 19, { t: `${v} : ${c}`, size: fs(v + " : " + c, cw, 13), bold: hit, r: 4, c: hit ? "g2" : "line", fill: hit ? "solid" : "pane", dim }); });
    }
    const m = plan.length, y = H - 22, bw = Math.min(side ? 130 : 86, (W - 4) / m);
    plan.forEach((q, i) => { const d = st.done[i], ok = d !== undefined, t = q[0] === 1 ? `${q[1]}–${q[2]} +${q[3]}` : `= ${q[1]}${ok ? ` : ${d}` : " ?"}`; g.box("q" + i, W / 2 + (i - (m - 1) / 2) * bw, y, bw - 5, 28, { t, size: fs(t, bw - 8, 13.5), bold: ok || st.q === i, r: 7, c: ok ? "g2" : st.q === i ? "g1" : "g0", fill: ok ? "tint" : "pane", on: st.q === i }); });
    if (!st.plainRow) g.text("cap", W / 2, y - 28, ["dưới mỗi khối: cộng chung, rồi số đã ghi : mấy lần", "in each block: shared add, then stored value : count"], { size: side ? 14 : 12, c: "soft" });
    g.text("floor", 0, H, "");
  },
};
