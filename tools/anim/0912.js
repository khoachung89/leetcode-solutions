const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 912, Sort an Array. Split down to single numbers, which are sorted by themselves, then merge pairs of sorted halves by always taking the smaller front number. Viewers play, pause, step or scrub, switch language, change speed and try random short rows, repeats and negatives too.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 2, 8, 5, 1, 9, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 1, 1, 2, 0, 0]] },
    ex1: { name: ["Có số âm", "With negatives"], input: [[3, -2, 0, -7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-9, 20))];
  },
  code: [
    ["sắp(đoạn):", "sort(part):"],
    ["    đoạn có không quá 1 số:     xong", "part has at most 1 number:     done"],
    ["    chia đôi,     sắp(nửa trái),     sắp(nửa phải)", "cut in half,     sort(left half),     sort(right half)"],
    ["    trộn:     lặp lại,     lấy số nhỏ hơn ở đầu hai nửa", "merge:     again and again take the smaller of the two front numbers"],
    ["        một nửa hết thì chép nốt nửa kia", "    when one half is empty,     copy the rest of the other"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => Math.abs(v) < 1000), G = [], S = [], pos = A.map((_, i) => [0, i]), cur = A.map((_, i) => i), m = (v) => String(v).replace("-", "−"); let cmp = 0, D = 0; const lv = []; const go = (l, h, d) => { G.push([l, h, d]); D = Math.max(D, d); if (h - l < 2) { lv[l] = d; return; } const q = (l + h) >> 1; go(l, q, d + 1); go(q, h, d + 1); }; const mg = (l, h, d) => { if (h - l < 2) return; const q = (l + h) >> 1; mg(l, q, d + 1); mg(q, h, d + 1); let i = l, j = q; const o = [], a = cur.slice(l, q), b = cur.slice(q, h); while (i < q && j < h) { cmp++; o.push(A[cur[i]] <= A[cur[j]] ? cur[i++] : cur[j++]); } const rs = i < q ? cur.slice(i, q) : cur.slice(j, h); while (i < q) o.push(cur[i++]); while (j < h) o.push(cur[j++]); o.forEach((e, k) => { cur[l + k] = e; }); if (sm) { o.forEach((e, k) => { pos[e] = [d, l + k]; }); S.push({ l, h, d, a, b, rs, o, p: pos.map((x) => [...x]) }); } }; if (sm) { go(0, n, 0); pos.forEach((_, i) => { pos[i] = [lv[i], i]; }); } const p0 = A.map((_, i) => [0, i]), p1 = pos.map((x) => [...x]); mg(0, n, 0); const answer = cur.map((i) => A[i]), np = n * (n - 1) / 2, ls = (a) => a.map((i) => m(A[i])).join(", ");
    push(0, ["Sắp xếp tăng dần", "Sort in ascending order"], [`Có ${num(n)} số. Không dùng hàm sắp xếp có sẵn, và phải nhanh: <b>O(n log n)</b> với mọi dữ liệu.`, `There ${n === 1 ? "is 1 number" : `are ${numE(n)} numbers`}. No built-in sort, and it must be fast: <b>O(n log n)</b> on any data.`], { p: p0 });
    push(0, sm ? [`Kết quả: ${answer.map(m).join(", ")}`, `Result: ${answer.map(m).join(", ")}`] : ["Từ nhỏ tới lớn", "From small to large"], ["Số lặp lại vẫn giữ đủ.", "Repeats are all kept."], { p: p0 });
    push(1, ["So từng cặp rồi đổi chỗ?", "Compare pairs and swap?"], [`${num(n)} số có tới ${num(np)} lần so. Với 50.000 số là hơn <b>1 tỉ</b>. Quicksort thì nhanh, nhưng gặp dãy đã xếp sẵn hay toàn số bằng nhau có thể cũng <b>chậm như vậy</b>.`, `${numE(n)} number${es(n)} take up to ${numE(np)} comparison${es(np)}. With 50,000 it is over <b>1 billion</b>. Quicksort is fast, but on sorted or equal data it can be <b>just as slow</b>.`], { p: p0 });
    push(2, ["Chia đôi, rồi trộn lại", "Cut in half, then merge"], ["Trộn hai nửa <b>đã xếp</b> thì rất dễ: số nhỏ nhất luôn nằm ở đầu một trong hai nửa. Còn một số đứng riêng thì <b>đã xếp sẵn</b>.", "Merging two <b>sorted</b> halves is easy: the smallest is always at the front of one of them. And a single number is <b>sorted already</b>."], { p: p0, f: 1, lines: [0] });
    if (sm && n > 1) { push(2, ["Chia tới khi còn từng số", "Cut until single numbers remain"], [`${D} lần chia đôi là đủ cho ${n} số.`, `${D} round${es(D)} of halving do${D === 1 ? "es" : ""} it for ${n} numbers.`], { p: p1, f: 1, lines: [1, 2] }); S.forEach((s) => push(2, [`Trộn ${ls(s.a)} với ${ls(s.b)}`, `Merge ${ls(s.a)} with ${ls(s.b)}`], [`Lần lượt lấy số nhỏ hơn ở đầu: <b>${ls(s.o)}</b>.${s.rs.length > 1 ? ` Cuối cùng chép nốt ${ls(s.rs)}.` : ""}`, `Take the smaller front each time: <b>${ls(s.o)}</b>.${s.rs.length > 1 ? ` At the end ${ls(s.rs)} are copied over.` : ""}`], { p: s.p, f: 1, u: s.o, lines: [3, 4] })); } else push(2, n === 1 ? ["Chỉ một số: đã xếp", "One number: sorted"] : ["Chia rồi trộn từng tầng", "Cut, then merge level by level"], [n === 1 ? "Không phải làm gì." : `Chỉ ${num(cmp)} lần so.`, n === 1 ? "Nothing to do." : `Only ${numE(cmp)} comparisons.`], { p: p0, f: 1, lines: [1, 2, 3, 4] });
    end([sm ? `<b>${answer.map(m).join(", ")}</b>` : `Đã xếp xong <b>${num(n)}</b> số.`, sm ? `<b>${answer.map(m).join(", ")}</b>` : `All <b>${numE(n)}</b> numbers are sorted.`], [`log n tầng, mỗi tầng trộn n số: <b>O(n log n)</b>. Ở đây chỉ so ${num(cmp)} lần.`, `log n levels, n numbers merged on each: <b>O(n log n)</b>. Here just ${numE(cmp)} comparison${es(cmp)}.`], ["<b>Chia để trị</b>: phần nhỏ dễ làm, phần khó là ghép, mà ghép hai dãy đã xếp thì chỉ cần nhìn hai đầu.", "<b>Divide and conquer</b>: small parts are easy, and joining two sorted rows needs only their fronts."], { p: sm && S.length ? S.at(-1).p : p0, f: 1 });
    return { answer, steps, A: sm ? A : [], G: sm ? G : [], n, D, sm, answer };
  },

  draw(st, g, { A, G, n, D, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(dãy quá dài để vẽ)", "(row too long to draw)"]); else { const u = Math.min(44, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, h = 48, y0 = y + 20; if (st.f) G.forEach(([l, z, d], i) => g.box("f" + i, (X(l) + X(z - 1)) / 2, y0 + d * h, (z - l) * u - 3, 38, { r: 8, c: "line", fill: "none", dash: true, layer: 0 })); A.forEach((v, i) => { const [d, s] = st.p[i], t = String(v).replace("-", "−"); g.box("n" + i, X(s), y0 + d * h, u - 9, 31, { t, size: Math.max(11, Math.min(16, ((u - 12) / t.length) * 1.6)), bold: true, r: 6, c: st.done || (st.u && st.u.includes(i)) ? "g2" : "g0", fill: "tint", on: !!(st.u && st.u.includes(i)) }); }); y = y0 + (st.f ? D : 0) * h + 26; }
    if (st.done) ans([`xếp xong ${n} số`, `${n} number${n === 1 ? "" : "s"} sorted`]);
    g.text("floor", 0, y, "");
  },
};
