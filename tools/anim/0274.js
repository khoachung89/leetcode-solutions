const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 274, H-Index. The answer can never exceed the number of papers, so anything above n counts as n. Drop the papers into n + 1 bins, then sweep from the right, adding up papers until there are at least h of them. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 6, 1, 5, 4, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 0, 6, 1, 5]] },
    ex1: { name: ["Ai cũng rất nhiều", "All cited a lot"], input: [[50, 80, 100, 60]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(0, 11))];
  },
  code: [
    ["n = số bài,     có các ngăn 0, 1, …, n", "n = number of papers,     bins 0, 1, …, n"],
    ["với mỗi bài:     bỏ vào ngăn min(trích dẫn, n)", "for each paper:     drop it into bin min(citations, n)"],
    ["bài = 0", "papers = 0"],
    ["với h từ n lùi về 0:", "for h from n down to 0:"],
    ["    bài += số bài trong ngăn h          (đã có ≥ h trích dẫn)", "    papers += papers in bin h          (these have ≥ h citations)"],
    ["    nếu bài ≥ h:     trả về h", "    if papers ≥ h:     return h"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Array(n + 1).fill(0), b = A.map((v) => Math.min(v, n)); b.forEach((v) => C[v]++); let p = 0, answer = 0; const S = []; for (let h = n; h >= 0; h--) { p += C[h]; S.push([h, p]); if (p >= h) { answer = h; break; } } const sm = n <= 9 && A.every((v) => v < 1000), cp = A.filter((v) => v > n).length, mx = Math.max(...C);
    push(0, ["Tìm chỉ số h", "Find the h-index"], [`${num(n)} bài báo với số lần trích dẫn. Tìm h lớn nhất sao cho có <b>ít nhất h bài</b>, mỗi bài được trích dẫn <b>ít nhất h lần</b>.`, `${numE(n)} paper${es(n)} with their citations. Find the largest h such that <b>at least h papers</b> have <b>at least h citations</b> each.`], { k: 0 });
    push(0, [`h = ${num(answer)}`, `h = ${numE(answer)}`], [answer ? `Có ${num(p)} bài được trích dẫn từ ${num(answer)} lần trở lên.` : "Không có bài nào được trích dẫn.", answer ? `${numE(p)} paper${es(p)} ha${p === 1 ? "s" : "ve"} ${numE(answer)} or more citations.` : "No paper was ever cited."], { k: 0, hi: answer });
    push(1, ["Với mỗi h, đếm lại cả danh sách?", "Recount the list for every h?"], [`Phải thử tới ${num(n + 1)} giá trị h, mỗi lần đếm ${num(n)} bài: <b>O(n²)</b>. Xếp thứ tự trước thì <b>O(n log n)</b>, nhưng còn nhanh hơn được nữa.`, `Up to ${numE(n + 1)} values of h, each counting ${numE(n)} paper${es(n)}: <b>O(n²)</b>. Sorting first gives <b>O(n log n)</b>, but we can do better still.`], { k: 0 });
    push(2, [`h không bao giờ vượt quá ${num(n)}`, `h can never exceed ${numE(n)}`], [`Chỉ có ${num(n)} bài nên trích dẫn <b>trên ${num(n)}</b> cũng chỉ có giá trị như ${num(n)}. Vậy ${num(n + 1)} ngăn, từ 0 tới ${num(n)}, là đủ.`, `There are only ${numE(n)} papers, so citations <b>above ${numE(n)}</b> are worth no more than ${numE(n)}. ${numE(n + 1)} bins, 0 to ${numE(n)}, are enough.`], { k: 0, bn: 1, lines: [0] });
    if (sm) { const q = Math.ceil(n / 2); push(2, ["Bỏ từng bài vào ngăn", "Drop the papers into bins"], [`${q} bài đầu đã vào ngăn đúng số trích dẫn của nó.`, `The first ${q} papers are in the bin of their citations.`], { k: q, bn: 1, lines: [1] }); push(2, ["Đã chia xong vào các ngăn", "All papers are in their bins"], cp ? [`${num(cp)} bài có hơn ${n} trích dẫn cùng vào <b>ngăn cuối</b>.`, `${numE(cp)} paper${es(cp)} with more than ${n} citations go${cp === 1 ? "es" : ""} into <b>the last bin</b>.`] : ["Không bài nào vượt quá ngăn cuối.", "None goes beyond the last bin."], { k: n, bn: 1, lines: [1] }); S.forEach(([h, t]) => push(2, t >= h ? [`h = ${h}: có ${t} bài, đủ rồi`, `h = ${h}: ${t} paper${es(t)}, enough`] : [`h = ${h}: mới có ${t} bài`, `h = ${h}: only ${t} paper${es(t)}`], t >= h ? [`${t} ≥ ${h}. Đi từ lớn về nhỏ nên h đầu tiên đạt là <b>lớn nhất</b>.`, `${t} ≥ ${h}. Coming from the top, the first h that works is <b>the largest</b>.`] : [C[h] ? `Ngăn ${h} góp thêm ${C[h]} bài, vẫn chưa đủ ${h}.` : `Ngăn ${h} trống, chưa đủ ${h} bài.`, C[h] ? `Bin ${h} adds ${C[h]}, still fewer than ${h}.` : `Bin ${h} is empty, still fewer than ${h}.`], { k: n, bn: 1, h, ok: t >= h, lines: t >= h ? [3, 4, 5] : [3, 4] })); } else push(2, ["Chia vào ngăn rồi quét từ phải", "Bin the papers, sweep from the right"], [`Quét ${num(S.length)} ngăn.`, `${numE(S.length)} bin${es(S.length)} swept.`], { k: 0, lines: [1, 3, 4, 5] });
    end([`h = <b>${num(answer)}</b>.`, `h = <b>${numE(answer)}</b>.`], ["Một lượt chia, một lượt quét: <b>O(n)</b>.", "One pass to bin, one to sweep: <b>O(n)</b>."], ["Đáp án bị chặn bởi n? Giá trị lớn hơn n cứ <b>coi như n</b>, rồi dùng ngăn đếm thay cho sắp xếp.", "Is the answer bounded by n? Treat larger values <b>as n</b> and count in bins instead of sorting."], { k: sm ? n : 0, bn: 1, h: answer, ok: 1 });
    return { answer, steps, A, b, S, n, mx, sm, as: num(answer), answer };
  },

  draw(st, g, { A, b, S, n, mx, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều bài để vẽ)", "(too many papers to draw)"]); else { const u = Math.min(46, (W - 8) / (n + 1)), x0 = (W - (n + 1) * u) / 2, X = (k) => x0 + (k + 0.5) * u, ut = Math.min(46, (W - 8) / n), XT = (i) => W / 2 + (i - (n - 1) / 2) * ut, y1 = y + 18, rh = 29, base = y1 + 40 + mx * rh, c = Array(n + 1).fill(0), up = Object.fromEntries(S); if (st.bn) for (let k = 0; k <= n; k++) { const on = st.h != null && k >= st.h; g.line("f" + k, X(k) - u / 2 + 2, base, X(k) + u / 2 - 2, base, { c: on ? (st.ok ? "g2" : "g1") : "soft", w: on ? 4 : 2 }); g.text("n" + k, X(k), base + 14, String(k), { size: 14, bold: true, c: st.h === k ? (st.ok ? "g2" : "g1") : "soft" }); const s = st.h != null && k >= st.h && up[k] != null; g.text("p" + k, X(k), base + 38, s ? String(up[k]) : " ", { size: 15, bold: true, c: st.ok && k === st.h ? "g2" : "g1" }); } A.forEach((v, i) => { const inb = i < st.k, k = b[i], q = inb ? c[k]++ : 0, on = inb && st.h != null && k >= st.h, s = String(v), z = inb ? u : ut; g.box("v" + i, inb ? X(k) : XT(i), inb ? base - 15 - q * rh : y1, z - 5, 26, { t: s, size: Math.max(11, Math.min(16, ((z - 7) / s.length) * 1.5)), bold: true, r: 5, c: on ? (st.ok ? "g2" : "g1") : st.hi && v >= st.hi ? "g2" : inb ? "g0" : "ink", fill: "tint" }); }); y = base + 52; note("lg", st.h != null ? ["hàng dưới: số bài có từ h trích dẫn trở lên", "bottom row: papers with h or more citations"] : [" ", " "], { size: 12.5 }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
