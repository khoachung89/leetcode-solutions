const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2216, Minimum Deletions to Make Array Beautiful. The kept numbers are read in pairs, and every deletion shifts the rest one place to the left. Fill the pairs from the left, delete only when a pair would hold two equal numbers, and drop a lonely last one. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 3, 3, 5, 5, 8, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 3, 5]] },
    ex1: { name: ["Toàn số giống nhau", "All numbers equal"], input: [[4, 4, 4, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 4))];
  },
  code: [
    ["xoá = 0", "deleted = 0"],
    ["với i từ 0 tới n − 2:", "for i from 0 to n − 2:"],
    ["    vị trí mới của số i = i − xoá", "    new position of number i = i − deleted"],
    ["    vị trí mới chẵn và nums[i] = nums[i + 1]:     xoá += 1", "    new position even and nums[i] = nums[i + 1]:     deleted += 1"],
    ["còn lại số lượng lẻ:     xoá += 1", "an odd count remains:     deleted += 1"],
    ["trả về xoá", "return deleted"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10 && Math.max(...A) < 1000, D = [], K = [], T = []; let d = 0; for (let i = 0; i < n; i++) { const ev = (i - d) % 2 === 0, eq = i < n - 1 && A[i] === A[i + 1], del = ev && eq; if (del) { d++; D.push(i); } else K.push(i); if (sm) T.push({ i, del, ev, last: i === n - 1, D: [...D], K: [...K], d }); } const odd = (n - d) % 2 === 1, lst = K[K.length - 1]; const DF = [...D], KF = [...K]; if (odd) { d++; DF.push(lst); KF.pop(); } const answer = d; let nv = 0; for (let i = 0; i + 1 < n; i += 2) if (A[i] === A[i + 1]) nv++; if ((n - nv) % 2) nv++;
    push(0, ["Xoá ít nhất để các cặp đều khác nhau", "Delete the fewest so that pairs differ"], ["Mảng còn lại chia thành cặp từ đầu: (0, 1), (2, 3), … Mỗi cặp phải có <b>hai số khác nhau</b>, và không số nào lẻ cặp.", "The kept array splits into pairs (0, 1), (2, 3), … Each pair must hold <b>two different numbers</b>, with nobody left alone."], { D: [], K: [] });
    push(0, [`Xoá ${num(answer)} số`, `Delete ${numE(answer)}`], KF.length ? ["Các cặp còn lại đều khác nhau.", "All remaining pairs differ."] : ["Phải xoá hết. Mảng rỗng cũng hợp lệ.", "Everything goes. An empty array is fine."], { D: DF, K: KF });
    push(1, ["Ghép cặp theo vị trí ban đầu?", "Pair by the original positions?"], nv !== answer ? [`Cách đó đoán <b>${num(nv)}</b>, nhưng cần ${num(answer)}. Xoá một số là <b>mọi số sau dời sang trái</b>, cặp thay đổi hết.`, `That guesses <b>${numE(nv)}</b>, but ${numE(answer)} are needed. One deletion <b>shifts everything after it</b>, so the pairs change.`] : ["Lần này trùng, nhưng xoá một số là <b>mọi số sau dời sang trái</b>, cặp thay đổi hết.", "It agrees here, but one deletion <b>shifts everything after it</b>, so the pairs change."], { D: [], K: [], op: true });
    push(2, ["Lấp từng cặp từ trái sang", "Fill the pairs from the left"], ["Số đứng <b>đầu cặp</b> mà bằng số kế tiếp thì phải bỏ một trong hai. Bỏ số bên trái, phần sau <b>giữ nguyên</b>.", "If the number <b>opening a pair</b> equals the next one, one must go. Drop the left one, the rest stays <b>as it was</b>."], { D: [], K: [], lines: [0] });
    if (sm) T.forEach((t) => { if (!t.ev && t.i !== n - 1 && n > 7) return; const p = t.i - (t.d - (t.del ? 1 : 0)); push(2, t.del ? [`Số ${A[t.i]} ở vị trí ${t.i}: xoá`, `Number ${A[t.i]} at ${t.i}: delete`] : [`Số ${A[t.i]} ở vị trí ${t.i}: giữ`, `Number ${A[t.i]} at ${t.i}: keep`], t.del ? [`Đứng đầu cặp (vị trí mới ${p}) mà số kế tiếp cũng là ${A[t.i]}.`, `It would open a pair (new position ${p}), but the next one is ${A[t.i]} too.`] : t.last ? ["Số cuối cùng.", "The last number."] : t.ev ? [`Mở cặp mới, số kế tiếp là ${A[t.i + 1]}, <b>khác</b>.`, `It opens a pair and the next one is ${A[t.i + 1]}, <b>different</b>.`] : ["Đóng cặp. Đứng cuối cặp nên không cần so.", "It closes the pair, so no comparison is needed."], { i: t.i, D: t.D, K: t.K, d: t.d, lines: t.del ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Đi một lượt từ trái sang", "One pass from the left"], ["Chỉ cần nhớ đã xoá bao nhiêu số.", "Only the number of deletions is remembered."], { lines: [1, 2, 3] });
    if (odd) push(2, ["Số cuối lẻ cặp: xoá", "The last one is alone: delete"], [`Còn ${num(n - d + 1)} số, là số lẻ. Xoá thêm một.`, `${numE(n - d + 1)} number${es(n - d + 1)} remain, an odd count. Delete one more.`], { D: DF, K: KF, i: lst, d, lines: [4] });
    end([`Xoá <b>${num(answer)}</b> số.`, `Delete <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>, bộ nhớ O(1).", "One pass: <b>O(n)</b>, O(1) memory."], ["Xoá làm lệch vị trí? <b>Vị trí mới = i − số đã xoá</b>.", "Deletions shift positions? <b>New position = i − deleted</b>."], { D: DF, K: KF, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const s = Math.min(42, (W - 12) / (n + 1)), X = (i) => W / 2 + (i - (n - 1) / 2) * s, y1 = y + 20, m = Math.ceil(n / 2), gp = 10, X2 = (z) => W / 2 + (z - (m * 2 - 1) / 2) * (s - 3) + (Math.floor(z / 2) - (m - 1) / 2) * gp, y2 = y1 + 92; A.forEach((v, i) => { const dl = st.D.includes(i), kp = st.K.includes(i), cur = st.i === i, pc = st.op ? "g" + (Math.floor(i / 2) % 2 ? 3 : 0) : null; g.box("a" + i, X(i), y1, s - 6, 34, { t: String(v), size: 17, bold: true, r: 6, c: pc || (dl ? "red" : kp ? "g2" : "g0"), fill: dl ? "none" : "tint", dash: dl, on: cur }); if (dl) g.line("x" + i, X(i) - 12, y1 + 12, X(i) + 12, y1 - 12, { c: "red", w: 2.6, layer: 2 }); }); y = y2 - 46; g.text("k", W / 2, y2 - 32, ["mảng còn lại, theo cặp", "the kept array, in pairs"], { size: 12.5, c: "soft" }); for (let p = 0; p < m; p++) g.box("p" + p, (X2(p * 2) + X2(p * 2 + 1)) / 2, y2, (s - 3) * 2 + 2, 42, { t: "", r: 8, c: st.K.length > p * 2 + 1 ? "g2" : "line", fill: "none", dash: st.K.length <= p * 2 + 1, layer: 0 }); st.K.forEach((i, z) => g.box("k" + i, X2(z), y2, s - 9, 32, { t: String(A[i]), size: 16, bold: true, r: 6, c: "g2", fill: "tint", on: st.i === i })); y = y2 + 30; if (st.d != null) chips("d", [[`đã xoá: ${st.d}`, `deleted: ${st.d}`]], () => (st.d ? "red" : ""), { size: 14, h: 27 }); }
    if (st.done) ans([`xoá ${out}`, `delete ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
