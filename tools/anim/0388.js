const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 388, Longest Absolute File Path. The lines already come in the order of a walk through the tree. For each depth keep only how long the path to it is, and overwrite the deeper entries when a line steps back out. Viewers play, pause, step or scrub, switch language, change speed and try random listings of three to eight lines.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["app\n\tdoc\n\t\tnotes\n\t\t\ta.md\n\tsrc\n\t\tmain.txt\n\tlogo.png"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dir\n\tsubdir1\n\tsubdir2\n\t\tfile.ext"] },
    ex1: { name: ["Không có tệp nào", "No files at all"], input: ["a\n\tb\n\t\tc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 8), o = []; let d = -1, last = true; for (let i = 0; i < n; i++) { d = last ? r(Math.max(0, d), d + 1) : r(0, d); if (!i) d = 0; const f = r(0, 1), nm = arr(r(1, 6), () => "abcdefgh"[r(0, 7)]).join(""); o.push("\t".repeat(d) + nm + (f ? ".txt" : "")); last = !f; } return [o.join("\n")];
  },
  code: [
    ["dài[0] = 0", "len[0] = 0"],
    ["với mỗi dòng (sâu d, tên t):", "for each line (depth d, name t):"],
    ["    là tệp:     lớn nhất = max(lớn nhất, dài[d] + |t|)", "    a file:     best = max(best, len[d] + |t|)"],
    ["    là thư mục:     dài[d + 1] = dài[d] + |t| + 1          (thêm dấu /)", "    a folder:     len[d + 1] = len[d] + |t| + 1          (plus the slash)"],
    ["trả về lớn nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Z = s.split("\n").map((l) => { const t = l.replace(/^\t+/, ""); return { t, d: l.length - t.length, f: t.includes(".") }; }), n = Z.length, pre = [0], S = [], pth = []; let answer = 0, bi = -1; Z.forEach((z, i) => { pth.length = z.d; pth.push(z.t); if (z.f) { const v = pre[z.d] + z.t.length, up = v > answer; if (up) { answer = v; bi = i; } S.push({ i, v, up, p: [...pre.slice(0, z.d + 1)], path: pth.join("/"), bst: answer }); } else { pre.length = z.d + 1; pre.push(pre[z.d] + z.t.length + 1); S.push({ i, v: pre[z.d + 1], p: [...pre], path: pth.join("/") + "/", bst: answer }); } }); const sm = n <= 10 && Math.max(...Z.map((z) => z.t.length + z.d * 2)) <= 20, nf = Z.filter((z) => z.f).length, ln = bi >= 0 ? S[bi].path : "", lg = Z.reduce((a, z) => (z.f && z.t.length > (a ? a.t.length : 0) ? z : a), null), li = lg ? Z.indexOf(lg) : -1, sh = (p) => (p.length > 34 ? p.slice(0, 15) + "…" + p.slice(-15) : p);
    push(0, ["Đường dẫn tới tệp dài nhất", "The longest path to a file"], [`Mỗi dòng một mục, <b>lùi vào càng nhiều thì càng sâu</b>. Tên có dấu chấm là tệp. Tính độ dài đường dẫn đầy đủ, kể cả các dấu /.`, `One entry per line, and <b>the more it is indented the deeper it lies</b>. A name with a dot is a file. Take the length of the full path, slashes included.`], { k: 0 });
    push(0, bi >= 0 ? [`Dài nhất: ${num(answer)}`, `The longest: ${numE(answer)}`] : ["Không có tệp: 0", "No files: 0"], bi >= 0 ? [`<b>${sh(ln)}</b>`, `<b>${sh(ln)}</b>`] : ["Đường dẫn tới thư mục không tính.", "Paths to folders do not count."], { k: 0, b: bi });
    push(1, lg && li !== bi ? ["Lấy tệp có tên dài nhất?", "Take the file with the longest name?"] : ["Ghép đủ mọi đường dẫn ra chữ?", "Write out every full path?"], lg && li !== bi ? [`${lg.t} có tên dài nhất, nhưng cả đường dẫn chỉ dài <b>${num(S[li].v)}</b>, kém ${num(answer)}. Các thư mục cha cũng tính.`, `${lg.t} has the longest name, but its whole path is only <b>${numE(S[li].v)}</b> long, less than ${numE(answer)}. The parent folders count too.`] : ["Đúng, nhưng phần đầu chung bị <b>chép đi chép lại</b>. Ta chỉ cần độ dài, không cần chữ.", "Correct, but the shared front part is <b>copied again and again</b>. Only lengths are needed, not the letters."], { k: 0, bad: lg && li !== bi ? li : -1 });
    push(2, ["Mỗi độ sâu chỉ nhớ một con số", "One number per depth is enough"], ["<b>dài[d]</b> là độ dài phần đứng trước một mục ở độ sâu d, tính cả dấu /. Khi quay ra ngoài, các số ở sâu hơn <b>bị ghi đè</b>, không cần nữa.", "<b>len[d]</b> is the length of everything in front of an entry at depth d, slash included. When we step back out, deeper numbers are <b>overwritten</b>."], { k: 0, p: [0], lines: [0] });
    if (sm) S.forEach((t, k) => { const z = Z[t.i]; push(2, z.f ? [`Tệp ${z.t}: ${t.p[z.d]} + ${z.t.length} = ${t.v}`, `File ${z.t}: ${t.p[z.d]} + ${z.t.length} = ${t.v}`] : [`Thư mục ${z.t}: ${t.p[z.d]} + ${z.t.length} + 1 = ${t.v}`, `Folder ${z.t}: ${t.p[z.d]} + ${z.t.length} + 1 = ${t.v}`], z.f ? [`<b>${sh(t.path)}</b>${t.up ? ", dài nhất tới giờ" : `, không hơn ${t.bst}`}.`, `<b>${sh(t.path)}</b>${t.up ? ", the longest so far" : `, not more than ${t.bst}`}.`] : [`dài[${z.d + 1}] = <b>${t.v}</b>, cho những gì nằm trong ${z.t}.`, `len[${z.d + 1}] = <b>${t.v}</b>, for whatever is inside ${z.t}.`], { k: k + 1, p: t.p, c: t.i, at: z.f ? z.d : z.d + 1, lines: z.f ? [1, 2] : [1, 3] }); }); else push(2, ["Đọc lần lượt từng dòng", "Read line by line"], [`${num(n)} dòng, ${num(nf)} tệp.`, `${numE(n)} line${es(n)}, ${numE(nf)} file${es(nf)}.`], { k: 0, lines: [1, 2, 3] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi ký tự đọc một lần: <b>O(n)</b>, nhớ một số cho mỗi độ sâu.", "Each character is read once: <b>O(n)</b>, with one number per depth."], ["Danh sách thụt lề là <b>cây đi theo thứ tự trước</b>: ngăn xếp đánh số theo độ sâu là đủ.", "An indented list is <b>a tree in preorder</b>: a stack indexed by depth is enough."], { k: S.length, b: bi });
    return { answer, steps, Z: sm ? Z : [], V: S.map((t) => t.v), D: Math.max(...S.map((t) => t.p.length)), sm, as: num(answer), answer };
  },

  draw(st, g, { Z, V, D, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(listing too long to draw)"]); else { const rh = 34, ind = 26, wd = (z) => Math.max(38, z.t.length * 9 + 20), mw = Math.max(...Z.map((z) => z.d * ind + wd(z))) + 62, x0 = Math.max(4, (W - mw) / 2), y0 = y + 18; Z.forEach((z, i) => { const yy = y0 + i * rh, x = x0 + z.d * ind; if (z.d) { let p = i - 1; while (p >= 0 && Z[p].d >= z.d) p--; const px = x0 + (z.d - 1) * ind + 12; g.line("v" + i, px, y0 + p * rh + 14, px, yy, { c: "line", w: 1.6 }); g.line("h" + i, px, yy, x, yy, { c: "line", w: 1.6 }); } const w = wd(z), cur = st.c === i && !st.done, best = st.b === i, bad = st.bad === i, on = i < st.k; g.box("n" + i, x + w / 2, yy, w, 27, { t: z.t, size: 14.5, bold: true, r: z.f ? 13 : 5, c: best ? "g2" : bad ? "red" : cur ? "g1" : z.f ? "g3" : "g0", fill: best || cur || bad ? "solid" : "tint" }); if (on || best || bad) g.text("l" + i, x + w + 8, yy, (z.f ? "= " : "→ ") + V[i], { size: 14, bold: true, a: "start", c: best ? "g2" : bad ? "red" : cur ? "g1" : z.f ? "g3" : "soft" }); }); y = y0 + Z.length * rh + 2; if (st.p) { const cw = Math.min(46, (W - 60) / D), bx = W / 2 - (D * cw) / 2 + 20; g.text("pl", bx - 8, y + 12, g.t(["dài", "len"]), { size: 13.5, a: "end", c: "soft" }); for (let d = 0; d < D; d++) { const v = st.p[d]; g.box("p" + d, bx + (d + 0.5) * cw, y + 12, cw - 5, 28, { t: v == null ? "" : String(v), size: 15, bold: true, r: 5, c: v == null ? "line" : st.at === d ? "g1" : "g0", fill: v == null ? "none" : "tint", on: st.at === d }); g.text("pd" + d, bx + (d + 0.5) * cw, y + 35, String(d), { size: 11.5, c: "soft" }); } } y += 48; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
