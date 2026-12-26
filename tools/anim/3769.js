const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3769, Sort Integers by Binary Reflection. Compute a key for every number by reading its bits backwards, then sort by the pair (key, number) so ties go to the smaller number. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 5 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 5, 6, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 5, 4]] },
    ex1: { name: ["Lũy thừa của 2 đều ra 1", "Powers of 2 all give 1"], input: [[8, 2, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 15))];
  },
  code: [
    "def reflect(x):",
    "    r = 0",
    "    while x:",
    "        r = r * 2 + x % 2",
    "        x //= 2",
    "    return r",
    "return sorted(nums, key=lambda x: (reflect(x), x))",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rf = (x) => parseInt([...x.toString(2)].reverse().join(""), 2), id = A.map((_, i) => i), K = A.map(rf);
    const left = [...A], answer = []; while (left.length) { let b = 0; left.forEach((v, i) => { const d = rf(v) - rf(left[b]); if (d < 0 || (d === 0 && v < left[b])) b = i; }); answer.push(left.splice(b, 1)[0]); }
    const refl = (x) => { let r = 0; while (x) { r = r * 2 + (x % 2); x = Math.floor(x / 2); } return r; }, P = [...id].sort((a, b) => refl(A[a]) - refl(A[b]) || A[a] - A[b] || a - b), pv = [...id].sort((a, b) => A[a] - A[b] || a - b), plain = pv.map((i) => A[i]);
    if (String(P.map((i) => A[i])) !== String(answer)) throw new Error("sort differs from selection");
    const ls = (l, f) => l.slice(0, 8).map(f).join(", ") + (l.length > 8 ? ", …" : ""), same = String(plain) === String(answer), none = [], all = id;
    push(0, ["Sắp xếp theo bit đọc ngược", "Sort by the bits read backwards"], ["Mỗi số có một <b>ảnh</b>: viết nhị phân, đảo các bit, đọc lại thành số. Xếp theo ảnh tăng dần, bằng nhau thì số nhỏ đứng trước.", "Each number has a <b>reflection</b>: write it in binary, reverse the bits, read it again. Sort by that; on a tie the smaller number goes first."], { P: id, know: none });
    push(0, [`Đáp án: ${ls(answer, num)}`, `Answer: ${ls(answer, numE)}`], ["Nhìn cột cuối: các ảnh tăng dần từ trên xuống.", "Look at the last column: the reflections rise from top to bottom."], { P, know: all, fin: 1 });
    push(1, same ? ["Thứ tự thường: lần này trùng", "Plain order: a match this time"] : ["Xếp theo giá trị thì sai", "Sorting by value goes wrong"], same ? [`Xếp theo giá trị cũng ra ${ls(plain, num)}, nhưng chỉ là may. Ảnh của 5 là 5, của 6 lại là <b>3</b>.`, `Sorting by value also gives ${ls(plain, numE)}, but by luck. The reflection of 5 is 5, that of 6 is only <b>3</b>.`] : [`Được ${ls(plain, num)}, mà ảnh lại là <b>${ls(pv.map((i) => K[i]), num)}</b>: không tăng dần.`, `That gives ${ls(plain, numE)}, but the reflections are <b>${ls(pv.map((i) => K[i]), numE)}</b>: not in order.`], { P: pv, know: all, bad: !same });
    push(1, ["Tính khóa trước, xếp sau", "Compute the key first, sort later"], ["Khóa là cặp <b>(ảnh, giá trị)</b>. So ảnh trước; hai ảnh bằng nhau thì so giá trị, nên trường hợp hòa tự được xử lý.", "The key is the pair <b>(reflection, value)</b>. Compare reflections first, then values, so ties sort themselves out."], { P: id, know: none });
    const b0 = A[0].toString(2);
    push(2, [`Bắt đầu với ${num(A[0])}: r = 0`, `Start with ${numE(A[0])}: r = 0`], [`${num(A[0])} viết nhị phân là <b>${b0}</b>. Bóc từng bit từ phải sang.`, `${numE(A[0])} in binary is <b>${b0}</b>. Peel bits off from the right.`], { P: id, know: [], i: 0, x: b0, r: 0, lines: [0, 1] });
    if (b0.length <= 5) { let x = A[0], r = 0; while (x) { const b = x % 2, o = r; r = r * 2 + b; x = Math.floor(x / 2); push(2, [`Lấy bit ${b}: r = ${r}`, `Take bit ${b}: r = ${r}`], [`r = ${o} × 2 + ${b} = <b>${r}</b>.${r === 0 ? " Số 0 ở cuối tự biến mất." : ""}`, `r = ${o} × 2 + ${b} = <b>${r}</b>.${r === 0 ? " A zero at the end simply vanishes." : ""}`], { P: id, know: x ? [] : [0], i: 0, x: x ? x.toString(2) : "", r, b, lines: x ? [2, 3, 4] : [2, 3, 4, 5] }); } }
    id.slice(1, 12).forEach((i) => push(2, [`Ảnh của ${num(A[i])} là ${num(K[i])}`, `The reflection of ${numE(A[i])} is ${numE(K[i])}`], [`${A[i].toString(2)} đảo thành <b>${[...A[i].toString(2)].reverse().join("")}</b>, đọc lại là ${num(K[i])}.`, `${A[i].toString(2)} reversed is <b>${[...A[i].toString(2)].reverse().join("")}</b>, which reads ${numE(K[i])}.`], { P: id, know: id.slice(0, i + 1), i, lines: [2, 3, 4, 5] }));
    const tie = P.findIndex((q, i) => i && K[q] === K[P[i - 1]] && A[q] !== A[P[i - 1]]);
    push(2, ["Xếp theo ảnh tăng dần", "Sort by rising reflection"], [`Các dòng đổi chỗ theo cột cuối: ${ls(P.map((i) => K[i]), num)}.`, `The rows move to follow the last column: ${ls(P.map((i) => K[i]), numE)}.`], { P, know: all, lines: [6] });
    if (tie > 0) push(2, [`Hòa ở ${num(K[P[tie]])}: ${num(A[P[tie - 1]])} đứng trước ${num(A[P[tie]])}`, `A tie at ${numE(K[P[tie]])}: ${numE(A[P[tie - 1]])} before ${numE(A[P[tie]])}`], ["Ảnh bằng nhau nên phần thứ hai của khóa quyết định: <b>giá trị nhỏ hơn</b> đi trước.", "The reflections are equal, so the second part of the key decides: the <b>smaller value</b> goes first."], { P, know: all, tie: [P[tie - 1], P[tie]], lines: [6] });
    end([`<b>${ls(answer, num)}</b>`, `<b>${ls(answer, numE)}</b>`], ["Tính khóa tốn O(số bit) cho mỗi số, rồi sắp xếp: <b>O(n log n)</b> phép so sánh.", "Each key costs one step per bit, then the sort makes <b>O(n log n)</b> comparisons."], ["Thứ tự lạ? <b>Tính khóa rồi sắp xếp theo khóa</b>, thêm luật hòa vào sau. Bài 1356 xếp theo số bit 1 cũng vậy.", "A strange order? <b>Compute a key and sort by it</b>, with the tie rule second. Problem 1356, sorting by the count of 1 bits, is the same."], { P, know: all, fin: 1 });
    return { answer, steps, A, K, n, an: [ls(answer, num), ls(answer, numE)] };
  },

  draw(st, g, { A, K, n, an }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = [.2, .29, .29, .22], ww = Math.min(W - 8, 460), x0 = (W - ww) / 2, X = (j) => x0 + ww * (cw.slice(0, j).reduce((a, b) => a + b, 0) + cw[j] / 2), h = 36, heads = [g.t(["số", "number"]), g.t(["nhị phân", "binary"]), g.t(["đảo bit", "reversed"]), g.t(["ảnh", "reflection"])];
    heads.forEach((t, j) => g.text("h" + j, X(j), 13, t, { size: 13 }));
    st.P.forEach((q, i) => { const yy = 40 + i * h, b = A[q].toString(2), kn = st.know.includes(q), tie = st.tie && st.tie.includes(q), at = q === st.i, t = [String(A[q]), b, kn ? [...b].reverse().join("") : "", kn ? String(K[q]) : ""]; t.forEach((v, j) => g.box("c" + q + "_" + j, X(j), yy, ww * cw[j] - 4, h - 5, { t: v, size: Math.min(17, (ww * cw[j] - 10) / Math.max(1, v.length) * 1.75), bold: true, r: 6, ink: "ink", c: tie || at ? "g1" : j === 3 && kn ? (st.bad ? "red" : "g3") : st.fin && j === 0 ? "g2" : "g0", fill: "tint", on: tie || at })); });
    y = 40 + n * h - 6;
    if (st.r !== undefined) { y += 6; note("w1", [`bit còn lại của x: ${st.x || "hết"}`, `bits left in x: ${st.x || "none"}`], { size: 15, bold: true, c: "g0" }); note("w2", `r = ${st.r}` + (st.r ? g.t([` (nhị phân ${st.r.toString(2)})`, ` (binary ${st.r.toString(2)})`]) : ""), { size: 15, bold: true, c: "g3" }); }
    if (st.done) ans(an);
    g.text("floor", 0, y, "");
  },
};
