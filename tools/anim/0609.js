const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 609, Find Duplicate File in System. Names do not matter, only what is inside. So use the content itself as a label, put every path into the box with that label, and boxes with two or more paths are the groups. Viewers play, pause, step or scrub, switch language, change speed and try random up to four folders with up to three tiny files each.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["a 1.txt(hi) 2.txt(ok)", "b 3.txt(hi)", "b/c 1.txt(ok) 5.txt(yo)", "d 1.txt(hi)"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["root/a 1.txt(abcd) 2.txt(efgh)", "root/c 3.txt(abcd)", "root/c/d 4.txt(efgh)", "root 4.txt(efgh)"]] },
    ex1: { name: ["Không có nhóm nào", "No group at all"], input: [["root a.txt(x) b.txt(y) c.txt(z)"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let q = 0; return [["a", "b", "a/c", "d"].slice(0, r(1, 4)).map((d) => [d, ...arr(r(1, 3), () => `${++q}.txt(${["hi", "ok", "yo", "no"][r(0, 3)]})`)].join(" "))];
  },
  code: [
    ["hộp = {} (nội dung → các đường dẫn)", "box = {} (content → paths)"],
    ["với mỗi dòng,     tách theo dấu cách:", "for each line,     split at the spaces:"],
    ["    mảnh đầu là thư mục", "    the first piece is the folder"],
    ["    mỗi mảnh sau:     tên trước “(”,     nội dung trong ngoặc", "    every later piece:     name before “(”,     content inside"],
    ["        hộp[nội dung] thêm thư mục + “/” + tên", "        box[content] gets folder + “/” + name"],
    ["trả về các hộp có từ 2 đường dẫn", "return the boxes with 2 or more paths"],
  ],

  record([P]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = [], G = {}, D = []; P.forEach((e, d) => { const [dir, ...fs] = e.split(" "); D.push(dir); fs.forEach((f) => { const k = f.indexOf("("), nm = f.slice(0, k), ct = f.slice(k + 1, -1); F.push({ d, nm, ct, p: dir + "/" + nm }); (G[ct] ??= []).push(dir + "/" + nm); }); }); const keys = [...new Set(F.map((f) => f.ct))], answer = keys.map((k) => G[k]).filter((g0) => g0.length > 1), n = F.length, sm = n <= 9 && F.every((f) => f.p.length <= 16 && f.ct.length <= 6) && D.length <= 5, pr = n * (n - 1) / 2, ex = keys.find((k) => G[k].length > 1), nam = F.find((f, i) => F.some((h, j) => j < i && h.nm === f.nm && h.ct !== f.ct)), nm2 = F.find((f, i) => F.some((h, j) => j < i && h.nm === f.nm));
    push(0, ["Những tệp nào giống hệt nhau?", "Which files are exactly the same?"], ["Mỗi dòng là một thư mục và các tệp trong đó, viết <b>tên(nội dung)</b>. Tìm mọi nhóm từ hai tệp trở lên có <b>cùng nội dung</b>.", "Each line is a folder with its files, written <b>name(content)</b>. Find every group of two or more files with <b>the same content</b>."], { k: -1 });
    push(0, answer.length ? [`${num(answer.length)} nhóm`, `${numE(answer.length)} group${es(answer.length)}`] : ["Không có nhóm nào", "No group"], sm && answer.length ? [answer.map((g0) => g0.join(", ")).join("; ") + ".", answer.map((g0) => g0.join(", ")).join("; ") + "."] : answer.length ? [`Trong ${num(n)} tệp.`, `Among ${numE(n)} files.`] : ["Mọi nội dung đều khác nhau.", "All contents differ."], { k: n - 1, fi: 1 });
    push(1, ["So từng cặp tệp?", "Compare every pair of files?"], [`${num(n)} tệp là <b>${num(pr)}</b> cặp, tăng rất nhanh khi nhiều tệp.${nm2 ? ` Còn so tên thì vô ích: có nhiều tệp cùng tên <b>${nm2.nm}</b>${nam ? " mà nội dung khác nhau" : ""}.` : ""}`, `${numE(n)} file${es(n)} make <b>${numE(pr)}</b> pair${es(pr)}, growing fast with more files.${nm2 ? ` And names are no help: several are called <b>${nm2.nm}</b>${nam ? " with different content" : ""}.` : ""}`], { k: -1 });
    push(2, ["Dùng chính nội dung làm nhãn hộp", "Use the content as the label of a box"], ["Không cần biết cặp nào giống nhau, chỉ cần <b>gom nhóm</b>. Tệp nào cũng bỏ vào hộp mang nhãn là nội dung của nó.", "We need not know which pairs match, only <b>the groups</b>. Every file goes into the box labelled with its content."], { k: -1, bx: 1, lines: [0] });
    if (sm) F.forEach((f, k) => { const c = F.slice(0, k + 1).filter((h) => h.ct === f.ct).length; push(2, [`${f.p}: hộp “${f.ct}”`, `${f.p}: box “${f.ct}”`], [c === 1 ? "Chưa có hộp này nên mở hộp mới." : `Hộp này giờ có <b>${c}</b> đường dẫn.`, c === 1 ? "There is no such box yet, open a new one." : `This box now holds <b>${c}</b> paths.`], { k, cur: 1, bx: 1, lines: k && F[k - 1].d === f.d ? [3, 4] : [1, 2, 3, 4] }); }); else push(2, ["Bỏ từng tệp vào hộp", "Put every file into its box"], [`${num(n)} tệp, ${num(keys.length)} hộp.`, `${numE(n)} files, ${numE(keys.length)} boxes.`], { k: -1, lines: [1, 2, 3, 4] });
    push(2, ["Giữ các hộp có từ hai đường dẫn", "Keep boxes with two or more paths"], [answer.length === keys.length ? "Hộp nào cũng đủ." : `Bỏ ${num(keys.length - answer.length)} hộp chỉ có một.`, answer.length === keys.length ? "Every box qualifies." : `Drop ${numE(keys.length - answer.length)} box${keys.length - answer.length === 1 ? "" : "es"} with just one.`], { k: n - 1, bx: 1, fi: 1, lines: [5] });
    end([answer.length ? `Có <b>${num(answer.length)}</b> nhóm.` : "Không có nhóm nào.", answer.length ? `<b>${numE(answer.length)}</b> group${es(answer.length)}.` : "There is no group."], ["Mỗi chữ đọc một lần: <b>O(tổng độ dài)</b>.", "Every letter is read once: <b>O(total length)</b>."], ["Tìm những thứ giống nhau: chọn một <b>khóa</b> chung rồi <b>gom bằng bảng băm</b>.", "To find equal things: choose a common <b>key</b> and <b>group with a hash table</b>."], { k: n - 1, bx: 1, fi: 1 });
    return { answer, steps, D: sm ? D : [], F: sm ? F : [], keys: sm ? keys : [], sm, ng: answer.length, answer };
  },

  draw(st, g, { D, F, keys, sm, ng }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều tệp để vẽ)", "(too many files to draw)"]); else { const G = ["g0", "g1", "g3", "g4", "g2", "red", "soft"], C = (c) => G[keys.indexOf(c) % 7], cnt = {}; F.forEach((f) => { cnt[f.ct] = (cnt[f.ct] || 0) + 1; }); const flow = (k, lab, lc, items, look0) => { const lw = Math.max(58, Math.min(92, lab.length * 7.4 + 14)), xl = Math.max(6, W / 2 - 215), h = 27; let x = xl + lw + 8; const y0 = y + 15; g.text(k + "L", xl + lw, y0, lab, { size: 13.5, bold: true, a: "end", c: lc }); let yy = y0; items.forEach((t, i) => { const w = t.length * 6.9 + 14; if (x + w > W - 4 && x > xl + lw + 8) { x = xl + lw + 8; yy += h + 5; } g.box(k + "c" + i, x + w / 2, yy, w, h, { t, size: 13, bold: true, r: 6, ...look(look0(i)) }); x += w + 6; }); y = yy + 18; }; if (!st.bx || st.cur || st.k < 0) D.forEach((d, q) => { const ix = F.map((_, i) => i).filter((i) => F[i].d === q); flow("d" + q, d, "soft", ix.map((i) => `${F[i].nm}(${F[i].ct})`), (j) => (st.bx && ix[j] > st.k ? "line" : C(F[ix[j]].ct)) + (st.cur && ix[j] === st.k ? "#" : "")); }); if (st.bx || st.fi) { y += 6; g.line("sp", 14, y, W - 14, y, { c: "line", w: 1.5 }); y += 6; if (st.k < 0) { note("em", ["các hộp còn trống", "no boxes yet"], { size: 13, c: "soft" }); } keys.forEach((c, q) => { const ix = F.map((_, i) => i).filter((i) => F[i].ct === c && i <= st.k); if (!ix.length) return; const dead = st.fi && cnt[c] < 2; flow("k" + q, `“${c}”`, dead ? "soft" : C(c), ix.map((i) => F[i].p), (j) => (dead ? "line~" : C(c)) + (st.cur && ix[j] === st.k ? "!" : "")); }); } }
    if (st.done) ans([`${ng} nhóm`, `${ng} group${ng === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
