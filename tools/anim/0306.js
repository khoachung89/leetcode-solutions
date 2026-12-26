const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 306, Additive Number. The first two numbers decide everything after them, because each later one is forced. So only two lengths have to be guessed, and the rest of the string is simply checked. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings of 3 to 9 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1231518"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["199100199"] },
    ex1: { name: ["Không cắt được", "No way to cut"], input: ["1023"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    if (r(0, 1)) { let a = r(0, 30), b = r(0, 30), s = "" + a + b, k = 0; while (!k || s.length < 7) { const c = a + b; s += c; a = b; b = c; k++; } if (s.length <= 10) return [s]; } return [arr(r(3, 8), () => r(0, 5)).join("")];
  },
  code: [
    ["với mỗi độ dài i của số thứ nhất:", "for each length i of the first number:"],
    ["    với mỗi độ dài j của số thứ hai:          (bắt đầu bằng 0 thì chỉ dài 1)", "    for each length j of the second:          (starting with 0 means length 1)"],
    ["        lặp:     tổng = a + b", "        repeat:     sum = a + b"],
    ["            phần tiếp theo của chuỗi không phải tổng này:     thử cặp khác", "            the string does not go on with this sum:     try another pair"],
    ["            a = b,     b = tổng", "            a = b,     b = sum"],
    ["        đi hết chuỗi:     trả về true", "        reached the end:     return true"],
    ["trả về false", "return false"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, TR = []; let answer = false, W1 = null; for (let i = 1; i < n && !answer; i++) { if (i > 1 && s[0] === "0") break; for (let j = 1; j < n - i; j++) { if (j > 1 && s[i] === "0") break; let a = s.slice(0, i), b = s.slice(i, i + j), p = i + j, ok = true; const L = [], G = [[0, i], [i, p]]; while (p < n) { const c = String(BigInt(a) + BigInt(b)), good = s.startsWith(c, p); L.push([a, b, c, good, s.slice(p, p + c.length)]); G.push([p, Math.min(n, p + c.length), good]); if (!good) { ok = false; break; } p += c.length; a = b; b = c; } TR.push({ i, j, ok, L, G }); if (ok) { answer = true; W1 = TR.at(-1); break; } } } const nT = TR.length, ns = W1 ? W1.G.map(([a, b]) => s.slice(a, b)) : [], sh = (x) => (x.length > 12 ? x.slice(0, 9) + "…" : x), mxL = Math.max(1, ...TR.map((t) => t.L.length)), all = 2 ** Math.min(n - 1, 40);
    push(0, ["Cắt thành dãy mà số sau bằng tổng hai số trước?", "Cut into a row where each is the sum of the two before?"], ["Cần <b>ít nhất ba số</b>, và không số nào bắt đầu bằng 0 (trừ chính số 0).", "It needs <b>at least three numbers</b>, and none may start with 0 (except 0 itself)."], { G: [] });
    push(0, answer ? ["Cắt được", "It can be cut"] : ["Không cắt được", "It cannot be cut"], answer ? [`${ns.slice(0, 8).map(sh).join(", ")}${ns.length > 8 ? "…" : ""}.`, `${ns.slice(0, 8).map(sh).join(", ")}${ns.length > 8 ? "…" : ""}.`] : [n < 3 ? "Chưa đủ ba chữ số." : "Cặp số đầu nào cũng dẫn tới một chỗ sai.", n < 3 ? "There are fewer than three digits." : "Every choice of the first two leads to a mismatch."], { G: W1 ? W1.G : [], ok: 1 });
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], [`Chuỗi ${num(n)} chữ số có <b>${num(all)}</b> cách cắt, thêm một chữ số là gấp đôi. Chuỗi dài 35 thì hơn 17 tỉ.`, `${numE(n)} digit${es(n)} can be cut in <b>${numE(all)}</b> way${es(all)}, doubling with every digit. At 35 digits that is over 17 billion.`], { G: [], cu: 1 });
    push(2, ["Hai số đầu quyết định tất cả", "The first two numbers decide everything"], ["Đã có hai số đầu thì số thứ ba <b>bắt buộc</b> là tổng của chúng, rồi số thứ tư, thứ năm… Chỉ phải đoán <b>hai độ dài</b>, phần còn lại là kiểm tra.", "Given the first two, the third <b>must</b> be their sum, then the fourth, the fifth… Only <b>two lengths</b> are guessed; the rest is checking."], { G: [], lines: [0, 1] });
    if (sm) { const F = TR.filter((t) => !t.ok), cap = 9, show = F.length > cap ? F.slice(0, cap - 1) : F; show.forEach((t) => { const l = t.L.at(-1); push(2, [`Thử ${s.slice(0, t.i)} và ${s.slice(t.i, t.i + t.j)}: sai`, `Try ${s.slice(0, t.i)} and ${s.slice(t.i, t.i + t.j)}: no`], [`${l[0]} + ${l[1]} = <b>${l[2]}</b>, nhưng chuỗi ghi tiếp <b>${l[4]}</b>.`, `${l[0]} + ${l[1]} = <b>${l[2]}</b>, but the string goes on with <b>${l[4]}</b>.`], { G: t.G, L: t.L, lines: [2, 3] }); }); if (F.length > cap) push(2, [`${F.length - show.length} cặp nữa cũng sai`, `${F.length - show.length} more pairs fail`], ["Cặp nào cũng gặp một chỗ mà tổng không khớp với chuỗi.", "Each meets a place where the sum does not match the string."], { G: [], lines: [0, 1, 2, 3] }); if (W1) { W1.L.forEach((l, q) => push(2, [`${l[0]} + ${l[1]} = ${l[2]}: khớp`, `${l[0]} + ${l[1]} = ${l[2]}: a match`], q === W1.L.length - 1 ? ["Vừa hết chuỗi: <b>được rồi</b>.", "That is the end of the string: <b>done</b>."] : q ? ["Số kế tiếp là tổng của hai số vừa rồi.", "The next one is the sum of these last two."] : [`Hai số đầu là <b>${l[0]}</b> và <b>${l[1]}</b>.`, `The first two are <b>${l[0]}</b> and <b>${l[1]}</b>.`], { G: W1.G.slice(0, 3 + q), L: W1.L.slice(0, q + 1), lines: q === W1.L.length - 1 ? [2, 5] : [2, 4] })); } else push(2, ["Hết mọi cặp", "No pairs left"], [`Đã thử ${nT} cặp, không cặp nào đi hết chuỗi.`, `${nT} pair${es(nT)} tried, none reached the end.`], { G: [], lines: [6] }); } else push(2, ["Thử từng cặp độ dài", "Try each pair of lengths"], [`${num(nT)} cặp đã thử.`, `${numE(nT)} pair${es(nT)} tried.`], { G: [], lines: [0, 1, 2, 3, 4, 5] });
    end(answer ? ["<b>Có</b>, cắt được.", "<b>Yes</b>, it can be cut."] : ["<b>Không</b> cắt được.", "<b>No</b>, it cannot."], ["Khoảng n² cặp, mỗi cặp kiểm tra n chữ số: <b>O(n³)</b>.", "About n² pairs, each checked over n digits: <b>O(n³)</b>."], ["Trước khi thử mọi thứ, hỏi: <b>chọn xong mấy thứ thì phần còn lại đã định</b>?", "Before trying everything, ask <b>how few choices fix all the rest</b>."], { G: W1 ? W1.G : [], ok: 1 });
    return { answer, steps, ch: [...s].slice(0, 12), n, sm, mxL, answer };
  },

  draw(st, g, { ch, n, sm, mxL, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const cw = Math.min(48, (W - 10) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, y1 = y + 30, col = (q, ok) => (ok === false ? "red" : ["g0", "g1", "g2", "g3", "g4"][q % 5]), of = Array(n).fill(null); st.G.forEach(([a, b, ok], q) => { for (let i = a; i < b; i++) of[i] = col(q, ok); }); ch.forEach((c, i) => { g.box("c" + i, X(i), y1, cw - 6, 38, { t: c, size: Math.min(20, cw * 0.5), bold: true, r: 6, c: of[i] || "soft", fill: "tint" }); if (st.cu && i) g.line("u" + i, X(i) - cw / 2, y1 - 27, X(i) - cw / 2, y1 + 27, { c: "red", w: 1.8, dash: true, layer: 2 }); }); st.G.forEach(([a, b, ok], q) => g.line("b" + q, X(a) - cw / 2 + 4, y1 + 27, X(b - 1) + cw / 2 - 4, y1 + 27, { c: col(q, ok), w: 4 })); y = y1 + 44; const L = st.L || []; for (let q = 0; q < mxL; q++) { const l = L[q]; if (!l) continue; const t = `${l[0]} + ${l[1]} = ${l[2]}   ${l[3] ? "✓" : "✗"}`; g.text("l" + q, W / 2, y + 12 + q * 26, t, { size: 16, bold: q === L.length - 1, c: l[3] ? "g2" : "red" }); } y += mxL * 26 + 4; }
    if (st.done) ans(answer ? ["Có", "Yes"] : ["Không", "No"]);
    g.text("floor", 0, y, "");
  },
};
