const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1415, The k-th Lexicographical String of All Happy Strings of Length n. Once the first letters are fixed, the number of ways to finish is always a power of two. So the sorted list splits into equal blocks: find the block holding place k, take its letter, and look inside. Viewers play, pause, step or scrub, switch language, change speed and try random n and k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, 13] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 9] },
    ex1: { name: ["Không đủ chuỗi", "Not enough strings"], input: [1, 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 5); return [n, r(1, Math.min(100, 3 * 2 ** (n - 1) + (r(0, 5) ? 0 : 3)))];
  },
  code: [
    ["khối = 2^(n − 1)          (số chuỗi vui có chung chữ đầu)", "block = 2^(n − 1)          (happy strings sharing the first letter)"],
    ["k > 3 × khối:     trả về chuỗi rỗng", "k > 3 × block:     return the empty string"],
    ["chữ đầu:     khối nào trong a, b, c chứa vị trí k,     k = vị trí bên trong khối đó", "first letter:     which of the blocks a, b, c holds place k,     k = place inside that block"],
    ["với mỗi chữ sau:     khối = khối / 2", "for each later letter:     block = block / 2"],
    ["    hai chữ khác chữ vừa ghi,     xếp theo thứ tự:     chọn khối chứa k,     k = vị trí bên trong", "    the two letters other than the last one,     in order:     pick the block holding k,     k = place inside"],
    ["trả về các chữ đã ghi", "return the letters written"],
  ],

  record([n, k0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const all = 3 * 2 ** (n - 1), T = [], sm = n <= 5; let answer = "", k = k0 - 1, lo = 1, b = 2 ** (n - 1); if (k0 <= all) for (let q = 0; q < n; q++) { if (q) b /= 2; const op = [..."abc"].filter((c) => c !== answer[answer.length - 1]), p = Math.floor(k / b); T.push({ q, b, op, p, lo, k: k % b, c: op[p], w: answer + op[p] }); lo += p * b; answer += op[p]; k %= b; } const ok = k0 <= all;
    push(0, [`Chuỗi vui thứ ${num(k0)}, dài ${num(n)}`, `Happy string number ${numE(k0)}, length ${numE(n)}`], ["Chuỗi vui chỉ gồm a, b, c và <b>không có hai chữ giống nhau đứng cạnh</b>. Xếp mọi chuỗi vui theo thứ tự từ điển, chuỗi <b>thứ k</b> là gì?", "A happy string uses a, b, c with <b>no two equal letters side by side</b>. List them all in dictionary order: which is <b>number k</b>?"], { k: 0 });
    push(0, ok ? [`Là "${answer}"`, `It is "${answer}"`] : ["Không có: chuỗi rỗng", "None: the empty string"], [`Có tất cả 3 × 2<sup>${n - 1}</sup> = ${num(all)} chuỗi vui dài ${num(n)}.`, `There are 3 × 2<sup>${n - 1}</sup> = ${numE(all)} happy strings of length ${numE(n)}.`], { k: T.length });
    push(1, ["Sinh lần lượt rồi đếm?", "Generate them and count?"], ["Vẫn đúng, nhưng phải đi qua mọi chuỗi đứng trước. Số chuỗi <b>gấp đôi</b> mỗi khi n tăng 1.", "Correct, but it walks through every string before the answer. Their number <b>doubles</b> whenever n grows by 1."], { k: 0 });
    push(2, ["Chia thành các khối bằng nhau", "Split into equal blocks"], ok ? [`Chữ đầu có 3 lựa chọn, mỗi chữ sau <b>luôn có đúng 2</b>. Nên mỗi chữ đầu dẫn đầu một khối ${num(2 ** (n - 1))} chuỗi.`, `The first letter has 3 choices, each later one <b>always exactly 2</b>. So every first letter leads a block of ${numE(2 ** (n - 1))}.`] : [`Chữ đầu có 3 lựa chọn, mỗi chữ sau luôn có đúng 2, tổng cộng ${num(all)} chuỗi. ${num(k0)} > ${num(all)} nên <b>không có</b>.`, `The first letter has 3 choices, each later one exactly 2, ${numE(all)} in total. ${numE(k0)} > ${numE(all)}, so <b>there is none</b>.`], { k: 0, bl: 1, lines: ok ? [0] : [0, 1] });
    if (ok && sm) T.forEach((t) => push(2, [`Chữ ${t.q + 1}: khối ${t.c}`, `Letter ${t.q + 1}: block ${t.c}`], [`${t.q ? `Không được lặp lại ${t.w[t.q - 1]}, còn ${t.op.join(" và ")}. ` : ""}Vị trí ${k0} nằm trong ${t.b === 1 ? `chỗ của ${t.c}` : `khối ${t.lo + t.p * t.b} – ${t.lo + (t.p + 1) * t.b - 1}`}. Được <b>${t.w}</b>.`, `${t.q ? `Not ${t.w[t.q - 1]} again, so ${t.op.join(" or ")}. ` : ""}Place ${k0} lies in ${t.b === 1 ? `the spot of ${t.c}` : `block ${t.lo + t.p * t.b} – ${t.lo + (t.p + 1) * t.b - 1}`}. Now <b>${t.w}</b>.`], { k: t.q + 1, now: t.q, lines: t.q ? [3, 4] : [2] })); else if (ok) push(2, ["Mỗi chữ một phép chia", "One division per letter"], ["Khối nhỏ đi một nửa sau mỗi chữ.", "The block halves after each letter."], { k: 0, lines: [2, 3, 4] });
    end([ok ? `<b>${answer}</b>` : "<b>chuỗi rỗng</b>", ok ? `<b>${answer}</b>` : "<b>the empty string</b>"], ["Mỗi chữ một phép chia: <b>O(n)</b>.", "One division per letter: <b>O(n)</b>."], ["Tìm thứ k trong danh sách có thứ tự? <b>Đếm cỡ từng khối</b> rồi nhảy thẳng vào khối cần tìm.", "Looking for the k-th in an ordered list? <b>Count block sizes</b> and jump into the right one."], { k: T.length, lines: [ok ? 5 : 1] });
    return { answer, steps, T: sm ? T : [], n, k0, sm, ok, answer };
  },

  draw(st, g, { T, n, k0, sm, ok, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const L = Math.min(W - 30, 460), xl = W / 2 - L / 2, h = 34, R = ok ? T : [{ q: 0, b: 2 ** (n - 1), op: ["a", "b", "c"], p: -1, lo: 1 }], y0 = y + 22; const show = Math.max(st.k, 1); R.forEach((t, r) => { if (r >= show) return; const w = L / t.op.length, yy = y0 + r * 64; if (r) { const pt = R[r - 1], pw = L / pt.op.length, a = xl + pt.p * pw; g.line("za" + r, a + 3, yy - 64 + h / 2 + 13, xl + 3, yy - h / 2 - 3, { c: "g1", w: 1.6, dash: true }); g.line("zb" + r, a + pw - 3, yy - 64 + h / 2 + 13, xl + L - 3, yy - h / 2 - 3, { c: "g1", w: 1.6, dash: true }); } t.op.forEach((c, i) => { const pk = r < st.k && i === t.p, s = t.lo + i * t.b, e = s + t.b - 1; g.box("b" + r + "_" + i, xl + (i + 0.5) * w, yy, w - 6, h - 4, { t: c, size: 18, bold: true, r: 7, c: pk ? "g1" : "g0", fill: "tint", on: pk && st.now === r, dim: r < st.k && !pk }); g.text("t" + r + "_" + i, xl + (i + 0.5) * w, yy + h / 2 + 7, t.b === 1 ? String(s) : s + "–" + e, { size: 12.5, bold: pk, c: pk ? "g1" : "soft" }); }); }); y = y0 + (show - 1) * 64 + h / 2 + 22; if (st.k) { const w = answer.slice(0, st.k), u = 34, xs = W / 2 - (n * u) / 2; for (let i = 0; i < n; i++) g.box("w" + i, xs + (i + 0.5) * u, y + 16, u - 5, 31, { t: w[i] || "", size: 17, bold: true, r: 7, c: w[i] ? "g2" : "line", fill: w[i] ? "tint" : "pane", dash: !w[i], on: st.now === i }); y += 38; } }
    if (st.done) ans(ok ? [answer, answer] : ["(rỗng)", "(empty)"]);
    g.text("floor", 0, y, "");
  },
};
