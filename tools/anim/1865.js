const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1865, Finding Pairs With a Certain Sum. Only the long second array changes, so keep a count of its values. A query then walks the short first array and looks up what each number still needs. Viewers play, pause, step or scrub, switch language, change speed and try random two arrays and calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["FindSumPairs", "count", "add", "count", "add", "count"], [[[1, 2, 2, 4], [3, 1, 5, 3, 2]], [5], [1, 2], [5], [4, 3], [7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["FindSumPairs", "count", "add", "count", "count", "add", "add", "count"], [[[1, 1, 2, 2, 2, 3], [1, 4, 5, 2, 5, 4]], [7], [3, 2], [8], [4], [0, 1], [1, 1], [7]]] },
    ex1: { name: ["Một phần tử mỗi bên", "One element each"], input: [["FindSumPairs", "count", "count", "add", "count", "count"], [[[5], [5]], [10], [9], [0, 1], [10], [11]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 7), o = ["FindSumPairs"], a = [[arr(r(1, 5), () => r(1, 6)), arr(m, () => r(1, 6))]]; for (let q = r(2, 6); q--;) { if (r(0, 1)) { o.push("count"); a.push([r(3, 12)]); } else { o.push("add"); a.push([r(0, m - 1), r(1, 4)]); } } return [o, a];
  },
  code: [
    ["khởi tạo:     đếm[v] = số lần v xuất hiện trong nums2", "setup:     freq[v] = how often v occurs in nums2"],
    ["add(i, val):     đếm[nums2[i]] − 1", "add(i, val):     freq[nums2[i]] − 1"],
    ["    nums2[i] + val,     đếm[nums2[i]] + 1", "    nums2[i] + val,     freq[nums2[i]] + 1"],
    ["count(tổng):     với mỗi x trong nums1:", "count(total):     for each x in nums1:"],
    ["    cộng thêm đếm[tổng − x]", "    add freq[total − x]"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = args[0][0], B0 = args[0][1], B = B0.slice(), n = A.length, m = B.length, F = new Map(), inc = (v, d) => { F.set(v, (F.get(v) || 0) + d); if (!F.get(v)) F.delete(v); }, fs = () => [...F].sort((a, b) => a[0] - b[0]); B.forEach((v) => inc(v, 1)); const F0 = fs(), answer = [null], log = []; for (let q = 1; q < ops.length; q++) { const g = args[q]; if (ops[q] === "add") { const old = B[g[0]]; inc(old, -1); B[g[0]] += g[1]; inc(B[g[0]], 1); answer.push(null); if (log.length < 12) log.push({ add: true, g, old, nw: B[g[0]], B: B.slice(), F: fs() }); } else { const L = A.map((x) => F.get(g[0] - x) || 0), t = L.reduce((a, b) => a + b, 0); answer.push(t); if (log.length < 12) log.push({ g, L, t, B: B.slice(), F: fs() }); } } const sm = n <= 8 && m <= 9 && Math.max(...log.flatMap((l) => l.B), ...A) <= 999, cs = answer.filter((x) => x != null);
    push(0, ["Đếm cặp có tổng cho trước", "Count pairs with a given sum"], ["<b>count(t)</b>: có bao nhiêu cặp, một số ở nums1 và một số ở nums2, cộng lại bằng t? <b>add(i, v)</b> cộng v vào nums2[i].", "<b>count(t)</b>: how many pairs, one from nums1 and one from nums2, sum to t? <b>add(i, v)</b> adds v to nums2[i]."], { B: B0 });
    push(0, ["Hai mảng rất khác nhau", "Two very different arrays"], ["nums1 ngắn (tới 1.000) và <b>không bao giờ đổi</b>. nums2 dài (tới 100.000) và bị sửa.", "nums1 is short (up to 1,000) and <b>never changes</b>. nums2 is long (up to 100,000) and gets edited."], { B: B0 });
    push(1, ["Duyệt mọi cặp mỗi lần hỏi?", "Go through all pairs per query?"], [`Ở đây mới ${num(n)} × ${num(m)} = ${num(n * m)} cặp, nhưng giới hạn là <b>100 triệu cặp</b> cho một lần hỏi.`, `Here it is only ${numE(n)} × ${numE(m)} = ${numE(n * m)} pairs, but the limits allow <b>100 million</b> per query.`], { B: B0 });
    push(2, ["Đếm các giá trị của nums2", "Count the values in nums2"], ["Với mỗi x của nums1, chỉ cần biết <b>có mấy số t − x</b> bên kia. Đếm mảng dài, duyệt mảng ngắn.", "For each x in nums1 we only need <b>how many t − x</b> are on the other side. Count the long array, walk the short one."], { B: B0, F: F0, lines: [0] });
    if (sm) log.forEach((l) => push(2, l.add ? [`add(${l.g.join(", ")}): ${l.old} thành ${l.nw}`, `add(${l.g.join(", ")}): ${l.old} becomes ${l.nw}`] : [`count(${l.g[0]}) → ${l.t}`, `count(${l.g[0]}) → ${l.t}`], l.add ? [`Bảng đếm: bớt một số ${l.old}, thêm một số ${l.nw}. Chỉ <b>hai phép sửa</b>.`, `In the table: one ${l.old} less, one ${l.nw} more. Just <b>two updates</b>.`] : [`Mỗi x cần ${l.g[0]} − x. Tra bảng rồi cộng: ${l.L.join(" + ")} = <b>${l.t}</b>.`, `Each x needs ${l.g[0]} − x. Look up and add: ${l.L.join(" + ")} = <b>${l.t}</b>.`], { B: l.B, F: l.F, i: l.add ? l.g[0] : null, hv: l.add ? [l.old, l.nw] : null, t: l.add ? null : l.g[0], L: l.L || null, lines: l.add ? [1, 2] : [3, 4] })); else push(2, ["Mỗi lệnh vài thao tác", "A few steps per call"], ["add sửa hai ô đếm, count duyệt nums1.", "add changes two counts, count walks nums1."], { B, F: [], lines: [1, 2, 3, 4] });
    end([cs.length <= 8 ? `Các lần đếm: <b>${cs.join(", ") || "không có"}</b>.` : `Đã trả lời ${num(cs.length)} lần đếm.`, cs.length <= 8 ? `The counts: <b>${cs.join(", ") || "none"}</b>.` : `${numE(cs.length)} counts answered.`], ["add: <b>O(1)</b>. count: <b>O(độ dài nums1)</b>.", "add: <b>O(1)</b>. count: <b>O(length of nums1)</b>."], ["Đọc kĩ giới hạn: <b>mảng nào dài, mảng nào bị sửa</b> sẽ quyết định cách lưu.", "Read the limits: <b>which array is long and which one changes</b> decides what to store."], { B, F: [], lines: [4] });
    return { answer, steps, A: sm ? A : [], n, m, sm, cs: cs.length && cs.length <= 8 ? cs.join(", ") : "✓", answer };
  },

  draw(st, g, { A, n, m, sm, cs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { const lab = 50, u = Math.min(38, (W - lab - 14) / Math.max(n, m)), x0 = (W - lab - u * Math.max(n, m)) / 2 + lab, X = (i) => x0 + (i + 0.5) * u, row = (key, yy, name, L, look, h) => { g.text(key + "n", x0 - 28, yy, name, { size: 13, bold: true, c: "soft" }); L.forEach((v, i) => { const [c, f, on] = look(v, i); g.box(key + i, X(i), yy, u - 5, h, { t: String(v), size: String(v).length > 2 ? 12.5 : 16, bold: true, r: 6, c, fill: f, on }); }); }; let yy = y + 20; row("a", yy, ["nums1", "nums1"], A, () => ["g0", "tint", false], 30); if (st.L) { yy += 34; row("q", yy, ["cần", "need"], A.map((x) => st.t - x), (v) => ["g1", "pane", false], 26); yy += 31; row("c", yy, ["có", "have"], st.L, (v) => [v ? "g2" : "line", v ? "tint" : "pane", v > 0], 26); } yy += 42; row("b", yy, ["nums2", "nums2"], st.B, (v, i) => (st.i === i ? ["g1", "tint", true] : st.t != null && A.some((x) => st.t - x === v) ? ["g2", "tint", false] : ["g3", "pane", false]), 30); y = yy + 24; if (st.F && st.F.length) chips("f", st.F.map(([v, c]) => `${v} × ${c}`), (v, i) => { const k = st.F[i][0]; return st.hv && st.hv.includes(k) ? "g1!" : st.t != null && A.some((x) => st.t - x === k) ? "g2" : "g3"; }, { size: 14, h: 27 }); }
    if (st.done) ans(cs);
    g.text("floor", 0, y, "");
  },
};
