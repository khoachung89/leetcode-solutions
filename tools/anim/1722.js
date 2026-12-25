const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1722, Minimize Hamming Distance After Swap Operations. Swaps that touch each other let values travel, so inside one linked group any order can be reached. Only the bag of values in each group matters, so match the bag against what the target needs. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and allowed swaps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5, 6], [5, 6, 1, 2, 3, 3], [[0, 2], [2, 4], [1, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4], [2, 1, 4, 5], [[0, 1], [2, 3]]] },
    ex1: { name: ["Không được đổi chỗ nào", "No swaps allowed"], input: [[1, 2, 3, 4], [1, 3, 2, 4], []] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7), E = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (r(0, 9) < 2) E.push([a, b]); return [arr(n, () => r(1, 4)), arr(n, () => r(1, 4)), E];
  },
  code: [
    ["gộp các chỉ số a, b của mọi cặp được đổi thành nhóm", "join the indices a, b of every allowed swap into groups"],
    ["túi[nhóm] = các giá trị của nguồn trong nhóm đó", "bag[group] = source values inside that group"],
    ["với mỗi chỗ i:", "for each index i:"],
    ["    túi của nhóm chứa i có đích[i]:     lấy ra một cái", "    the bag of i's group holds target[i]:     take one out"],
    ["    không có:     lệch + 1", "    it does not:     mismatches + 1"],
    ["trả về lệch", "return mismatches"],
  ],

  record([A, B, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = A.map((_, i) => i), fd = (x) => { while (P[x] !== x) { P[x] = P[P[x]]; x = P[x]; } return x; }, sm = n <= 9 && E.length <= 8 && Math.max(...A, ...B) <= 99, U = [], gp = () => { const id = {}; return A.map((_, i) => { const f = fd(i); if (id[f] == null) id[f] = Object.keys(id).length; return id[f]; }); }; E.forEach(([a, b]) => { const x = fd(a), z = fd(b), nw = x !== z; P[x] = z; if (sm) U.push({ a, b, nw, c: gp() }); }); const M = new Map(); A.forEach((v, i) => { const k = fd(i) * 100003 + v; M.set(k, (M.get(k) || 0) + 1); }); let answer = 0; const bad = []; B.forEach((v, i) => { const k = fd(i) * 100003 + v, c = M.get(k) || 0; if (c) M.set(k, c - 1); else { answer++; bad.push(i); } }); const g0 = A.map((_, i) => i), gf = sm ? gp() : [], ng = sm ? Math.max(...gf) + 1 : 0, now = A.filter((v, i) => v !== B[i]).length, pos = g0.slice(), R = []; if (sm) for (let q = 0; q < ng; q++) { const I = g0.filter((i) => gf[i] === q), left = I.slice(), miss = []; I.forEach((i) => { let k = left.findIndex((j) => j === i && A[j] === B[i]); if (k < 0) k = left.findIndex((j) => A[j] === B[i]); if (k >= 0) { pos[left[k]] = i; left.splice(k, 1); } else miss.push(i); }); miss.forEach((i) => { pos[left.shift()] = i; }); R.push({ q, I, miss, pos: pos.slice() }); }
    push(0, ["Đổi chỗ để giống đích nhất", "Swap to get closest to the target"], ["Chỉ được đổi chỗ ở <b>những cặp vị trí cho sẵn</b> (các cung), bao nhiêu lần cũng được. Ít nhất còn mấy chỗ lệch với đích?", "Only <b>the given pairs of positions</b> (arcs) may be swapped, any number of times. How few positions still differ from the target?"], { pos: g0, ar: true });
    push(0, [`Còn ${num(answer)} chỗ lệch`, `${numE(answer)} position${es(answer)} differ${answer === 1 ? "s" : ""}`], [`Lúc đầu lệch ${num(now)} chỗ.`, `At first ${numE(now)} differ${now === 1 ? "s" : ""}.`], { pos, mk: true, c: gf });
    push(1, ["Thử các chuỗi đổi chỗ?", "Try sequences of swaps?"], ["Có tới <b>n!</b> cách xếp. Mà hai chỗ <b>không có cung nối trực tiếp</b> vẫn đổi được cho nhau, qua một chỗ thứ ba.", "There may be <b>n!</b> arrangements. And two places <b>without a direct arc</b> can still trade through a third."], { pos: g0, ar: true });
    push(2, ["Nối nhau là một nhóm", "Linked positions form a group"], ["Trong một nhóm, đổi nhiều lần sẽ ra được <b>mọi thứ tự</b>. Nên chỉ cần biết nhóm có <b>những giá trị nào</b>.", "Within a group, repeated swaps reach <b>every order</b>. So only <b>which values</b> it holds matters."], { pos: g0, ar: true, lines: [0] });
    if (sm) { U.forEach((u) => push(2, [`Nối chỗ ${u.a} và ${u.b}`, `Join positions ${u.a} and ${u.b}`], u.nw ? ["Hai nhóm gộp thành một.", "Two groups become one."] : ["Đã cùng nhóm rồi.", "Already in one group."], { pos: g0, ar: true, c: u.c, on: [u.a, u.b], lines: [0] })); R.forEach((t) => push(2, [`Nhóm ${t.I.join(", ")}: lệch ${t.miss.length}`, `Group ${t.I.join(", ")}: ${t.miss.length} wrong`], [`Có ${t.I.map((i) => A[i]).join(", ")}, đích cần ${t.I.map((i) => B[i]).join(", ")}. ${t.miss.length ? `Thiếu <b>${t.miss.map((i) => B[i]).join(", ")}</b>.` : "Khớp hết."}`, `It has ${t.I.map((i) => A[i]).join(", ")}, the target needs ${t.I.map((i) => B[i]).join(", ")}. ${t.miss.length ? `Missing <b>${t.miss.map((i) => B[i]).join(", ")}</b>.` : "All match."}`], { pos: t.pos, c: gf, gi: t.q, lines: [1, 2, 3, ...(t.miss.length ? [4] : [])] })); } else push(2, ["Gộp nhóm rồi so hai túi", "Join groups, then compare bags"], ["Mỗi chỗ một lần tra túi.", "One bag lookup per position."], { pos: g0, lines: [0, 1, 2, 3, 4] });
    end([`Ít nhất còn <b>${num(answer)}</b> chỗ lệch.`, `At least <b>${numE(answer)}</b> position${es(answer)} must differ.`], ["Gộp nhóm gần như O(1) mỗi cặp: <b>O(n + m)</b>.", "Joining is nearly O(1) per pair: <b>O(n + m)</b>."], ["Được đổi chỗ nhiều lần? <b>Nối các chỗ thành nhóm</b>, trong nhóm thì thứ tự tự do.", "Swaps any number of times? <b>Link positions into groups</b>; order inside is free."], { pos, mk: true, c: gf, lines: [5] });
    return { answer, steps, A: sm ? A : [], B, E: sm ? E : [], n, sm, bad, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, B, E, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(arrays too large to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2", "soft", "ink", "g0", "g1"], sw = 44, u = Math.min(48, (W - sw - 12) / n), x0 = (W - sw - u * n) / 2 + sw - 6, X = (i) => x0 + (i + 0.5) * u, ys = y + 74, yt = ys + 54, col = (i) => (st.c ? C[st.c[i] % 9] : "g0"), at = []; st.pos.forEach((p, i) => { at[p] = A[i]; }); if (st.ar) E.forEach(([a, b], j) => { const [l, q] = a < b ? [a, b] : [b, a], on = st.on && st.on[0] === a && st.on[1] === b; g.line("e" + j, X(l), ys - 20, X(q), ys - 20, { c: st.c && st.c[a] === st.c[b] ? col(a) : "soft", w: on ? 4 : 2, bend: 12 + 30 * ((q - l) / Math.max(1, n - 1)) }); }); g.text("ls", 24, ys, ["nguồn", "source"], { size: 13, c: "soft" }); g.text("lt", 24, yt, ["đích", "target"], { size: 13, c: "soft" }); A.forEach((v, i) => { const p = st.pos[i], dim = st.gi != null && st.c[p] !== st.gi && st.c[p] > st.gi; g.box("a" + i, X(p), ys, u - 6, 34, { t: String(v), size: 17, bold: true, r: 6, c: col(i), fill: "tint", on: (st.gi != null && st.c[p] === st.gi) || (!!st.on && st.on.includes(i)), dim }); g.text("i" + i, X(i), ys + 27, String(i), { size: 12, c: "soft" }); }); B.forEach((v, i) => { const show = st.mk || (st.gi != null && st.c[i] <= st.gi), ok = at[i] === v; g.box("b" + i, X(i), yt, u - 6, 32, { t: String(v), size: 17, bold: true, r: 6, c: show ? (ok ? "g2" : "red") : "line", fill: show ? "tint" : "pane", on: show && !ok }); if (show) g.text("m" + i, X(i), yt + 27, ok ? "✓" : "✗", { size: 15, bold: true, c: ok ? "g2" : "red" }); }); y = yt + 42; }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
