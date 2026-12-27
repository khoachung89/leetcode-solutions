const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2864, Maximum Odd Binary Number. An odd binary number ends in 1, so keep a single 1 for the last place and push every other 1 to the front. Viewers play, pause, step or scrub, switch language, change speed and try random binary strings of 4 to 8 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0011010"] },
    ex1: { name: ["Chỉ có một số 1", "A single 1"], input: ["1000"] },
    ex2: { name: ["Toàn số 1", "All ones"], input: ["111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(4, 8), () => r(0, 1)); A[r(0, A.length - 1)] = 1; return [A.join("")];
  },
  code: [
    "ones = s.count(\"1\")",
    "zeros = len(s) - ones",
    "return \"1\" * (ones - 1) + \"0\" * zeros + \"1\"",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, I = [...s].map((c, i) => i), one = I.filter((i) => s[i] === "1"), zer = I.filter((i) => s[i] === "0"), k = one.length, z = zer.length, val = (t) => parseInt(t, 2);
    const answer = "1".repeat(k - 1) + "0".repeat(z) + "1", sorted = "1".repeat(k) + "0".repeat(z);
    if (n <= 12) { let b = -1; for (let v = 1; v < 1 << n; v += 2) if (v.toString(2).split("1").length - 1 === k) b = v; if (b !== val(answer)) throw new Error("recorded answer differs from trying every number"); }
    const place = (L, u = n) => { const p = Array(n).fill(-1); L.forEach(([i, q]) => (p[i] = q)); return p; }, last = one[k - 1], rest = one.slice(0, -1), full = place([...rest.map((i, q) => [i, q]), ...zer.map((i, q) => [i, k - 1 + q]), [last, n - 1]]), none = place([]);
    push(0, ["Xếp lại các chữ số thành số lẻ lớn nhất", "Rearrange the digits into the largest odd number"], [`Chuỗi nhị phân <b>${s}</b>. Phải dùng hết các chữ số, và được phép có số 0 đứng đầu.`, `The binary string is <b>${s}</b>. Every digit must be used, and leading zeros are allowed.`], { p: none });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Đổi ra hệ mười là <b>${num(val(answer))}</b>. Không cách xếp nào khác vừa lẻ vừa lớn hơn.`, `In decimal that is <b>${numE(val(answer))}</b>. No other arrangement is both odd and larger.`], { p: full, v: answer, ok: 1 });
    push(1, ["Dồn hết số 1 lên đầu?", "Push every 1 to the front?"], z ? [`Được ${sorted} = ${num(val(sorted))}, lớn nhất thật, nhưng chữ số cuối là 0 nên là <b>số chẵn</b>.`, `That gives ${sorted} = ${numE(val(sorted))}, the largest indeed, but it ends in 0, so it is <b>even</b>.`] : ["Ở đây không có số 0 nên chuỗi giữ nguyên và vẫn lẻ. Có số 0 thì chữ số cuối sẽ là 0, thành <b>số chẵn</b>.", "With no zeros here, nothing changes and the number stays odd. With any zero, the last digit would be 0, which is <b>even</b>."], { p: place([...one.map((i, q) => [i, q]), ...zer.map((i, q) => [i, k + q])]), v: sorted, bad: z > 0 });
    push(1, ["Giữ lại một số 1 cho hàng cuối", "Save one 1 for the last place"], ["Lẻ hay chẵn chỉ do <b>hàng cuối</b> quyết định. Còn lại, một số 1 ở hàng cao đáng giá hơn <b>mọi hàng thấp hơn cộng lại</b>.", "Only the <b>last place</b> decides odd or even. For the rest, a 1 in a high place is worth more than <b>all the lower places together</b>."], { p: none });
    push(2, [`Đếm: ${k} số 1 và ${z} số 0`, `Count: ${k} one${es(k)} and ${z} zero${es(z)}`], ["Thứ tự ban đầu không quan trọng, chỉ cần <b>số lượng</b>.", "The original order does not matter, only the <b>counts</b>."], { p: none, cnt: 1, lines: [0, 1] });
    push(2, ["Một số 1 vào hàng cuối", "One 1 goes to the last place"], ["Từ giờ số chắc chắn <b>lẻ</b>.", "From now on the number is surely <b>odd</b>."], { p: place([[last, n - 1]]), hot: [last], lines: [2] });
    rest.forEach((i, q) => push(2, [`Số 1 tiếp theo vào hàng ${num(2 ** (n - 1 - q))}`, `The next 1 goes to the ${numE(2 ** (n - 1 - q))} place`], ["Hàng trống <b>cao nhất</b> còn lại.", "The <b>highest</b> empty place left."], { p: place([[last, n - 1], ...rest.slice(0, q + 1).map((a, b) => [a, b])]), hot: [i], lines: [2] }));
    if (!rest.length) push(2, ["Không còn số 1 nào khác", "There is no other 1"], ["Số 1 duy nhất đã phải đứng cuối.", "The only 1 already had to go last."], { p: place([[last, n - 1]]), lines: [2] });
    push(2, z ? [`${z} số 0 lấp các hàng còn trống`, `${z === 1 ? "The zero fills" : "The " + z + " zeros fill"} the gap`] : ["Không có số 0 nào để lấp", "No zeros to fill in"], [`Xong: ${answer}.`, `Done: ${answer}.`], { p: full, hot: zer, v: answer, lines: [2] });
    end([`<b>${answer}</b>, tức ${num(val(answer))}.`, `<b>${answer}</b>, which is ${numE(val(answer))}.`], ["Đếm một lượt rồi viết ra: <b>O(n)</b>. Không cần sắp xếp hay thử hoán vị.", "Count once, then write it out: <b>O(n)</b>. No sorting and no permutations."], ["Xếp số cho lớn nhất kèm một điều kiện? <b>Đáp ứng điều kiện trước</b> với cái giá nhỏ nhất, phần còn lại tham lam từ hàng cao.", "Building the largest number under a condition? <b>Meet the condition first</b> at the lowest cost, then be greedy from the highest place."], { p: full, v: answer, ok: 1, lines: [2] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, b = c - 5, size = Math.min(18, b * .55);
    note("la", ["chuỗi đã cho", "given string"], { size: 13 }); const y1 = y + b / 2 + 2; y += b + 16; note("lb", ["xếp lại (giá trị mỗi hàng)", "rearranged (value of each place)"], { size: 13 });
    const yw = y + 8, y2 = y + 20 + b / 2; y += 26 + b;
    for (let i = 0; i < n; i++) { g.box("t" + i, X(i), y1, b, b, { t: st.p[i] < 0 ? "" : s[i], size, ink: "soft", c: "line", dash: true, fill: "none", r: 7, layer: 0 }); g.box("u" + i, X(i), y2, b, b, { t: "", c: "line", dash: true, fill: "none", r: 7, layer: 0 }); g.text("w" + i, X(i), yw, String(2 ** (n - 1 - i)), { size: 12.5, bold: true, c: i === n - 1 ? "g1" : "soft" }); }
    [...s].forEach((d, i) => { const p = st.p[i], end = p === n - 1, hot = (st.hot || []).includes(i); g.box("d" + i, X(p < 0 ? i : p), p < 0 ? y1 : y2, b, b, { t: d, size, bold: true, r: 7, c: st.bad && end ? "red" : st.ok ? "g2" : hot ? "g1" : d === "1" ? "g0" : "line", fill: (st.bad && end) || hot || (st.ok && d === "1") ? "solid" : d === "1" || st.ok ? "tint" : "pane", ink: (st.bad && end) || hot || (st.ok && d === "1") ? undefined : "ink" }); });
    const v = st.v && parseInt(st.v, 2); note("v", v ? [`= ${v}, ${v % 2 ? "lẻ" : "chẵn"}`, `= ${v}, ${v % 2 ? "odd" : "even"}`] : [" ", " "], { size: 16, bold: true, c: st.bad ? "red" : "g2" });
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
