const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2202, Maximize the Topmost Element After K Moves. The number on top at the end was either put back in the last move or uncovered by removing exactly k numbers. That leaves the first k − 1 numbers and the one at position k, never the one just before it. Viewers play, pause, step or scrub, switch language, change speed and try random small piles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 6, 2, 9, 5, 1], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 2, 4, 0, 6], 4] },
    ex1: { name: ["Chồng một số, bước lẻ", "One number, odd moves"], input: [[2], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(0, 9)), r(0, 9)];
  },
  code: [
    ["chỉ có 1 số và k lẻ:   trả về −1          (chồng rỗng)", "only 1 number and k is odd:   return −1          (the pile is empty)"],
    ["tốt = max của k − 1 số đầu          (lấy ra rồi đặt lại số lớn nhất)", "best = max of the first k − 1 numbers          (take them out, put the largest back)"],
    ["k < n:     tốt = max(tốt,   nums[k])          (lấy ra đúng k số)", "k < n:     best = max(best,   nums[k])          (take out exactly k)"],
    ["trả về tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 8 && Math.max(...A) < 10000, one = n === 1 && k % 2 === 1, c = Math.max(0, Math.min(k - 1, n)); let answer = -1, bi = null; if (!one) { for (let i = 0; i < c; i++) if (A[i] > answer) { answer = A[i]; bi = i; } if (k < n && A[k] > answer) { answer = A[k]; bi = k; } } const c1 = c ? A.slice(0, c).reduce((b, v, i, q) => (v > q[b] ? i : b), 0) : null, all = Math.max(...A.slice(0, Math.min(n, k + 1))), ai = A.indexOf(all), ca = one ? [] : [...Array(c).keys()].concat(k < n ? [k] : []), fin = one ? { m: 1 } : bi === k && k < n && !(bi < c) ? { m: k, hi: bi } : { m: c, bk: bi, hi: bi };
    push(0, [`Đúng ${num(k)} bước với chồng số`, `Exactly ${numE(k)} move${es(k)} on a pile`], ["Mỗi bước: <b>lấy ra</b> số trên cùng, hoặc <b>đặt lại</b> một số đã lấy. Cuối cùng số trên đỉnh lớn nhất là bao nhiêu?", "Each move <b>takes out</b> the top number or <b>puts back</b> one taken earlier. How large can the final top be?"], { m: 0 });
    push(0, answer < 0 ? ["Chồng rỗng: −1", "Empty pile: −1"] : [`Trên cùng là ${num(answer)}`, `The top is ${numE(answer)}`], answer < 0 ? ["Chỉ có một số, lấy ra rồi là hết.", "There is one number, and it is out."] : [`Số ở vị trí ${num(bi)}.`, `The number at position ${numE(bi)}.`], fin);
    push(1, ["Lấy số lớn nhất trong tầm với?", "Take the largest within reach?"], ai === k - 1 && all > answer ? [`Số ${num(all)} bị lấy ra ở đúng <b>bước cuối</b>, không còn bước nào để đặt lại.`, `${numE(all)} comes out in the very <b>last move</b>, leaving no move to put it back.`] : ["Số bị lấy ra ở đúng <b>bước cuối</b> thì không còn bước để đặt lại.", "A number taken out in the very <b>last move</b> cannot be put back."], { m: Math.min(k, n), hi: k >= 1 && k - 1 < n ? k - 1 : null, bad: true });
    push(2, ["Số trên đỉnh đến từ đâu?", "Where does the final top come from?"], ["Chỉ có hai khả năng: được <b>đặt lại ở bước cuối</b>, hoặc <b>lộ ra</b> vì mọi số trên nó đã bị lấy.", "Only two ways: <b>put back in the last move</b>, or <b>uncovered</b> because all above it are gone."], { m: 0, ca });
    if (one) push(2, ["Chồng chỉ có một số", "A pile of one"], ["Mỗi bước đổi qua lại giữa <b>một số</b> và <b>rỗng</b>. Bước lẻ thì rỗng.", "Moves alternate between <b>one number</b> and <b>empty</b>. An odd count ends empty."], { m: 1, lines: [0] }); else {
    push(2, ["Cách 1: chừa bước cuối để đặt lại", "Way 1: keep the last move for putting back"], c ? [`Dùng ${num(k - 1)} bước đầu, lấy ra được ${num(c)} số.`, `The first ${numE(k - 1)} move${es(k - 1)} take out ${numE(c)} number${es(c)}.`] : ["Không có bước nào để lấy ra trước đó, nên bỏ qua cách này.", "No earlier move to take anything out, so skip this way."], { m: c, lines: [1] });
    if (c) push(2, [`Đặt lại số lớn nhất: ${num(A[c1])}`, `Put the largest back: ${numE(A[c1])}`], k - 1 > c ? ["Bước thừa thì cứ lấy ra rồi đặt lại cho hết.", "Extra moves are used up by taking out and putting back."] : ["Đây là bước thứ k.", "This is move number k."], { m: c, bk: c1, hi: c1, lines: [1] });
    push(2, ["Cách 2: lấy ra đúng k số", "Way 2: take out exactly k"], k < n ? [`Số ở vị trí ${num(k)} lộ ra: <b>${num(A[k])}</b>.`, `Position ${numE(k)} is uncovered: <b>${numE(A[k])}</b>.`] : ["Chồng không đủ dài, không có số nào lộ ra.", "The pile is too short, nothing gets uncovered."], k < n ? { m: k, hi: k, lines: [2] } : { m: n, lines: [2] });
    push(2, ["Lấy cái lớn hơn", "Take the larger one"], [`${c ? num(A[c1]) : "Không có"} và ${k < n ? num(A[k]) : "không có"}: chọn <b>${num(answer)}</b>.`, `${c ? numE(A[c1]) : "None"} and ${k < n ? numE(A[k]) : "none"}: choose <b>${numE(answer)}</b>.`], { ...fin, lines: [3] }); }
    end(answer < 0 ? ["Chồng phải rỗng: <b>−1</b>.", "The pile must be empty: <b>−1</b>."] : [`Trên cùng lớn nhất là <b>${num(answer)}</b>.`, `The largest top is <b>${numE(answer)}</b>.`], ["Xem tối đa k số đầu: <b>O(min(k, n))</b>.", "Look at no more than k numbers: <b>O(min(k, n))</b>."], ["Nhiều chuỗi thao tác? Hỏi <b>trạng thái cuối đến từ đâu</b>.", "Countless move sequences? Ask <b>where the final state comes from</b>."], { ...fin, lines: [one ? 0 : 3] });
    return { answer, steps, A: sm ? A : [], n, sm, out: answer < 0 ? "−1" : num(answer), outE: answer < 0 ? "−1" : numE(answer) };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chồng quá cao để vẽ)", "(pile too tall to draw)"]); else { const h = Math.min(34, 220 / (n + 1)), x1 = W / 2 - 72, x2 = W / 2 + 72, yt = y + 16, Y = (i) => yt + 26 + (i + 0.5) * h, base = Y(n) , gone = st.m; g.text("h1", x1, yt - 4, ["chồng", "pile"], { size: 13, c: "soft" }); g.text("h2", x2, yt - 4, ["đã lấy ra", "taken out"], { size: 13, c: "soft" }); g.line("b1", x1 - 42, base + h / 2 + 1, x1 + 42, base + h / 2 + 1, { c: "soft", w: 2 }); g.line("b2", x2 - 42, base + h / 2 + 1, x2 + 42, base + h / 2 + 1, { c: "soft", w: 2 }); let q = 0; A.forEach((v, i) => { const out0 = i < gone && st.bk !== i, back = st.bk === i, X = out0 ? x2 : x1, yy = out0 ? Y(n - q++) : back ? Y(gone) : Y(i + 1), hi = st.hi === i, ca = st.ca && st.ca.includes(i); g.box("a" + i, X, yy, 76, h - 4, { t: String(v), size: Math.min(17, h * 0.55), bold: true, r: 5, c: hi ? (st.bad ? "red" : "g2") : ca ? "g3" : out0 ? "soft" : "g0", fill: hi ? "solid" : out0 ? "pane" : "tint", on: hi || ca }); g.text("i" + i, X + (out0 ? 50 : -50), yy, String(i), { size: 12, c: "soft" }); }); y = base + h / 2 + 12; if (st.ca) note("lg", ["viền tím: có thể thành đỉnh", "purple: can end up on top"], { size: 12.5, c: "g3" }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
