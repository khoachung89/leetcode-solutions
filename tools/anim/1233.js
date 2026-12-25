const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1233, Remove Sub-Folders from the Filesystem. After sorting, all sub-folders of a folder stand right behind it, so each path is compared with just the last one kept. Compare with a slash at the end, or /ab would look like a child of /a. Viewers play, pause, step or scrub, switch language, change speed and try random short paths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["/a/b", "/c/d/e", "/ab", "/a", "/c/d", "/a/bc/d"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"]] },
    ex1: { name: ["Không có thư mục con", "No sub-folder"], input: [["/a/b/c", "/a/b/ca", "/a/b/d"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = () => Array.from({ length: r(1, 3) }, () => "/" + ["a", "b", "ab"][r(0, 2)]).join(""); return [[...new Set(arr(r(1, 7), p))]];
  },
  code: [
    ["sắp xếp các đường dẫn          ( \"/\" đứng trước mọi chữ cái)", "sort the paths          ( \"/\" comes before every letter)"],
    ["với từng đường dẫn p:", "for each path p:"],
    ["    p bắt đầu bằng (thư mục giữ cuối cùng + \"/\"):     bỏ", "    p starts with (last kept folder + \"/\"):     drop it"],
    ["    không thì:     giữ p", "    otherwise:     keep p"],
    ["trả về các thư mục đã giữ", "return the folders kept"],
  ],

  record([F]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...F].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), answer = [], T = []; let last = null, li = -1; S.forEach((p, i) => { const sub = last !== null && p.startsWith(last + "/"); if (T.length < 13) T.push({ i, sub, last, li, pre: !sub && last !== null && p.startsWith(last) }); if (!sub) { answer.push(p); last = p; li = i; } }); const n = F.length, seg = S.map((p) => p.slice(1).split("/")), sm = n <= 9 && S.every((p) => p.length <= 14) && T.length === n, kp = S.map((p) => answer.includes(p)), nv = F.filter((p) => !F.some((q) => q !== p && p.startsWith(q))).length, bad = F.find((p) => answer.includes(p) && F.some((q) => q !== p && p.startsWith(q)));
    push(0, ["Bỏ các thư mục nằm trong thư mục khác", "Drop folders that lie inside another"], ["Danh sách có cả cha lẫn con thì <b>chỉ giữ cha</b>. Con ở mọi cấp đều bỏ.", "If both a parent and its child are listed, <b>keep only the parent</b>. Children at any depth go."], { k: 0 });
    push(0, [`Giữ ${num(answer.length)} trong ${num(n)}`, `Keep ${numE(answer.length)} of ${numE(n)}`], [sm ? answer.join(", ") + "." : "Phần còn lại là thư mục con.", sm ? answer.join(", ") + "." : "The rest are sub-folders."], { k: 0 });
    push(1, ["Cứ \"bắt đầu giống nhau\" là con?", "Same beginning means a child?"], nv < answer.length && bad ? [`Sẽ bỏ nhầm <b>${bad}</b>: nó bắt đầu giống ${F.find((q) => q !== bad && bad.startsWith(q))} nhưng <b>không nằm trong</b> đó. Phải so cả dấu / ở cuối.`, `That wrongly drops <b>${bad}</b>: it begins like ${F.find((q) => q !== bad && bad.startsWith(q))} but is <b>not inside</b> it. Include the closing / when comparing.`] : ["Cẩn thận: /ab bắt đầu bằng /a mà <b>không nằm trong</b> /a. Phải so cả dấu / ở cuối. Và so mọi cặp thì quá chậm.", "Careful: /ab begins with /a yet is <b>not inside</b> /a. Include the closing / when comparing. And testing all pairs is too slow."], { k: 0, bad: nv < answer.length && bad ? S.indexOf(bad) : -1 });
    push(2, ["Sắp xếp trước", "Sort first"], ["Dấu / đứng trước mọi chữ cái, nên các con của một thư mục nằm <b>liền ngay sau nó</b>, không ai chen vào.", "A / comes before every letter, so the children of a folder stand <b>right behind it</b>, with nothing in between."], { k: 0, v: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.sub ? [`${S[t.i]} nằm trong ${t.last}: bỏ`, `${S[t.i]} is inside ${t.last}: drop`] : [`${S[t.i]}: giữ`, `${S[t.i]}: keep`], t.sub ? [`Nó bắt đầu bằng <b>${t.last}/</b>.`, `It starts with <b>${t.last}/</b>.`] : t.last === null ? ["Đường dẫn đầu tiên luôn được giữ.", "The first path is always kept."] : t.pre ? [`Giống ${t.last} ở đầu, nhưng <b>không</b> bắt đầu bằng ${t.last}/.`, `It begins like ${t.last}, but <b>not</b> with ${t.last}/.`] : [`Không bắt đầu bằng ${t.last}/. Từ giờ so với thư mục mới này.`, `It does not start with ${t.last}/. From now on compare with this one.`], { k: t.i + 1, v: 1, i: t.i, li: t.li, lines: t.sub ? [1, 2] : [1, 3] })); else push(2, ["So mỗi đường dẫn với cái vừa giữ", "Compare each with the last kept"], ["Mỗi đường dẫn chỉ một lần so.", "One comparison per path."], { k: 0, v: 1, lines: [1, 2, 3] });
    end([sm ? `<b>${answer.join(", ")}</b>.` : `Giữ <b>${num(answer.length)}</b> thư mục.`, sm ? `<b>${answer.join(", ")}</b>.` : `<b>${numE(answer.length)}</b> folder${es(answer.length)} kept.`], ["Sắp xếp <b>O(n log n)</b> lần so chuỗi, rồi một lượt.", "Sorting takes <b>O(n log n)</b> string comparisons, then one pass."], ["Sắp xếp biến \"so với tất cả\" thành <b>\"so với một\"</b>.", "Sorting turns \"compare with all\" into <b>\"compare with one\"</b>."], { k: n, v: 1, lines: [4] });
    return { answer, steps, seg: sm ? seg : [], od: sm ? S.map((p) => F.indexOf(p)) : [], kp, n, sm, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { seg, od, kp, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(the list is too long to draw)"]); else { const h = 36, w = (t) => 22 + (t.length + 1) * 9, tot = seg.map((s) => s.reduce((a, t) => a + w(t) + 3, 0)), mx = Math.max(...tot), x0 = Math.max(34, W / 2 - mx / 2 + 6), y0 = y + 2; seg.forEach((s, i) => { const row = st.v ? i : od[i], cy = y0 + (row + 0.5) * h, dn = i < st.k, cur = st.i === i, L = st.li >= 0 ? seg[st.li] : null; let x = x0; s.forEach((t, j) => { const ww = w(t), sh = cur && L && j < L.length && L.slice(0, j + 1).every((q, z) => q === s[z]); g.box("s" + i + "_" + j, x + ww / 2, cy, ww, h - 7, { t: "/" + t, size: 15, bold: dn && kp[i], r: 6, c: st.bad === i ? "red" : dn ? (kp[i] ? "g2" : sh ? "g1" : "red") : st.li === i ? "g2" : "g0", fill: dn && !kp[i] && !cur ? "pane" : "tint", on: cur || st.li === i || st.bad === i, dash: dn && !kp[i], dim: dn && !kp[i] && !cur }); x += ww + 3; }); if (dn) g.text("m" + i, x0 - 15, cy, kp[i] ? "✓" : "✗", { size: 16, bold: true, c: kp[i] ? "g2" : "red" }); }); y = y0 + n * h + 6; }
    if (st.done) ans([`${out} thư mục`, `${outE} folder${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
