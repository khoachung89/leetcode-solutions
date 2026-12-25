const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1382, Balance a Binary Search Tree. Forget the old shape and keep only the values. Read left to right, a search tree is already sorted; then the middle of every stretch becomes the root of that stretch. Viewers play, pause, step or scrub, switch language, change speed and try random small lopsided search trees.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[30, 4, 37, null, 9, null, 41, null, 15, null, null, null, 22]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, null, 2, null, 3, null, 4]] },
    ex1: { name: ["Lệch hẳn sang trái", "Leaning all the way left"], input: [[6, 5, null, 4, null, 3, null, 2, null, 1]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 9), S = new Set(); while (S.size < n) S.add(r(1, 40)); const N = []; for (const v of S) { const z = { v, l: null, r: null }; if (N.length) { let c = N[0]; for (;;) { const s = v < c.v ? "l" : "r"; if (!c[s]) { c[s] = z; break; } c = c[s]; } } N.push(z); } const out = [], q = [N[0]]; while (q.length) { const z = q.shift(); if (!z) { out.push(null); continue; } out.push(z.v); q.push(z.l, z.r); } while (out[out.length - 1] === null) out.pop(); return [out];
  },
  code: [
    ["dãy = đọc cây theo thứ tự trái, gốc, phải          (tăng dần sẵn)", "list = read the tree left, root, right          (already increasing)"],
    ["dựng(đầu, cuối):", "build(from, to):"],
    ["    đoạn rỗng     →     không có nút", "    empty stretch     →     no node"],
    ["    số ở giữa đoạn làm gốc", "    the middle value becomes the root"],
    ["    nửa trái dựng cây con trái,     nửa phải dựng cây con phải", "    the left half builds the left subtree,     the right half the right one"],
    ["trả về dựng(cả dãy)", "return build(whole list)"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], p: -1, d: 0, l: -1, r: -1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (const s of ["l", "r"]) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], p: q0[h], d: N[q0[h]].d + 1, l: -1, r: -1 }); N[q0[h]][s] = N.length - 1; q0.push(N.length - 1); } i++; }
    const n = N.length, io = [], sk = []; let c = 0; while (sk.length || c >= 0) { while (c >= 0) { sk.push(c); c = N[c].l; } c = sk.pop(); io.push(c); c = N[c].r; } const rk = Array(n); io.forEach((i, k) => { rk[i] = k; }); const V = io.map((i) => N[i].v); for (let i = 1; i < n; i++) if (V[i] <= V[i - 1]) throw new Error("not a search tree"); const D = Math.max(...N.map((t) => t.d)) + 1, hh = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) hh[i] = 1 + Math.max(N[i].l < 0 ? 0 : hh[N[i].l], N[i].r < 0 ? 0 : hh[N[i].r]); const df = N.map((t) => Math.abs((t.l < 0 ? 0 : hh[t.l]) - (t.r < 0 ? 0 : hh[t.r]))), bw = df.indexOf(Math.max(...df)), bad = df[bw] > 1;
    const nd = Array(n), np = Array(n), kl = Array(n).fill(-1), kr = Array(n).fill(-1), LV = []; const bd = (a, b, p, d) => { if (a > b) return -1; const m = (a + b) >> 1; nd[m] = d; np[m] = p; (LV[d] = LV[d] || []).push([a, b, m]); kl[m] = bd(a, m - 1, m, d + 1); kr[m] = bd(m + 1, b, m, d + 1); return m; }; const rt = bd(0, n - 1, -1, 0), D2 = LV.length, answer = []; { const q = [rt]; while (q.length) { const z = q.shift(); if (z < 0) { answer.push(null); continue; } answer.push(V[z]); q.push(kl[z], kr[z]); } while (answer[answer.length - 1] === null) answer.pop(); }
    const sm = n <= 11 && D <= 8 && V.every((v) => v <= 999);
    push(0, ["Cho cây tìm kiếm bớt lệch", "Balance a lopsided search tree"], ["Dựng lại cây với <b>đúng các giá trị đó</b>, sao cho ở mọi nút, hai bên cao thấp chênh nhau <b>không quá 1</b>.", "Rebuild the tree with <b>the same values</b> so that at every node the two sides differ in height by <b>at most 1</b>."], { m: 0, w: bad ? bw : -1 });
    push(0, D === D2 ? [`Cao ${num(D)} tầng`, `${numE(D)} level${es(D)} high`] : [`Từ ${num(D)} tầng còn ${num(D2)}`, `From ${numE(D)} levels to ${numE(D2)}`], ["Có thể có nhiều cây đúng, trả về cây nào cũng được.", "Several trees may be correct; any one will do."], { m: 2, k: D2 });
    push(1, ["Xoay từng chỗ bị lệch?", "Rotate each lopsided spot?"], [`${bad && sm ? `Ở nút ${N[bw].v}, hai bên chênh nhau ${df[bw]} tầng. ` : ""}Sửa bằng phép xoay thì được, nhưng <b>nhiều trường hợp</b> và rất dễ sai.`, `${bad && sm ? `At node ${N[bw].v} the sides differ by ${df[bw]} levels. ` : ""}Rotations can fix it, but there are <b>many cases</b> and it is easy to slip.`], { m: 0, w: bad ? bw : -1 });
    push(2, ["Bỏ hình cũ, chỉ giữ các giá trị", "Drop the old shape, keep the values"], ["Đọc cây theo thứ tự <b>trái, gốc, phải</b> thì được dãy tăng dần sẵn, không cần sắp xếp.", "Read the tree <b>left, root, right</b> and the values come out already sorted."], { m: 1, lines: [0] });
    if (sm) LV.forEach((lv, d) => push(2, d === 0 ? [`Số ở giữa làm gốc: ${V[lv[0][2]]}`, `The middle one is the root: ${V[lv[0][2]]}`] : [`Tầng ${d + 1}: ${lv.map((x) => V[x[2]]).join(", ")}`, `Level ${d + 1}: ${lv.map((x) => V[x[2]]).join(", ")}`], d === 0 ? ["Hai bên của nó có số lượng <b>chênh nhau tối đa 1</b>, nên cây sẽ cân.", "The counts on its two sides <b>differ by at most 1</b>, so the tree will be balanced."] : [`${lv.length === 1 ? "Đoạn còn lại" : "Mỗi đoạn còn lại"} lại lấy số ở giữa làm gốc của đoạn đó.`, `${lv.length === 1 ? "The remaining stretch" : "Every remaining stretch"} again takes its middle as its own root.`], { m: 2, k: d + 1, f: d, lines: d ? [3, 4] : [1, 3] })); else push(2, ["Lấy giữa, rồi làm tiếp hai nửa", "Take the middle, then both halves"], ["Mỗi giá trị thành đúng một nút.", "Each value becomes exactly one node."], { m: 1, lines: [1, 2, 3, 4] });
    end([`Cây mới cao <b>${num(D2)}</b> tầng.`, `The new tree has <b>${numE(D2)}</b> level${es(D2)}.`], ["Đọc một lượt, dựng mỗi nút một lần: <b>O(n)</b>.", "One read, one node per value: <b>O(n)</b>."], ["Khó sửa cái cũ? Thử <b>tháo ra rồi lắp lại</b> từ đầu.", "Hard to repair? Try <b>taking it apart and rebuilding</b>."], { m: 2, k: D2, lines: [5] });
    return { answer, steps, V: sm ? V : [], od: sm ? io.map((i) => [N[i].d, N[i].p < 0 ? -1 : rk[N[i].p]]) : [], nd: sm ? nd : [], np: sm ? np : [], bk: rk[bw], n, D, D2, sm, D2v: num(D2), D2e: numE(D2), answer };
  },

  draw(st, g, { V, od, nd, np, bk, n, D, D2, sm, D2v, D2e }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(cây quá lớn để vẽ)", "(tree too large to draw)"]); else { const cw = Math.min(54, (W - 24) / n), X = (k) => W / 2 + (k - (n - 1) / 2) * cw, r = Math.max(12, Math.min(17, cw / 2 - 1)), dy = 46, y0 = y + r + 4, Y = (d) => y0 + d * dy, wt = Math.max(D - 1, D2), sz = Math.min(16, r + 1), dep = (i) => (st.m === 0 ? od[i][0] : st.m === 2 && nd[i] < st.k ? nd[i] : wt); if (st.m === 0) od.forEach(([d, p], i) => { if (p >= 0) g.line("e" + i, X(p), Y(d - 1), X(i), Y(d), { c: "soft", w: 2 }); }); if (st.m === 2) nd.forEach((d, i) => { if (np[i] >= 0 && d < st.k) g.line("e" + i, X(np[i]), Y(d - 1), X(i), Y(d), { c: d === st.f ? "g2" : "soft", w: 2.4 }); }); V.forEach((v, i) => { const wa = dep(i) === wt && st.m !== 0, nw = st.m === 2 && st.f != null && nd[i] === st.f, bd = st.m === 0 && st.w >= 0 && i === bk; g.box("n" + i, X(i), Y(dep(i)), 2 * r, 2 * r, { t: String(v), size: v > 99 ? 12 : sz, bold: true, r: wa ? 6 : r, c: bd ? "red" : wa ? "g0" : st.m === 0 ? "g0" : nw ? "g1" : "g2", fill: "tint", on: nw || bd }); }); y = Y(wt) + r + 8; }
    if (st.done) ans([`cao ${D2v} tầng`, `${D2e} level${D2 === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
