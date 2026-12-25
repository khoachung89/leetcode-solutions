const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1754, Largest Merge Of Two Strings. When both words start with the same letter, look at everything that remains and take from the larger rest, so that its bigger letter comes out sooner. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bca", "bcab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cabaa", "bcaaa"] },
    ex1: { name: ["Không có lần nào phải phân vân", "No ties at all"], input: ["ad", "cb"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => "abc"[r(0, 2)]).join(""), arr(r(1, 6), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["ra = rỗng", "out = empty"],
    ["khi cả hai từ còn chữ:", "while both words have letters:"],
    ["    phần còn lại của từ 1 > phần còn lại của từ 2:     lấy chữ đầu từ 1", "    rest of word 1 > rest of word 2:     take the first letter of word 1"],
    ["    ngược lại:     lấy chữ đầu từ 2", "    otherwise:     take the first letter of word 2"],
    ["nối nốt phần còn lại", "append whatever remains"],
    ["trả về ra", "return out"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, m = b.length, sm = n + m <= 13, T = []; let i = 0, j = 0; const O = []; while (i < n && j < m) { let k = 0; while (i + k < n && j + k < m && a[i + k] === b[j + k]) k++; const f = i + k < n && (j + k >= m || a[i + k] > b[j + k]); if (sm) T.push({ i, j, k, f, x: a[i + k] || null, z: b[j + k] || null }); if (f) O.push([0, i++]); else O.push([1, j++]); } const nt = O.length; while (i < n) O.push([0, i++]); while (j < m) O.push([1, j++]); const answer = O.map(([w, q]) => (w ? b : a)[q]).join(""); let p = 0, q = 0, nv = ""; while (p < n && q < m) nv += a[p] >= b[q] ? a[p++] : b[q++]; nv += a.slice(p) + b.slice(q); const cut = (x) => (x.length > 30 ? x.slice(0, 30) + "…" : x);
    push(0, ["Trộn hai từ thành từ lớn nhất", "Merge two words into the largest"], ["Mỗi bước lấy <b>chữ đầu</b> của một trong hai từ, nối vào kết quả. Kết quả <b>lớn nhất theo thứ tự từ điển</b> là gì?", "Each step takes the <b>first letter</b> of either word and appends it. What is the <b>largest result in dictionary order</b>?"], { t: 0 });
    push(0, ["Kết quả lớn nhất", "The largest result"], [`“${cut(answer)}”.`, `“${cut(answer)}”.`], { t: n + m });
    push(1, ["Chỉ so chữ đầu?", "Compare only first letters?"], nv < answer ? [`Hai chữ đầu bằng nhau mà lấy bừa từ 1 thì được “${cut(nv)}”, <b>nhỏ hơn</b> “${cut(answer)}”.`, `On a tie, blindly taking word 1 gives “${cut(nv)}”, <b>smaller</b> than “${cut(answer)}”.`] : ["Ở đây không sao, nhưng khi hai chữ đầu <b>bằng nhau</b> thì lấy bừa có thể thua.", "Fine here, but when the first letters are <b>equal</b>, picking blindly may lose."], { t: 0, bad: true });
    push(2, ["Bằng nhau thì nhìn cả phần còn lại", "On a tie, look at the whole rest"], ["Lấy từ bên có <b>phần còn lại lớn hơn</b>: chữ lớn nằm sau của bên đó sẽ ra sớm hơn. Bên là đầu của bên kia thì coi là nhỏ hơn.", "Take from the side whose <b>rest is larger</b>: its bigger later letter then comes out sooner. A rest that is a prefix of the other counts as smaller."], { t: 0, lines: [0] });
    if (sm) { T.forEach((t, x) => push(2, t.k ? [`Bằng nhau ${t.k} chữ, lấy ${t.f ? "từ 1" : "từ 2"}`, `Equal for ${t.k}, take ${t.f ? "word 1" : "word 2"}`] : [`Lấy ${t.f ? a[t.i] : b[t.j]} ở ${t.f ? "từ 1" : "từ 2"}`, `Take ${t.f ? a[t.i] : b[t.j]} from ${t.f ? "word 1" : "word 2"}`], t.k ? (t.x && t.z ? [`Khác nhau ở <b>${t.x}</b> và <b>${t.z}</b>. Bên lớn hơn được lấy trước.`, `They first differ at <b>${t.x}</b> and <b>${t.z}</b>. The larger side goes first.`] : t.x || t.z ? ["Một bên hết chữ trước, lấy ở <b>bên dài hơn</b>.", "One side runs out first, so take from <b>the longer one</b>."] : ["Hai phần còn lại y hệt nhau, lấy bên nào cũng vậy.", "The rests are identical, either side will do."]) : [`<b>${t.f ? t.x : t.z}</b> lớn hơn ${t.f ? t.z : t.x}.`, `<b>${t.f ? t.x : t.z}</b> is larger than ${t.f ? t.z : t.x}.`], { t: x + 1, cmp: [t.i, t.j, t.k], f: t.f, lines: [1, t.f ? 2 : 3] })); if (nt < n + m) push(2, ["Một từ đã hết", "One word is used up"], [`Nối nốt “${answer.slice(nt)}”.`, `Append the remaining “${answer.slice(nt)}”.`], { t: n + m, lines: [4] }); } else push(2, ["Lặp tới khi hết chữ", "Repeat until nothing is left"], [`Tổng cộng ${num(n + m)} chữ.`, `${numE(n + m)} letters in all.`], { t: n + m, lines: [1, 2, 3, 4] });
    end([`Kết quả: <b>${cut(answer)}</b>.`, `The result: <b>${cut(answer)}</b>.`], ["Mỗi chữ có thể phải so cả phần còn lại: <b>O((n + m)²)</b>.", "Each letter may compare whole rests: <b>O((n + m)²)</b>."], ["Tham lam mà gặp <b>hòa</b>? Nhìn xa hơn tới chỗ khác nhau đầu tiên.", "Greedy meets <b>a tie</b>? Look ahead to the first difference."], { t: n + m, lines: [5] });
    return { answer, steps, a: sm ? a : "", b: sm ? b : "", O, n, m, sm, answer };
  },

  draw(st, g, { a, b, O, n, m, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(hai từ quá dài để vẽ)", "(words too long to draw)"]); else { const L = n + m, u = Math.min(40, (W - 10) / L), h = 34, y0 = y + 26, y1 = y0 + 50, y2 = y1 + 62, Xr = (i) => W / 2 + (i - (L - 1) / 2) * u, sw = 52, Xt = (i) => sw + Math.max(0, (W - sw - u * Math.max(n, m)) / 2 - 20) + (i + 0.5) * u, pos = {}; O.slice(0, st.t).forEach(([w, q], k) => { pos[w + "_" + q] = k; }); g.text("l0", 26, y0, ["từ 1", "word 1"], { size: 13, c: "g0", bold: true }); g.text("l1", 26, y1, ["từ 2", "word 2"], { size: 13, c: "g1", bold: true }); for (let k = 0; k < L; k++) g.box("r" + k, Xr(k), y2, u - 4, h, { t: "", r: 6, c: "line", fill: "pane", dash: true, layer: 0 }); [a, b].forEach((s, w) => s.split("").forEach((c, i) => { const p = pos[w + "_" + i], col = w ? "g1" : "g0", fr = st.t && st.cmp && p === st.t - 1; let on = !!fr, cc = col; if (st.cmp && p == null) { const q = i - st.cmp[w]; if (q === st.cmp[2]) { on = true; cc = "g3"; } } g.box(`w${w}_${i}`, p == null ? Xt(i) : Xr(p), p == null ? (w ? y1 : y0) : y2, u - 4, h, { t: c, size: 18, bold: true, r: 6, c: st.bad && i === 0 ? "red" : cc, fill: fr ? "solid" : "tint", on: on || (st.bad && i === 0) }); })); y = y2 + 32; }
    if (st.done) ans(sm ? answer : "✓");
    g.text("floor", 0, y, "");
  },
};
