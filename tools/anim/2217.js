const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2217, Find Palindrome With Fixed Length. The first half decides the whole palindrome and also its rank, and the halves are simply consecutive numbers. So the q-th one starts from the q-th half, then gets mirrored. Viewers play, pause, step or scrub, switch language, change speed and try random a few queries and a length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 37, 250, 901], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 90], 3] },
    ex1: { name: ["Độ dài chẵn", "Even length"], input: [[2, 4, 6], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = r(1, 6), c = 9 * 10 ** (Math.ceil(L / 2) - 1); return [arr(r(1, 5), () => r(1, Math.ceil(c * 1.15))), L];
  },
  code: [
    ["h = số chữ số của nửa đầu   (kể cả chữ số giữa)", "h = digits in the first half   (with the middle digit)"],
    ["có 9 × 10^(h−1) nửa đầu,   nhỏ nhất là 10^(h−1)", "there are 9 × 10^(h−1) halves,   the smallest is 10^(h−1)"],
    ["với mỗi truy vấn q:", "for each query q:"],
    ["    q lớn hơn số nửa đầu:   kết quả −1", "    q exceeds the number of halves:   result −1"],
    ["    nửa đầu = 10^(h−1) + q − 1,     rồi soi gương", "    half = 10^(h−1) + q − 1,     then mirror it"],
    ["trả về các kết quả", "return the results"],
  ],

  record([Q, L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const h = Math.ceil(L / 2), s0 = 10 ** (h - 1), ct = 9 * s0, mk = (v) => { const a = String(v); return a + [...a].reverse().join("").slice(L % 2); }, answer = Q.map((q) => (q > ct ? -1 : Number(mk(s0 + q - 1)))), sm = Q.length <= 7, ls = [0, 1, 2, 3].filter((z) => z < ct).map((z) => mk(s0 + z)), al = 10 ** L - 10 ** (L - 1);
    push(0, [`Số đối xứng có ${num(L)} chữ số`, `Palindromes with ${numE(L)} digit${es(L)}`], ["Đọc xuôi hay ngược đều giống nhau. Mỗi truy vấn q hỏi số <b>nhỏ thứ q</b>.", "They read the same both ways. Each query q asks for the <b>q-th smallest</b>."], { ls });
    push(0, ["Mỗi truy vấn một số", "One number per query"], ["Không đủ thì trả về −1.", "Not enough of them gives −1."], { k: Q.length });
    push(1, ["Thử từng số một?", "Check number after number?"], L <= 9 ? [`Có tới <b>${num(L === 1 ? 9 : al)}</b> số phải thử, và với 15 chữ số thì không thể.`, `There are <b>${numE(L === 1 ? 9 : al)}</b> numbers to check, and 15 digits would be hopeless.`] : ["Có hơn một tỉ số để thử. Không thể.", "Over a billion numbers to check. Hopeless."], { k: 0 });
    push(2, ["Nửa đầu quyết định tất cả", "The first half decides it all"], ["Nửa sau chỉ là <b>ảnh gương</b>. Nửa đầu lớn hơn thì cả số lớn hơn.", "The rest is just a <b>mirror image</b>. A larger half means a larger number."], { ls, lines: [0] });
    push(2, ["Các nửa đầu là số liên tiếp", "The halves are consecutive numbers"], [`${ls.slice(0, 3).map((v) => v.slice(0, h)).join(", ")}, … Có <b>${num(ct)}</b> nửa đầu, bắt đầu từ ${num(s0)}.`, `${ls.slice(0, 3).map((v) => v.slice(0, h)).join(", ")}, … There are <b>${numE(ct)}</b> halves, starting at ${numE(s0)}.`], { ls, lines: [1] });
    (sm ? Q : Q.slice(0, 6)).forEach((q, i) => { const bad = q > ct, a = s0 + q - 1; push(2, bad ? [`q = ${num(q)}: không có`, `q = ${numE(q)}: none`] : [`q = ${num(q)}: nửa đầu ${num(a)}`, `q = ${numE(q)}: half ${numE(a)}`], bad ? [`Chỉ có ${num(ct)} số như vậy. Trả về <b>−1</b>.`, `There are only ${numE(ct)}. Return <b>−1</b>.`] : [`${num(s0)} + ${num(q)} − 1 = <b>${num(a)}</b>. Soi gương${L % 2 && L > 1 ? ", <b>không lặp</b> chữ số giữa" : ""}.`, `${numE(s0)} + ${numE(q)} − 1 = <b>${numE(a)}</b>. Mirror it${L % 2 && L > 1 ? ", <b>without repeating</b> the middle digit" : ""}.`], { k: i + 1, i, cur: bad ? null : mk(a), bad, lines: bad ? [2, 3] : [2, 4] }); });
    end(["Mọi truy vấn đã có kết quả.", "Every query is answered."], ["Mỗi truy vấn chỉ ghép L chữ số: <b>O(Q·L)</b>.", "Each query just writes L digits: <b>O(Q·L)</b>."], ["Tìm số thứ q có cấu trúc? Tìm <b>phần quyết định</b> rồi đếm trên đó.", "The q-th structured number? Find <b>the part that decides</b> and count on it."], { k: Q.length, lines: [5] });
    return { answer, steps, Q: Q.slice(0, 7), h, L, answer };
  },

  draw(st, g, { Q, h, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const s = Math.min(38, (W - 20) / L), row = (key, t, Y, big) => [...t].forEach((c, i) => { const mid = L % 2 === 1 && i === h - 1 && L > 1; g.box(`${key}_${i}`, W / 2 + (i - (L - 1) / 2) * s, Y, s - (L > 9 ? 2 : 5), big ? 42 : 30, { t: c, size: Math.min(big ? 22 : 17, s * 0.62), bold: true, r: 5, c: i < h ? "g0" : "g1", fill: i < h ? (big ? "solid" : "tint") : "tint", on: mid && big }); }); if (st.ls) { st.ls.forEach((t, z) => row("l" + z, t, y + 20 + z * 37, false)); y += 20 + (st.ls.length - 1) * 37 + 24; note("lg", ["xanh: nửa đầu, cam: ảnh gương", "blue: first half, orange: mirror image"], { size: 12.5, c: "soft" }); } if (st.cur) { row("c", st.cur, y + 28, true); y += 28 + 32; } else if (st.bad) { g.box("no", W / 2, y + 28, 44, 42, { t: "−1", size: 20, bold: true, r: 6, c: "red", fill: "tint", on: true }); y += 60; } if (st.k != null) chips("q", Q.map((q, i) => i < st.k ? `${q} → ${String(answer[i]).replace("-", "−")}` : `q = ${q}`), (_, i) => (i === st.i ? (st.bad ? "red!" : "g2!") : i < st.k ? (answer[i] < 0 ? "red" : "g2") : ""), { size: 14, h: 28 });
    if (st.done) ans(["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
