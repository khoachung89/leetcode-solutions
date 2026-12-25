const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2261, K Divisible Elements Subarrays. Read every subarray as a path from the root of a tree. Equal subarrays walk the same path, so each newly made node is one new subarray. Stop a path when it holds too many divisible numbers. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 3, 1, 2], 1, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 3, 2, 2], 2, 2] },
    ex1: { name: ["Bốn số giống nhau", "Four equal numbers"], input: [[1, 1, 1, 1], 1, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(n, () => r(1, 3)), r(1, Math.min(3, n)), r(1, 3)];
  },
  code: [
    ["cây = chỉ có gốc,     đếm = 0", "tree = just the root,     count = 0"],
    ["với mỗi điểm đầu i:     đứng ở gốc,   chia_hết = 0", "for each start i:     stand at the root,   divisible = 0"],
    ["    với j từ i trở đi:", "    for j from i on:"],
    ["        nums[j] chia hết cho p:   chia_hết += 1;     quá k thì dừng", "        nums[j] is divisible by p:   divisible += 1;     more than k, then stop"],
    ["        chưa có nhánh nums[j]:   tạo nút mới,   đếm += 1", "        no branch nums[j] yet:   make a new node,   count += 1"],
    ["        bước xuống nhánh đó", "        step down that branch"],
    ["trả về đếm", "return count"],
  ],

  record([A, k, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, par = [-1], val = [0], kid = [new Map()], T = []; let tot = 0; for (let i = 0; i < n; i++) { let u = 0, d = 0, cut = null; const nw = [], ol = []; for (let j = i; j < n; j++) { if (A[j] % p === 0 && ++d > k) { cut = j; break; } tot++; let v = kid[u].get(A[j]); if (v === undefined) { v = par.length; par.push(u); val.push(A[j]); kid.push(new Map()); kid[u].set(A[j], v); nw.push(v); } else ol.push(v); u = v; } if (n <= 8) T.push({ i, nw, ol, cut, c: par.length - 1, end: cut ?? n }); } const answer = par.length - 1, dep = par.map(() => 0); par.forEach((q, i) => { if (q >= 0) dep[i] = dep[q] + 1; }); const lv = kid.filter((q) => !q.size).length, sm = n <= 8 && par.length <= 24 && lv <= 9 && Math.max(...dep) <= 6;
    push(0, ["Đếm các mảng con khác nhau", "Count the different subarrays"], [`Mảng con được chứa <b>tối đa ${num(k)}</b> số chia hết cho ${num(p)}. Hai mảng con nội dung giống nhau chỉ tính một.`, `A subarray may hold <b>at most ${numE(k)}</b> number${es(k)} divisible by ${numE(p)}. Two with equal content count once.`], { c: 0 });
    push(0, [`Có ${num(answer)} mảng con`, `${numE(answer)} subarray${es(answer)}`], [`Các số chia hết cho ${num(p)} được tô cam.`, `Numbers divisible by ${numE(p)} are orange.`], { c: 0 });
    push(1, ["Đếm mọi mảng con hợp lệ?", "Count every valid subarray?"], tot > answer ? [`Có <b>${num(tot)}</b> mảng con hợp lệ, nhưng nhiều cái <b>trùng nội dung</b>. Lưu hết ra để so thì tốn chỗ.`, `There are <b>${numE(tot)}</b> valid ones, but some have <b>equal content</b>. Storing them all to compare is costly.`] : ["Lần này không trùng cái nào. Khi có trùng thì phải <b>nhận ra và bỏ bớt</b>.", "None repeats here. When some do, they must be <b>recognised and skipped</b>."], { c: 0 });
    push(2, ["Mỗi mảng con là một đường đi trong cây", "Each subarray is a path in a tree"], ["Đi từ gốc, mỗi bước theo một số. Mảng con giống nhau thì <b>đi cùng đường</b>, nên nút mới = mảng con mới.", "Start at the root and follow one number per step. Equal subarrays <b>take the same path</b>, so a new node = a new subarray."], { c: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Bắt đầu ở vị trí ${t.i}: ${t.nw.length} nút mới`, `Start at position ${t.i}: ${t.nw.length} new`], [`${t.ol.length ? `${t.ol.length} bước đầu đi lại đường cũ. ` : ""}${t.cut != null ? `Dừng trước số ${A[t.cut]} vì sẽ có ${k + 1} số chia hết cho ${p}.` : "Đi tới hết mảng."} Tổng: <b>${t.c}</b>.`, `${t.ol.length ? `The first ${t.ol.length} step${es(t.ol.length)} reuse${t.ol.length === 1 ? "s" : ""} an old path. ` : ""}${t.cut != null ? `Stop before ${A[t.cut]}, it would make ${k + 1} divisible by ${p}.` : "It runs to the end."} Total: <b>${t.c}</b>.`], { c: t.c + 1, i: t.i, end: t.end, nw: t.nw, ol: t.ol, lines: t.cut != null ? [1, 2, 3, 4, 5] : [1, 2, 4, 5] })); else push(2, ["Mỗi điểm đầu đi một đường", "One walk per start"], ["Chỉ nút mới tạo mới được đếm.", "Only newly made nodes are counted."], { lines: [1, 2, 3, 4, 5] });
    end([`Có <b>${num(answer)}</b> mảng con khác nhau.`, `<b>${numE(answer)}</b> different subarray${es(answer)}.`], ["Mỗi cặp đầu, cuối đi một bước: <b>O(n²)</b>.", "One step per start and end: <b>O(n²)</b>."], ["Nhiều dãy chung phần đầu? <b>Cây tiền tố</b> gộp chúng lại.", "Many sequences sharing a beginning? A <b>prefix tree</b> merges them."], { c: par.length, lines: [6] });
    return { answer, steps, A: n <= 8 ? A : [], p0: p, par: sm ? par : [], val: sm ? val : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, p0, par, val, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const tree = (k, par, f = () => "", o = {}) => { const n = par.length, r = o.r || 16, kids = par.map(() => []), dep = Array(n).fill(0), px = Array(n), root = par.findIndex((p) => p < 0); par.forEach((p, i) => { if (p >= 0) kids[p].push(i); }); let leaf = 0; const go = (u, d) => { dep[u] = d; if (!kids[u].length) px[u] = leaf++; else { kids[u].forEach((v) => go(v, d + 1)); px[u] = (px[kids[u][0]] + px[kids[u].at(-1)]) / 2; } }; go(root, 0); const ww = Math.min(o.w || W - 10, leaf * (o.gap || 64)), dy = o.dy || 54, X = (i) => (o.x || W / 2) - ww / 2 + (px[i] + .5) * ww / leaf, y0 = y + r + 3, Y = (i) => y0 + dep[i] * dy; par.forEach((p, i) => { if (p >= 0) { const s = look(o.e ? o.e(i) : ""); g.line(k + "e" + i, X(p), Y(p), X(i), Y(i), { c: s.c, w: s.on ? 4 : 2, dim: s.dim, dash: s.dash }); } }); par.forEach((p, i) => { g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: o.t ? o.t(i) : i, size: o.size || 15, bold: true, r, ...look(f(i)) }); const s = o.sub && o.sub(i); if (s || s === 0) g.box(k + "s" + i, X(i), Y(i) + r + 11, String(g.t(s)).length * 7.6 + 8, 18, { t: s, size: 13, bold: true, r: 5, layer: 2, edge: 0, ink: o.subc || "ink" }); }); y = y0 + Math.max(...dep) * dy + r + (o.sub ? 22 : 8); return { X, Y, kids, dep }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (A.length) cells("a", A, (v, i) => { const inn = st.i != null && i >= st.i && i < st.end; return st.i != null && i === st.end ? "red~" : (v % p0 === 0 ? "g1" : inn ? "g0" : "") + (inn ? "!" : ""); }, { max: 42, h: 32 }); if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else if (st.c) { const nw = st.nw || [], ol = st.ol || []; tree("t", par, (i) => (i === 0 ? "soft" : i >= st.c ? "-" : nw.includes(i) ? "g2!" : ol.includes(i) ? "g0!" : "g3"), { t: (i) => (i ? String(val[i]) : "●"), r: 13, dy: 40, gap: 52, e: (i) => (i >= st.c ? "-" : nw.includes(i) ? "g2!" : ol.includes(i) ? "g0!" : "g3") }); note("lg", ["lục: nút mới, lam: đi lại đường cũ", "green: new nodes, blue: old path"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${out} mảng con`, `${outE} subarray${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
