const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 763, Partition Labels. A part that holds a letter must reach that letter's last place. Walk along, push the end out whenever a letter asks for it, and cut when you arrive at the end. Viewers play, pause, step or scrub, switch language, change speed and try random strings of up to 16 letters in which equal letters stand close together.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcadceef"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ababcbacadefegdehijhklij"] },
    ex1: { name: ["Một chữ giữ cả chuỗi", "One letter holds it all"], input: ["abca"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 16); return [arr(n, () => 0).map((_, i) => "abcdefghijkl"[Math.min(11, Math.max(0, Math.floor(i / 2) + r(-1, 1)))]).join("")];
  },
  code: [
    ["cuối[c] = vị trí cuối cùng của chữ c", "last[c] = last index of letter c"],
    ["đầu = 0,     tới = 0", "start = 0,     end = 0"],
    ["với mỗi vị trí i:", "for each index i:"],
    ["    tới = max(tới, cuối[s[i]])", "    end = max(end, last[s[i]])"],
    ["    i = tới:     cắt sau i,     ghi độ dài,     đầu = i + 1", "    i = end:     cut after i,     note the length,     start = i + 1"],
    ["trả về các độ dài", "return the lengths"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, F = {}, L = {}; [...s].forEach((c, i) => { if (F[c] == null) F[c] = i; L[c] = i; }); const answer = [], ev = [], cut = []; let a = 0, e = 0; [...s].forEach((c, i) => { const ex = L[c] > e || i === a; e = Math.max(e, L[c]); const o = { i, c, a, e, ex, cut: i === e }; if (i === e) { answer.push(i - a + 1); cut.push(i); a = i + 1; } if (o.ex || o.cut) ev.push({ ...o, cs: [...cut] }); }); const sm = n <= 26, rows = [], iv = Object.keys(F).sort((x, y) => F[x] - F[y]).map((c) => { let k = rows.findIndex((v) => v < F[c]); if (k < 0) { k = rows.length; rows.push(0); } rows[k] = L[c]; return [F[c], L[c], k, c]; }), t0 = L[s[0]], cr = Object.keys(F).find((c) => F[c] <= t0 && L[c] > t0), k = answer.length;
    push(0, ["Mỗi chữ chỉ nằm trong một khúc", "Each letter in one part only"], ["Cắt chuỗi thành <b>nhiều khúc nhất</b> sao cho không chữ nào xuất hiện ở hai khúc khác nhau. Trả về độ dài các khúc.", "Cut the string into <b>as many parts as possible</b> so that no letter occurs in two different parts. Return their lengths."], { i: -1, cs: [] });
    push(0, [`Được ${k} khúc`, `${k} part${es(k)}`], [`Độ dài: ${answer.slice(0, 12).join(", ")}.`, `Lengths: ${answer.slice(0, 12).join(", ")}.`], { i: -1, cs: cut });
    push(1, ["Cắt ngay sau chữ cuối giống chữ đầu?", "Cut right after the last copy of the first letter?"], cr ? [`Chữ ${s[0]} hết ở vị trí ${t0}, nhưng giữa đường có chữ <b>${cr}</b> còn nằm ở vị trí <b>${L[cr]}</b> phía sau. Cắt vậy là chữ ${cr} bị chia đôi.`, `Letter ${s[0]} ends at index ${t0}, but on the way there is <b>${cr}</b>, which comes again at <b>${L[cr]}</b>. That cut splits ${cr}.`] : [`Ở đây thì được. Nhưng các chữ gặp <b>giữa đường</b> cũng có thể còn nằm phía sau, và chúng cũng không được bị chia đôi.`, `It works here. But letters met <b>on the way</b> may come again later, and they must not be split either.`], { i: -1, cs: cr ? [t0] : [], bad: cr ? 1 : 0, hc: cr || null });
    push(2, ["Mỗi chữ là một thanh từ đầu tới cuối", "Each letter is a bar from first to last"], ["Không được cắt ngang thanh nào. Đi từ trái sang, chữ nào cũng có thể <b>đẩy điểm cuối ra xa hơn</b>. Khi đi tới đúng điểm cuối thì <b>cắt</b>.", "No bar may be cut through. Going from the left, any letter may <b>push the end further out</b>. On arriving exactly at the end, <b>cut</b>."], { i: -1, cs: [], lines: [0, 1] });
    (sm && ev.length <= 26 ? ev : []).forEach((t) => push(2, t.cut ? [`Tới vị trí ${t.i}: cắt, khúc dài ${t.i - t.a + 1}`, `At index ${t.i}: cut, length ${t.i - t.a + 1}`] : [`Chữ ${t.c}: phải tới ${t.e}`, `Letter ${t.c}: must reach ${t.e}`], t.cut ? [`${t.ex ? `Chữ ${t.c} không còn ở phía sau. ` : ""}Mọi chữ trong khúc này đã hết.`, `${t.ex ? `Letter ${t.c} does not come again. ` : ""}Every letter of this part is finished.`] : [t.i === t.a ? "Bắt đầu khúc mới." : "Đẩy điểm cuối ra xa hơn.", t.i === t.a ? "A new part begins." : "This pushes the end further out."], { i: t.i, a: t.a, e: t.e, cs: t.cs, hc: t.c, lines: t.cut ? [2, 3, 4] : [2, 3] }));
    if (!sm) push(2, ["Đi một lượt", "One pass"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { i: -1, cs: [], lines: [2, 3, 4] });
    end([`Độ dài các khúc: <b>[${answer.slice(0, 12).join(", ")}${k > 12 ? ", …" : ""}]</b>.`, `The lengths: <b>[${answer.slice(0, 12).join(", ")}${k > 12 ? ", …" : ""}]</b>.`], ["Hai lượt qua chuỗi: <b>O(n)</b>.", "Two passes over the string: <b>O(n)</b>."], ["Biết trước <b>vị trí cuối</b> của mỗi thứ thì biết ngay khúc hiện tại buộc phải kéo dài tới đâu.", "Knowing the <b>last place</b> of everything tells at once how far the current part must stretch."], { i: n, cs: cut });
    return { answer, steps, s: sm ? s : "", iv: sm ? iv : [], nr: rows.length, sm, k, answer };
  },

  draw(st, g, { s, iv, nr, sm, k, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá dài để vẽ)", "(too long to draw)"]); else { const n = s.length, u = Math.min(40, (W - 12) / n), x0 = (W - n * u) / 2, X = (i) => x0 + (i + 0.5) * u, G = ["g0", "g1", "g2", "g3", "g4"], cy = y + 38, ge = Math.min(4, u * 0.14), pc = (i) => (st.bad ? -1 : st.cs.findIndex((c) => c >= i)); if (st.e != null && !st.done) { g.box("rg", (X(st.a) + X(st.e)) / 2, cy, (st.e - st.a + 1) * u + 2, 42, { r: 8, c: "g1", fill: "none", dash: true, layer: 0 }); } [...s].forEach((c, i) => { const q = pc(i); g.box("c" + i, X(i), cy, u - ge, 32, { t: c, size: Math.min(18, Math.max(12, u * 0.6)), bold: true, r: Math.min(7, u * 0.25), c: q >= 0 ? G[q % 5] : "line", fill: q >= 0 ? "tint" : "pane", on: st.i === i, layer: 1 }); if (u > 19 || i % 5 === 0) g.text("i" + i, X(i), cy - 28, String(i), { size: 11.5, c: "soft" }); }); st.cs.forEach((c) => { if (c < n - 1) g.line("k" + c, x0 + (c + 1) * u, cy - 20, x0 + (c + 1) * u, cy + 34 + nr * 22, { c: st.bad ? "red" : "g2", w: 3, layer: 2 }); }); iv.forEach(([a, b, r, c]) => { const yy = cy + 38 + r * 22, h = st.hc === c, col = h ? (st.bad ? "red" : "g1") : "soft"; g.box("b" + c, (X(a) + X(b)) / 2, yy, (b - a) * u + u - ge, 18, { t: c, size: 12.5, bold: true, r: Math.min(8, u * 0.3), c: col, fill: "tint", on: h, layer: 1 }); }); y = cy + 38 + nr * 22 - 4; note("lg", ["mỗi thanh: từ lần đầu tới lần cuối của một chữ", "each bar: a letter from first to last"], { size: 12, c: "soft" }); }
    if (st.done) ans(answer.length > 9 ? [`${k} khúc`, `${k} parts`] : "[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
