const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2002, Maximum Product of the Length of Two Palindromic Subsequences. With at most 12 letters there are only 4096 sets of positions. Mark which are palindromes, compute the longest palindrome inside every set, and for each palindrome look up what the remaining positions can give. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bacccab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcodecom"] },
    ex1: { name: ["Không lặp chữ nào", "No repeated letter"], input: ["abcde"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["mỗi tập vị trí là một số nhị phân,     dài[tập] = số chữ nếu đọc xuôi ngược như nhau,   không thì 0", "each set of positions is a binary number,     len[set] = its size if it reads the same both ways,   else 0"],
    ["tốt[tập] = max(dài[tập],   tốt[tập bỏ đi một vị trí])", "best[set] = max(len[set],   best[set without one position])"],
    ["với mỗi tập đối xứng m:", "for each palindromic set m:"],
    ["    đáp án = max(đáp án,   dài[m] × tốt[phần còn lại])", "    answer = max(answer,   len[m] × best[the rest])"],
    ["trả về đáp án", "return the answer"],
  ],

  record([S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = S.length, F = (1 << n) - 1, L = new Uint8Array(1 << n); for (let m = 1; m <= F; m++) { let a = 0, b = n - 1, k = 0, ok = true; for (let i = 0; i < n; i++) k += (m >> i) & 1; while (ok) { while (a < b && !((m >> a) & 1)) a++; while (a < b && !((m >> b) & 1)) b--; if (a >= b) break; if (S[a] !== S[b]) ok = false; a++; b--; } if (ok) L[m] = k; } const B = L.slice(); for (let m = 1; m <= F; m++) for (let i = 0; i < n; i++) if ((m >> i) & 1 && B[m ^ (1 << i)] > B[m]) B[m] = B[m ^ (1 << i)]; let answer = 0; const by = new Map(); let pc = 0; for (let m = 1; m <= F; m++) if (L[m]) { pc++; const v = L[m] * B[F ^ m]; answer = Math.max(answer, v); const o = by.get(L[m]); if (!o || v > o.v) by.set(L[m], { m, v, l: L[m], r: B[F ^ m] }); }
    const two = (m) => { const c = F ^ m; let q = 0; for (let k = c; k > 0; k = (k - 1) & c) if (L[k] === B[c]) { q = k; break; } return q; }, bits = (m) => Array.from({ length: n }, (_, i) => i).filter((i) => (m >> i) & 1), wd = (m) => bits(m).map((i) => S[i]).join(""), T = [...by.values()].sort((a, b) => b.l - a.l).map((e) => ({ ...e, a: bits(e.m), b: bits(two(e.m)), wa: wd(e.m), wb: wd(two(e.m)) })), W1 = T.find((e) => e.v === answer), top = T[0];
    push(0, ["Hai dãy con đọc xuôi ngược như nhau", "Two palindromic subsequences"], ["Chọn hai dãy con <b>đối xứng</b>, không dùng chung vị trí nào, sao cho <b>tích độ dài</b> lớn nhất. Dãy con được bỏ qua chữ nhưng giữ thứ tự.", "Pick two <b>palindromic</b> subsequences sharing no position, with the largest <b>product of lengths</b>. Letters may be skipped, order stays."], {});
    push(0, [`Tích lớn nhất là ${num(answer)}`, `The largest product is ${numE(answer)}`], [`“${W1.wa}” và “${W1.wb}”: ${W1.l} × ${W1.r}.`, `“${W1.wa}” and “${W1.wb}”: ${W1.l} × ${W1.r}.`], { a: W1.a, b: W1.b });
    push(1, ["Lấy dãy đối xứng dài nhất trước?", "Take the longest palindrome first?"], top.v < answer ? [`Dãy dài nhất có ${top.l} chữ, phần còn lại chỉ cho ${top.r}: tích <b>${top.v}</b>, kém ${num(answer)}.`, `The longest has ${top.l} letters, but the rest gives only ${top.r}: product <b>${top.v}</b>, less than ${numE(answer)}.`] : ["Lần này đúng, nhưng dãy dài nhất có thể <b>lấy mất chữ</b> của dãy kia.", "Right this time, but the longest one may <b>steal letters</b> the other needs."], { a: top.a, b: top.b, bad: top.v < answer });
    push(2, [`Chỉ có 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || (n === 10 ? "¹⁰" : n === 11 ? "¹¹" : "¹²")} = ${num(F + 1)} tập vị trí`, `Only 2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[n] || (n === 10 ? "¹⁰" : n === 11 ? "¹¹" : "¹²")} = ${numE(F + 1)} sets of positions`], [`Chuỗi có tối đa 12 chữ nên thử hết được. Ở đây ${num(pc)} tập đối xứng.`, `With at most 12 letters we can try them all. Here ${numE(pc)} of them are palindromes.`], { bt: true, a: W1.a, b: [], lines: [0] });
    push(2, ["Tốt nhất trong mỗi tập", "The best inside every set"], ["Dãy đối xứng dài nhất trong một tập: chính nó, hoặc nằm trong tập <b>bỏ đi một vị trí</b>. Đi từ tập nhỏ lên.", "The longest palindrome in a set is the set itself, or lies in it <b>minus one position</b>. Go from small sets up."], { bt: true, a: W1.a, b: [], lines: [1] });
    { let z = 0; T.slice(0, 8).forEach((e) => { const up = e.v > z; z = Math.max(z, e.v); push(2, [`Dãy dài ${e.l}: ${e.l} × ${e.r} = ${e.v}`, `Length ${e.l}: ${e.l} × ${e.r} = ${e.v}`], [e.r ? `Lấy “${e.wa}”, phần còn lại cho tốt nhất “${e.wb}”.${up ? " <b>Lớn nhất</b> tới giờ." : ""}` : `Lấy “${e.wa}” thì không còn gì.`, e.r ? `Take “${e.wa}”; the rest gives at best “${e.wb}”.${up ? " The <b>largest</b> so far." : ""}` : `Taking “${e.wa}” leaves nothing.`], { bt: true, a: e.a, b: e.b, c: z, up, lines: [2, 3] }); }); }
    end([`Tích lớn nhất <b>${num(answer)}</b>.`, `The largest product is <b>${numE(answer)}</b>.`], ["Mỗi tập xét n vị trí: <b>O(2ⁿ × n)</b>, khoảng 50 nghìn bước khi n = 12.", "n positions for each set: <b>O(2ⁿ × n)</b>, about 50 thousand steps for n = 12."], ["n ≤ 12? Đó là lời mời <b>duyệt mọi tập con</b>, rồi tra phần bù.", "n ≤ 12? That invites <b>trying all subsets</b>, then looking up the complement."], { a: W1.a, b: W1.b, bt: true, lines: [4] });
    return { answer, steps, X: S, n, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { X, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = Math.min(42, (W - 8) / n), Xc = (i) => W / 2 + (i - (n - 1) / 2) * s, y1 = y + 24, A = st.a || [], B = st.b || [], ca = st.bad ? "red" : "g0"; [...X].forEach((c, i) => { const a = A.includes(i), b = B.includes(i); g.box("x" + i, Xc(i), y1, s - 5, 38, { t: c, size: 18, bold: true, r: 6, c: a ? ca : b ? "g1" : "line", fill: a || b ? "tint" : "pane", on: a || b }); if (st.bt) g.text("b" + i, Xc(i), y1 + 30, a ? "1" : "0", { size: 13, bold: a, c: a ? ca : "soft" }); }); y = y1 + 46; [["a", A, ca], ["b", B, "g1"]].forEach(([k, L, c], z) => { const Yr = y + 16 + z * 38; if (L.length) { L.forEach((i) => g.box(k + "w" + i, Xc(i), Yr, s - 9, 28, { t: X[i], size: 16, bold: true, r: 14, c, fill: "solid" })); for (let q = 1; q < L.length; q++) g.line(k + "l" + q, Xc(L[q - 1]), Yr, Xc(L[q]), Yr, { c, w: 2.4, layer: 0 }); } }); y += 78; if (st.c != null) chips("c", [`${A.length} × ${B.length} = ${A.length * B.length}`, [`lớn nhất: ${st.c}`, `best: ${st.c}`]], (v, i) => (i ? "g2" + (st.up ? "!" : "") : "ink"), { size: 14, h: 27 });
    if (st.done) ans([`tích ${out}`, `product ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
