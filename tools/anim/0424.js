const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 424, Longest Repeating Character Replacement. Keep the most common letter in the window and change all the others. When that takes too many changes the window just slides along at its full size, since a shorter one could never beat the record. Viewers play, pause, step or scrub, switch language, change speed and try random five to eleven letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ABAACBBCBB", 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["AABABBA", 1] },
    ex1: { name: ["Không được đổi chữ nào", "No changes allowed"], input: ["ABBBCC", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => "AABC"[r(0, 3)]).join(""), r(0, 3)];
  },
  code: [
    ["trái = 0,     kỷ lục = 0", "left = 0,     record = 0"],
    ["với mỗi chữ ở mép phải:", "for each letter at the right end:"],
    ["    đếm[chữ] += 1,     kỷ lục = max(kỷ lục, đếm[chữ])", "    count[letter] += 1,     record = max(record, count[letter])"],
    ["    dài cửa sổ − kỷ lục > k:", "    window length − record > k:"],
    ["        bỏ chữ ở mép trái,     trái += 1", "        drop the letter at the left end,     left += 1"],
    ["trả về độ dài cửa sổ cuối cùng", "return the length of the last window"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = {}, S = []; let l = 0, mx = 0; const sm = n <= 12, ls = [...new Set(s)].sort(); for (let i = 0; i < n; i++) { const c = s[i]; C[c] = (C[c] || 0) + 1; const up = C[c] > mx; mx = Math.max(mx, C[c]); const L = i - l + 1, need = L - mx, sl = need > k; let out = -1; if (sl) { out = l; C[s[l]]--; l++; } if (sm) S.push({ i, l, L, mx, need, sl, out, up, c: ls.map((q) => C[q] || 0) }); } const answer = n - l; let bs = 0, bc = s[0]; if (sm) for (let a = 0; a + answer <= n; a++) { const w = s.slice(a, a + answer); const f = ls.find((q) => answer - [...w].filter((x) => x === q).length <= k); if (f) { bs = a; bc = f; break; } } const seg = s.slice(bs, bs + answer), chg = [...seg].filter((x) => x !== bc).length;
    push(0, ["Đoạn dài nhất đổi được thành một chữ", "The longest stretch made into one letter"], [`${sm ? `Chuỗi “${s}”. ` : ""}Được đổi nhiều nhất <b>${num(k)}</b> chữ. Đoạn liền nhau nào có thể thành <b>toàn một chữ</b>, và dài nhất bao nhiêu?`, `${sm ? `The string “${s}”. ` : ""}At most <b>${numE(k)}</b> letter${es(k)} may be changed. What is the longest stretch that can become <b>all one letter</b>?`], { k: -1 });
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [sm ? `Đoạn “${seg}”: ${chg ? `đổi ${chg} chữ thành ${bc}` : `sẵn toàn chữ ${bc}`}.` : "Đoạn ấy nằm đâu cũng được.", sm ? `The stretch “${seg}”: ${chg ? `change ${chg} into ${bc}` : `already all ${bc}`}.` : "It may lie anywhere."], { k: -1, best: 1 });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], [`Chuỗi dài ${num(n)} có ${num((n * (n + 1)) / 2)} đoạn. Với 100.000 chữ thì tới <b>5 tỉ</b> đoạn: <b>O(n²)</b>.`, `A string of ${numE(n)} has ${numE((n * (n + 1)) / 2)} stretches. With 100,000 letters that is <b>5 billion</b>: <b>O(n²)</b>.`], { k: -1 });
    push(2, ["Giữ chữ nhiều nhất, đổi phần còn lại", "Keep the most common letter, change the rest"], [`Đoạn dùng được khi <b>độ dài − số lần của chữ nhiều nhất ≤ ${num(k)}</b>. Kéo mép phải; vượt quá thì <b>trượt cả hai mép</b>, không cần co lại vì chỉ đoạn dài hơn mới có ích.`, `A stretch works when <b>length − count of its most common letter ≤ ${numE(k)}</b>. Pull the right end; if it is too much, <b>slide both ends</b>. No need to shrink: only a longer one helps.`], { k: -1, t: 1, lines: [0] });
    if (sm) S.forEach((t, q) => push(2, t.sl ? [`Thêm ${s[t.i]}: phải đổi ${t.need} > ${k}, trượt`, `Add ${s[t.i]}: ${t.need} > ${k} changes, slide`] : [`Thêm ${s[t.i]}: đổi ${t.need} ≤ ${k}, dài ${t.L}`, `Add ${s[t.i]}: ${t.need} ≤ ${k}, length ${t.L}`], t.sl ? [`${t.L} − ${t.mx} = ${t.need}. Bỏ ${s[t.out]} ở mép trái, cửa sổ <b>vẫn dài ${t.L - 1}</b>.`, `${t.L} − ${t.mx} = ${t.need}. Drop ${s[t.out]} on the left; the window <b>stays ${t.L - 1} long</b>.`] : [`${t.L} − ${t.mx} = ${t.need}.${t.up ? ` Chữ ${s[t.i]} vừa lập kỷ lục <b>${t.mx}</b> lần.` : ""}`, `${t.L} − ${t.mx} = ${t.need}.${t.up ? ` ${s[t.i]} just set a record of <b>${t.mx}</b>.` : ""}`], { k: q, t: 1, lines: t.sl ? [2, 3, 4] : [2, 3] })); else push(2, ["Đi hết chuỗi", "Go through the string"], [`Cửa sổ cuối dài ${num(answer)}.`, `The last window is ${numE(answer)} long.`], { k: -1, lines: [1, 2, 3, 4] });
    push(2, ["Kỷ lục cũ không cần giảm", "The old record need not go down"], ["Bỏ chữ bên trái có thể làm kỷ lục <b>lỗi thời</b>, nhưng cửa sổ chỉ dài ra khi có <b>kỷ lục mới thật</b>, nên không hề sai.", "Dropping letters may leave the record <b>out of date</b>, but the window only grows with a <b>truly new record</b>, so nothing goes wrong."], { k: sm ? S.length - 1 : -1, t: 1, lines: [5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi mép chỉ đi tới: <b>O(n)</b>.", "Each end only moves forwards: <b>O(n)</b>."], ["Tìm đoạn <b>dài nhất</b>: cửa sổ chỉ việc <b>dài ra hoặc trượt</b>, không cần co lại.", "For the <b>longest</b> stretch, a window may simply <b>grow or slide</b>, never shrink."], { k: -1, best: 1 });
    return { answer, steps, s: sm ? s : "", kk: k, S, ls: sm ? ls : [], sm, bs, bc, as: num(answer), answer };
  },

  draw(st, g, { s, kk, S, ls, sm, bs, bc, as, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const n = s.length, cw = Math.min(40, (W - 6) / n), x0 = (W - n * cw) / 2, t = S[st.k], yy = y + 26, X = (i) => x0 + (i + 0.5) * cw; [...s].forEach((c, i) => { const inb = st.best && i >= bs && i < bs + answer, inw = t && !st.best && i >= t.l && i <= t.i, out = t && i === t.out && !st.best; g.box("c" + i, X(i), yy, cw - 5, 34, { t: c, size: Math.max(12, Math.min(18, cw * 0.55)), bold: true, r: 6, c: inb ? (c === bc ? "g2" : "g1") : out ? "red" : inw ? (i === t.i ? "g1" : "g0") : "soft", fill: inb || inw ? (i === t?.i && !st.best ? "solid" : "tint") : "none", dash: !!out }); if (inb && c !== bc) g.text("cg" + i, X(i), yy + 29, `→ ${bc}`, { size: 13, bold: true, c: "g1" }); }); const a = st.best ? bs : t ? t.l : -1, b = st.best ? bs + answer - 1 : t ? t.i : -1; if (a >= 0) g.box("fr", (X(a) + X(b)) / 2, yy, (b - a + 1) * cw + 1, 42, { t: "", r: 8, c: st.best ? "g2" : "g1", fill: "none", on: true, layer: 2 }); y = yy + 42; if (st.t) { const m = ls.length, c2 = Math.min(56, (W - 20) / m); ls.forEach((c, j) => { const v = t ? t.c[j] : 0, x = W / 2 + (j - (m - 1) / 2) * c2; g.text("lh" + j, x, y + 8, c, { size: 14, bold: true, c: "soft" }); g.box("lv" + j, x, y + 32, c2 - 8, 28, { t: String(v), size: 15, bold: true, r: 5, c: t && s[t.i] === c ? "g1" : "g0", fill: "tint" }); }); y += 54; note("rc", t ? [`kỷ lục một chữ: ${t.mx}`, `record of one letter: ${t.mx}`] : ["kỷ lục một chữ: 0", "record of one letter: 0"], { size: 14, c: "g3", bold: true }); note("ln", t ? [`độ dài cửa sổ: ${t.i - t.l + 1}`, `window length: ${t.i - t.l + 1}`] : [" ", " "], { size: 14, bold: true }); } }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
