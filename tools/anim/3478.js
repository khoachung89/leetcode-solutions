const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3478, Choose K Elements With Maximum Sum. Walk the indexes in order of nums1, and the allowed partners are exactly those already passed. A small heap keeps the k largest of their nums2 values, and equal nums1 values must wait for each other. Viewers play, pause, step or scrub, switch language, change speed and try random paired arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 1, 5, 2, 3], [10, 20, 30, 40, 25, 50], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 1, 5, 3], [10, 20, 30, 40, 50], 2] },
    ex1: { name: ["Bằng nhau hết", "All equal"], input: [[2, 2, 2, 2], [3, 1, 2, 3], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6); return [arr(n, () => r(1, 6)), arr(n, () => r(1, 20)), r(1, 3)];
  },
  code: [
    ["xếp các chỉ số theo nums1 tăng dần,   heap = rỗng,   tổng = 0", "order the indexes by nums1 ascending,   heap = empty,   total = 0"],
    ["với mỗi nhóm chỉ số có nums1 bằng nhau:", "for each group of indexes with equal nums1:"],
    ["    đáp án của cả nhóm = tổng", "the answer of the whole group = total"],
    ["    với mỗi chỉ số trong nhóm:   thêm nums2 vào heap và vào tổng", "    for each index in the group:   add nums2 to the heap and to total"],
    ["        heap có hơn k số:   bỏ số nhỏ nhất,   trừ khỏi tổng", "        heap holds more than k:   drop the smallest,   subtract it from total"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((_, i) => i).sort((a, b) => A[a] - A[b]), answer = Array(n).fill(0), T = [], sm = n <= 7; let tot = 0, H = []; const ins = (v) => { let l = 0, h = H.length; while (l < h) { const m = (l + h) >> 1; if (H[m] < v) l = m + 1; else h = m; } H.splice(l, 0, v); }; let i = 0; while (i < n) { let j = i; while (j < n && A[O[j]] === A[O[i]]) answer[O[j++]] = tot; const gr = [i, j], b4 = [...H.slice(0, 9)], t0 = tot, out = [], add = []; for (let t = i; t < j; t++) { const v = B[O[t]]; ins(v); tot += v; add.push(v); if (H.length > k) { const x = H.shift(); tot -= x; out.push(x); } } if (sm) T.push({ gr, v: A[O[i]], b4, t0, H: [...H], tot, out, add }); i = j; } const i0 = O[n - 1], ok = A.map((v, x) => (v < A[i0] ? x : -1)).filter((x) => x >= 0);
    push(0, ["Chỉ được chọn những chỗ nhỏ hơn", "Pick only from smaller ones"], [`Với mỗi i: trong các j có nums1[j] < nums1[i], chọn tối đa <b>${num(k)}</b> số nums2 sao cho tổng lớn nhất.`, `For each i: among j with nums1[j] < nums1[i], pick at most <b>${numE(k)}</b> nums2 value${es(k)} with the largest sum.`], { raw: true });
    push(0, [`Ví dụ nums1 = ${num(A[i0])}`, `For example nums1 = ${numE(A[i0])}`], [`Có ${num(ok.length)} chỗ nhỏ hơn, tổng lớn nhất là <b>${num(answer[i0])}</b>.`, `${numE(ok.length)} smaller place${es(ok.length)}; the largest sum is <b>${numE(answer[i0])}</b>.`], { raw: true, ex: i0, ok });
    push(1, ["Mỗi i lọc lại rồi sắp xếp?", "Filter and sort for every i?"], ["Mất <b>O(n² log n)</b>, quá chậm với 100.000 phần tử.", "That is <b>O(n² log n)</b>, too slow for 100,000 elements."], { raw: true });
    push(1, ["Cho cả các số bằng nhau vào?", "Let equal ones count too?"], ["Sai. Phải <b>nhỏ hơn hẳn</b>, bằng nhau thì không được.", "Wrong. It must be <b>strictly smaller</b>; equal is not allowed."], { raw: true });
    push(2, ["Xếp theo nums1 tăng dần", "Order by nums1"], ["Giờ các chỗ được phép chọn của một cột là <b>mọi cột bên trái</b> có nums1 nhỏ hơn.", "Now a column may pick from <b>the columns on its left</b> with smaller nums1."], { dn: 0, H: [], tot: 0, lines: [0] });
    T.forEach((t) => { const c = t.gr[1] - t.gr[0]; push(2, c > 1 ? [`${num(c)} cột có nums1 = ${num(t.v)}: đáp án ${num(t.t0)}`, `${numE(c)} columns with nums1 = ${numE(t.v)}: answer ${numE(t.t0)}`] : [`nums1 = ${num(t.v)}: đáp án ${num(t.t0)}`, `nums1 = ${numE(t.v)}: answer ${numE(t.t0)}`], t.b4.length ? [`Heap đang giữ ${num(t.b4.length)} số lớn nhất ở bên trái, tổng <b>${num(t.t0)}</b>.${c > 1 ? " Cả nhóm dùng chung." : ""}`, `The heap holds the largest ${numE(t.b4.length)} from the left, total <b>${numE(t.t0)}</b>.${c > 1 ? " The group shares it." : ""}`] : ["Chưa có cột nào nhỏ hơn, tổng bằng 0.", "Nothing smaller yet, so the total is 0."], { dn: t.gr[1], gr: t.gr, H: t.b4, tot: t.t0, lines: [1, 2] }); if (t.gr[1] < n) push(2, [`Giờ mới thêm ${t.add.map((v) => num(v)).join("; ")}`, `Only now add ${t.add.map((v) => numE(v)).join("; ")}`], t.out.length ? [`Vượt quá ${num(k)} số nên bỏ số nhỏ nhất: <b>${t.out.map((v) => num(v)).join("; ")}</b>.`, `More than ${numE(k)}, so drop the smallest: <b>${t.out.map((v) => numE(v)).join("; ")}</b>.`] : [`Heap có ${num(t.H.length)} số, chưa vượt ${num(k)}.`, `The heap holds ${numE(t.H.length)}, not above ${numE(k)}.`], { dn: t.gr[1], gr: t.gr, add: true, nw: t.add, out: t.out, H: t.H, tot: t.tot, lines: [3, 4] }); });
    end(sm ? [`[${answer.map((v) => num(v)).join("; ")}]`, `[${answer.map((v) => numE(v)).join("; ")}]`] : ["Đã tính xong mọi chỉ số.", "Every index is done."], ["Sắp xếp và heap: <b>O(n log n)</b>.", "Sorting plus a heap: <b>O(n log n)</b>."], ["Điều kiện <b>nhỏ hơn</b>? Sắp xếp để tập được phép chỉ lớn dần.", "A <b>smaller than</b> condition? Sort, so the allowed set only grows."], { raw: true, all: true, lines: [2] });
    return { answer, steps, A, B, k, O, sm };
  },

  draw(st, g, { A, B, k, O, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(arrays too long to draw)"]); else { const ix = st.raw ? A.map((_, i) => i) : O, dn = st.raw ? 0 : st.dn, inG = (j) => st.gr && j >= st.gr[0] && j < st.gr[1]; table("t", [ix.map((i) => A[i]), ix.map((i) => B[i]), ix.map((i, j) => (st.all || j < dn ? answer[i] : st.ex === i ? answer[i] : ""))], (v, i, j) => { const q = ix[j]; if (st.raw) return st.all ? (i === 2 ? "g2" : "") : st.ex != null ? (q === st.ex ? "g1!" : st.ok.includes(q) && i < 2 ? "g0" : "-") : ""; if (i === 2) return v === "" ? "~" : "g2" + (inG(j) && !st.add ? "!" : ""); if (inG(j)) return st.add && i === 0 ? "g1" : "g1!"; return j < dn ? "g0" : ""; }, { top: ix.map(String), side: ["nums1", "nums2", ["đáp án", "answer"]], sw: 62, max: 48, h: 33, size: 16 }); note("n", st.raw ? ["hàng trên cùng: chỉ số gốc", "top row: original index"] : ["đã xếp theo nums1; trên cùng: chỉ số gốc", "sorted by nums1; top: original index"], { size: 13 });
    if (st.H) { note("hn", [`heap, giữ nhiều nhất ${k} số:`, `heap, at most ${k}:`], { size: 13 }); chips("h", st.H.length ? [...st.H, ...(st.out || []).map((v) => `✗ ${v}`)] : [["trống", "empty"]], (v, i) => (!st.H.length ? "-" : i >= st.H.length ? "red~" : "g3" + ((st.nw || []).includes(v) ? "!" : "")), { size: 15 }); chips("z", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g4"); } }
    if (st.done) ans(sm ? [`[${answer.join(", ")}]`, `[${answer.join(", ")}]`] : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
