const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1414, Find the Minimum Number of Fibonacci Numbers Whose Sum Is K. Always take the largest Fibonacci number that still fits. This greedy choice is safe because two neighbors merge into the next one, so without the largest number the rest could never reach the total. Viewers play, pause, step or scrub, switch language, change speed and try random whole numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [50] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [7] },
    ex1: { name: ["Chính là số Fibonacci", "A Fibonacci number itself"], input: [21] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 220)];
  },
  code: [
    ["lập dãy Fibonacci 1, 1, 2, 3, 5, … tới khi vượt k", "list the Fibonacci numbers 1, 1, 2, 3, 5, … up to k"],
    ["đếm = 0,     xét từ số lớn nhất xuống", "count = 0,     go from the largest one down"],
    ["    số đó ≤ k:     k − số đó,     đếm + 1", "    it is ≤ k:     k − that number,     count + 1"],
    ["dừng khi k = 0,     trả về đếm", "stop when k = 0,     return count"],
  ],

  record([K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const F = [1, 1]; while (F[F.length - 1] + F[F.length - 2] <= K) F.push(F[F.length - 1] + F[F.length - 2]); const P = [], T = []; let k = K, i = F.length - 1; while (k > 0) { if (F[i] <= k) { k -= F[i]; P.push(F[i]); T.push({ i, f: F[i], left: k, n: P.length }); } i--; } const answer = P.length, sm = K <= 232, big = F[F.length - 1], es1 = P.map((v) => num(v)).join(" + "), eE = P.map((v) => numE(v)).join(" + ");
    push(0, [`Cộng ít số Fibonacci nhất để được ${num(K)}`, `Fewest Fibonacci numbers adding to ${numE(K)}`], ["Dãy Fibonacci: 1, 1, 2, 3, 5, 8, … mỗi số bằng tổng hai số trước. Được dùng lại một số nhiều lần. Cần <b>ít nhất mấy số</b>?", "The Fibonacci numbers are 1, 1, 2, 3, 5, 8, …, each the sum of the two before. A number may be reused. What is the <b>fewest</b> needed?"], { p: 0 });
    push(0, [`Ít nhất ${num(answer)} số`, `${numE(answer)} at least`], [`${es1} = ${num(K)}.`, `${eE} = ${numE(K)}.`], { p: answer });
    push(1, ["Lập bảng như bài đổi tiền?", "Build a table as in coin change?"], ["Với k tới <b>1 tỉ</b> thì bảng quá lớn. Mà lấy số lớn trước thì với tiền xu nói chung <b>có thể sai</b>: 6 = 3 + 3 tốt hơn 4 + 1 + 1.", "With k up to <b>1 billion</b> the table is far too big. And taking the largest first <b>can fail</b> for coins in general: 6 = 3 + 3 beats 4 + 1 + 1."], { p: 0 });
    push(2, ["Với Fibonacci thì lấy lớn trước là đúng", "With Fibonacci, largest first is right"], ["Hai số kề nhau <b>gộp được</b> thành số kế tiếp (3 + 5 = 8), hai số giống nhau cũng đổi được (5 + 5 = 8 + 2). Nên chỉ cần các số khác nhau, không kề nhau.", "Two neighbors <b>merge</b> into the next (3 + 5 = 8), and two equal ones can be swapped (5 + 5 = 8 + 2). So distinct, non-neighboring numbers are enough."], { p: 0, lines: [0, 1] });
    push(2, ["Vì vậy không thể bỏ số lớn nhất", "So the largest cannot be left out"], [`Các số khác nhau, không kề nhau mà nhỏ hơn ${num(big)} cộng hết lại vẫn <b>chưa tới ${num(big)}</b>. Vậy phải dùng ${num(big)}.`, `Distinct, non-neighboring numbers below ${numE(big)} add up to <b>less than ${numE(big)}</b> altogether. So ${numE(big)} must be used.`], { p: 0, bg: 1, lines: [1] });
    if (sm) T.forEach((t) => push(2, [`Lấy ${t.f}, còn ${t.left}`, `Take ${t.f}, ${t.left} left`], t.left ? [`${t.f} là số Fibonacci lớn nhất vừa đủ. Làm tiếp với ${t.left}.`, `${t.f} is the largest that fits. Go on with ${t.left}.`] : [`Vừa hết. Đã dùng ${t.n} số.`, `Nothing left. ${t.n} number${es(t.n)} used.`], { p: t.n, i: t.i, lines: t.left ? [1, 2] : [2, 3] })); else push(2, ["Lấy dần từ lớn xuống nhỏ", "Take from large to small"], [`${es1}.`, `${eE}.`], { p: answer, lines: [1, 2, 3] });
    end([`<b>${num(answer)}</b> số: ${es1}`, `<b>${numE(answer)}</b> number${es(answer)}: ${eE}`], ["Tới 1 tỉ chỉ có khoảng 45 số Fibonacci: <b>O(log k)</b>.", "There are only about 45 Fibonacci numbers up to 1 billion: <b>O(log k)</b>."], ["Lấy lớn trước chỉ đúng khi <b>chứng minh được</b> không thể bỏ số lớn nhất. Đừng tin mà không kiểm tra.", "Largest first is right only when you <b>can prove</b> the largest is needed. Do not just trust it."], { p: answer, lines: [3] });
    return { answer, steps, K, F: sm ? F : [], P: sm ? P : [], big, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { K, F, P, big, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(number too large to draw)"]); else { const n = F.length, u = Math.min(44, (W - 12) / n), x0 = W / 2 - (n * u) / 2, y0 = y + 22, used = new Set(P.slice(0, st.p)); F.forEach((f, i) => { const on = used.has(f) && !(f === 1 && i === 0 && n > 1), cur = st.i === i || (st.bg && f === big && i === n - 1); g.box("f" + i, x0 + (i + 0.5) * u, y0, u - 4, 32, { t: String(f), size: u < 30 ? 13 : 15.5, bold: true, r: 7, c: on ? "g2" : cur ? "g1" : "g0", fill: "tint", on: cur }); }); const L = Math.min(W - 24, 480), xl = W / 2 - L / 2, y1 = y0 + 58, CL = ["g1", "g2", "g3", "g4"]; g.box("fr", W / 2, y1, L + 4, 38, { t: "", r: 7, c: "line", fill: "pane", layer: 0 }); let s = 0; P.forEach((f, q) => { if (q >= st.p) return; const w = (f / K) * L; g.box("p" + q, xl + (s / K) * L + w / 2, y1, Math.max(w - 2, 3), 32, { t: w > 16 ? String(f) : "", size: 15, bold: true, r: 5, c: CL[q % 4], fill: "tint", on: st.i === F.lastIndexOf(f) }); s += f; }); if (s < K) { const w = ((K - s) / K) * L; if (w > 60) g.text("rm", xl + L - w / 2, y1, [`còn ${K - s}`, `${K - s} left`], { size: 14, c: "soft" }); else g.text("rm", W / 2, y1 + 33, [`còn ${K - s}`, `${K - s} left`], { size: 14, c: "soft" }); } else g.text("rm", W / 2, y1 + 33, P.join(" + ") + " = " + K, { size: 14.5, bold: true, c: "soft" }); y = y1 + 46; }
    if (st.done) ans([`${out} số`, outE]);
    g.text("floor", 0, y, "");
  },
};
