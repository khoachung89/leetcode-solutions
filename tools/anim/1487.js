const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1487, Making File Names Unique. One table does two jobs: it tells which names are taken, and for each taken name which number to try next. Names never become free again, so there is no need to restart from 1. Viewers play, pause, step or scrub, switch language, change speed and try random lists of folder names.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["doc", "doc(1)", "doc", "doc", "doc(1)"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["gta", "gta(1)", "gta", "avalon"]] },
    ex1: { name: ["Không trùng tên nào", "No clash at all"], input: [["pes", "fifa", "gta", "pes(2019)"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => ["a", "a", "b", "a(1)", "b(1)", "a(2)"][r(0, 5)])];
  },
  code: [
    ["kế = bảng:     tên đã dùng → số tiếp theo cần thử", "next = map:     used name → number to try next"],
    ["với mỗi tên:", "for each name:"],
    ["    tên chưa có trong bảng:     dùng luôn,     kế[tên] = 1", "    name not in the map:     use it as is,     next[name] = 1"],
    ["    ngược lại:     k = kế[tên],     tăng k khi tên(k) đã có người dùng", "    otherwise:     k = next[name],     raise k while name(k) is taken"],
    ["        dùng tên(k),     kế[tên] = k + 1,     kế[tên(k)] = 1", "        use name(k),     next[name] = k + 1,     next[name(k)] = 1"],
    ["trả về các tên đã dùng", "return the names used"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(), answer = [], T = [], sm = n <= 7 && A.every((s) => s.length <= 9); A.forEach((s, i) => { if (!M.has(s)) { M.set(s, 1); answer.push(s); if (sm) T.push({ i, nw: 1, K: answer.map((x) => M.get(x)) }); return; } const k0 = M.get(s); let k = k0; while (M.has(`${s}(${k})`)) k++; const w = `${s}(${k})`; M.set(s, k + 1); M.set(w, 1); answer.push(w); if (sm) T.push({ i, k0, k, w, src: answer.indexOf(s), K: answer.map((x) => M.get(x)) }); });
    const seen = new Map(), cb = (() => { const u = new Set(); for (let i = 0; i < n; i++) { const c = seen.get(A[i]) || 0; seen.set(A[i], c + 1); const w = c ? `${A[i]}(${c})` : A[i]; if (u.has(w)) return [i, w]; u.add(w); } return null; })(), ch = T.filter((t) => !t.nw).length, chg = answer.filter((w, i) => w !== A[i]).length, L = T.length ? T[T.length - 1].K : [];
    push(0, ["Đặt tên thư mục không trùng", "Folder names must not clash"], ["Tạo lần lượt các thư mục. Tên đã bị dùng thì thêm đuôi <b>(k)</b> với k nhỏ nhất còn trống. Tên thật của từng thư mục là gì?", "Create the folders one by one. If a name is taken, add <b>(k)</b> with the smallest free k. What is each folder really called?"], { k: 0 });
    push(0, [`${num(chg)} thư mục phải đổi tên`, `${numE(chg)} folder${es(chg)} renamed`], [chg ? "Cột phải là tên thật được dùng." : "Không tên nào bị trùng.", chg ? "The right column shows the names actually used." : "No name was taken."], { k: n });
    push(1, ["Trùng lần thứ mấy thì đuôi mấy?", "Second time gets (1), third gets (2)?"], cb ? [`Sai: thư mục thứ ${num(cb[0] + 1)} sẽ thành <b>${cb[1]}</b>, mà tên đó <b>đã có rồi</b>. Người ta có thể xin thẳng một tên có đuôi.`, `Wrong: folder ${numE(cb[0] + 1)} would become <b>${cb[1]}</b>, which <b>already exists</b>. Someone may ask for a name with a number directly.`] : ["Không đủ: người ta có thể xin thẳng một tên có đuôi như <b>a(1)</b>, chiếm chỗ trước.", "Not enough: someone may ask directly for a name like <b>a(1)</b> and take the spot first."], { k: 0 });
    push(2, ["Nhớ số cần thử tiếp", "Remember the number to try next"], ["Tên đã dùng thì <b>không bao giờ trống lại</b>. Nên với mỗi tên, nhớ số k tiếp theo cần thử, khỏi thử lại từ 1.", "A used name is <b>never free again</b>. So keep the next k to try for each name instead of starting over at 1."], { k: 0, K: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.nw ? [`${A[t.i]}: còn trống`, `${A[t.i]}: free`] : [`${A[t.i]}: đã có, dùng (${t.k})`, `${A[t.i]}: taken, use (${t.k})`], t.nw ? ["Dùng luôn, ghi vào bảng với số 1.", "Use it and enter it in the map with 1."] : [`${t.k > t.k0 ? `Thử từ ${t.k0}, ${t.k - t.k0 === 1 ? `(${t.k0})` : `(${t.k0}) tới (${t.k - 1})`} đã có người dùng.` : `Lần trước đã nhớ số ${t.k0}, thử là được ngay.`} Lần sau bắt đầu từ <b>${t.k + 1}</b>.`, `${t.k > t.k0 ? `Start at ${t.k0}; ${t.k - t.k0 === 1 ? `(${t.k0}) is` : `(${t.k0}) to (${t.k - 1}) are`} taken.` : `The map says ${t.k0}, and it is free at once.`} Next time start at <b>${t.k + 1}</b>.`], { k: t.i + 1, i: t.i, K: t.K, src: t.src, lines: t.nw ? [1, 2] : [1, 3, 4] })); else push(2, ["Xử lý từng tên một", "Handle the names one by one"], ["Mỗi đuôi bị nhảy qua nhiều nhất một lần.", "Each number is skipped at most once."], { k: 0, lines: [1, 2, 3, 4] });
    end([sm && answer.join(", ").length < 70 ? `<b>${answer.join(", ")}</b>` : `Đủ ${num(n)} tên, không trùng.`, sm && answer.join(", ").length < 70 ? `<b>${answer.join(", ")}</b>` : `All ${numE(n)} names, no clash.`], ["Mỗi đuôi chỉ bị nhảy qua một lần: gần như <b>O(tổng độ dài các tên)</b>.", "Each number is skipped only once: about <b>O(total length of the names)</b>."], ["Thứ gì <b>chỉ mất đi, không trở lại</b> thì nhớ chỗ đã tìm tới, đừng tìm lại từ đầu.", "If things <b>only get used up</b>, remember how far you searched and never start over."], { k: n, K: sm ? L : null, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, cnt: num(n), cntE: numE(n), answer };
  },

  draw(st, g, { A, n, sm, cnt, cntE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều tên để vẽ)", "(too many names to draw)"]); else { const bw = Math.min(150, (W - 98) / 2), kx = 50, x1 = W / 2 - kx / 2 - bw / 2 - 14, x2 = x1 + bw + 28, x3 = x2 + bw / 2 + 28, h = 35, y0 = y + 26, fs = bw < 124 ? 14 : 16; g.text("h1", x1, y0 - 14, ["xin tên", "asked for"], { size: 13, c: "soft" }); g.text("h2", x2, y0 - 14, ["tên thật", "gets"], { size: 13, c: "soft" }); if (st.K) g.text("h3", x3, y0 - 14, ["kế", "next"], { size: 13, c: "soft" }); A.forEach((s, i) => { const yy = y0 + (i + 0.5) * h, sh = i < st.k, cur = st.i === i, ch = sh && answer[i] !== s; g.box("a" + i, x1, yy, bw, h - 7, { t: s, size: fs, bold: true, r: 7, c: cur ? "g1" : "g0", fill: "tint", on: cur }); if (sh) g.line("w" + i, x1 + bw / 2 + 3, yy, x2 - bw / 2 - 3, yy, { c: cur ? "g1" : "soft", w: 2, arrow: true }); g.box("b" + i, x2, yy, bw, h - 7, { t: sh ? answer[i] : "", size: fs, bold: true, r: 7, c: !sh ? "line" : st.src === i ? "red" : ch ? "g3" : "g2", fill: sh ? "tint" : "pane", dash: !sh, on: cur || st.src === i }); if (st.K && i < st.K.length) g.box("k" + i, x3, yy, 34, h - 9, { t: String(st.K[i]), size: 15, bold: true, r: 13, c: st.src === i ? "red" : "soft", fill: "tint", on: st.src === i }); }); y = y0 + n * h + 8; }
    if (st.done) ans([`${cnt} tên`, `${cntE} name${n === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
