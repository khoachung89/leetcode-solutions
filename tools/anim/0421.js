const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 421, Maximum XOR of Two Numbers in an Array. A high bit is worth more than all lower ones together, so build the answer from the top and claim a 1 whenever two prefixes allow it. Finding the partner of a prefix is one look-up, as in Two Sum. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven numbers below 32.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 12, 20, 6, 17]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 10, 5, 25, 2, 8]] },
    ex1: { name: ["Ba số giống nhau", "Three equal numbers"], input: [[7, 7, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(0, 31))];
  },
  code: [
    ["đáp án = 0", "best = 0"],
    ["với mỗi bit từ CAO xuống thấp:", "for each bit from HIGH to low:"],
    ["    đầu = phần từ bit này trở lên của mỗi số", "    heads = the part of each number from this bit up"],
    ["    muốn = đáp án, thêm bit này bằng 1", "    want = best with this bit set to 1"],
    ["    có đầu p mà (p XOR muốn) cũng là một đầu:     đáp án = muốn", "    some head p where (p XOR want) is a head too:     best = want"],
    ["trả về đáp án", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A), B = Math.max(1, mx.toString(2).length), S = [], sm = n <= 8 && B <= 7, bn = (v, w) => v.toString(2).padStart(w, "0"); let best = 0, looks = 0; for (let b = B - 1; b >= 0; b--) { const pre = A.map((x) => Math.floor(x / 2 ** b)), want = best * 2 + 1, at = new Map(); let pr = null; for (let i = 0; i < n && !pr; i++) { const q = (pre[i] ^ want) >>> 0; if (at.has(q)) pr = [at.get(q), i]; if (!at.has(pre[i])) at.set(pre[i], i); } if (pr) best = want; else best *= 2; if (sm) S.push({ b, pr, want: bn(want, B - b), best, w: B - b, hp: pr ? pr.map((i) => bn(pre[i], B - b)) : null }); } const answer = best; let p1 = null; { const at = new Map(); for (let i = 0; i < n && !p1; i++) { if (answer === 0) { p1 = [i, i]; break; } const q = (A[i] ^ answer) >>> 0; if (at.has(q)) p1 = [at.get(q), i]; at.set(A[i], i); } } if (!p1) throw new Error("no pair"); const mn = Math.min(...A), nv = (mx ^ mn) >>> 0, pa = A[p1[0]], pb = A[p1[1]];
    push(0, ["Hai số nào XOR lớn nhất?", "Which two numbers have the largest XOR?"], ["XOR so từng cột nhị phân: <b>khác nhau thì được 1</b>, giống nhau thì 0. Chọn hai số trong mảng cho kết quả lớn nhất.", "XOR compares binary columns: <b>different gives 1</b>, equal gives 0. Pick two numbers from the array with the largest result."], { k: -1 });
    push(0, [`${num(pa)} XOR ${num(pb)} = ${num(answer)}`, `${numE(pa)} XOR ${numE(pb)} = ${numE(answer)}`], [sm ? `${bn(pa, B)} và ${bn(pb, B)} cho ${bn(answer, B)}.` : "Không cặp nào hơn.", sm ? `${bn(pa, B)} and ${bn(pb, B)} give ${bn(answer, B)}.` : "No pair does better."], { k: B, pr: p1, fi: 1 });
    push(1, ["Lấy số lớn nhất với số nhỏ nhất?", "Take the largest with the smallest?"], nv < answer ? [`${num(mx)} XOR ${num(mn)} = <b>${num(nv)}</b>, chưa phải ${num(answer)}. Còn thử mọi cặp thì với 200.000 số là 20 tỉ cặp.`, `${numE(mx)} XOR ${numE(mn)} = <b>${numE(nv)}</b>, not ${numE(answer)}. And trying all pairs of 200,000 numbers means 20 billion.`] : ["Ở đây đúng, nhưng không phải lúc nào cũng vậy: XOR nhìn <b>cột nào khác nhau</b>, không nhìn hiệu. Còn thử mọi cặp thì quá nhiều.", "It works here, but not always: XOR looks at <b>which columns differ</b>, not at the distance. And trying all pairs is too many."], { k: -1, pr: nv < answer ? [A.indexOf(mx), A.indexOf(mn)] : null, bad: 1 });
    push(2, ["Quyết định từng bit, từ cao xuống", "Decide bit by bit, from the top"], ["Một bit cao <b>đáng giá hơn mọi bit thấp cộng lại</b> (16 > 8 + 4 + 2 + 1). Nên hễ đặt được 1 ở bit cao thì cứ đặt.", "One high bit is <b>worth more than all lower ones together</b> (16 > 8 + 4 + 2 + 1). So whenever a 1 is possible up there, take it."], { k: -1, lines: [0, 1] });
    if (sm) S.forEach((t, k) => push(2, t.pr ? [`Bit ${t.b}: đặt được 1`, `Bit ${t.b}: a 1 is possible`] : [`Bit ${t.b}: đành để 0`, `Bit ${t.b}: it must stay 0`], t.pr ? [`Muốn phần đầu là <b>${t.want}</b>: có ${t.hp[0]} XOR ${t.hp[1]}.`, `We want the head <b>${t.want}</b>: there is ${t.hp[0]} XOR ${t.hp[1]}.`] : [`Không có hai phần đầu nào XOR ra <b>${t.want}</b>.`, `No two heads have the XOR <b>${t.want}</b>.`], { k, pr: t.pr, lines: [2, 3, 4] })); else push(2, [`Làm ${num(B)} bit`, `Go through ${numE(B)} bit${es(B)}`], ["Mỗi bit một lượt qua mảng.", "One pass over the array per bit."], { k: -1, lines: [2, 3, 4] });
    push(2, ["Tìm bạn của p chỉ cần một lần tra", "Finding the partner of p is one look-up"], ["Vì p XOR q = muốn nên <b>q = p XOR muốn</b>. Để mọi phần đầu vào bảng băm rồi tra, giống bài <b>Two Sum</b>.", "Since p XOR q = want, <b>q = p XOR want</b>. Put all heads into a hash set and look it up, just like <b>Two Sum</b>."], { k: B, pr: p1, fi: 1, lines: [4, 5] });
    end([`Lớn nhất: <b>${num(answer)}</b>.`, `The largest: <b>${numE(answer)}</b>.`], ["Mỗi bit một lượt: <b>O(31 · n)</b>.", "One pass per bit: <b>O(31 · n)</b>."], ["Tìm số lớn nhất theo nhị phân: <b>tham lam từ bit cao</b>, mỗi bit hỏi “đặt 1 được không?”.", "For the largest binary value: <b>be greedy from the top bit</b>, asking “can this one be 1?”."], { k: B, pr: p1, fi: 1 });
    return { answer, steps, A: sm ? A : [], B, S, sm, R: sm ? bn(answer, B) : "", as: num(answer), answer };
  },

  draw(st, g, { A, B, S, sm, R, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const cw = Math.min(42, (W - 70) / B), rh = 32, x0 = (W + 44 - B * cw) / 2, X = (j) => x0 + (j + 0.5) * cw, k = st.k, seen = st.fi ? B : k + 1; for (let j = 0; j < B; j++) g.text("h" + j, X(j), y + 8, String(2 ** (B - 1 - j)), { size: 12, c: st.k === j && !st.fi ? "g1" : "soft", bold: st.k === j && !st.fi }); y += 18; A.forEach((v, i) => { const yy = y + 16 + i * rh, on = st.pr && st.pr.includes(i), s = v.toString(2).padStart(B, "0"), c = on ? (st.bad ? "red" : "g2") : "g0"; g.text("n" + i, x0 - 12, yy, String(v), { size: 15, bold: true, a: "end", c: on ? c : "ink" }); [...s].forEach((b, j) => { const vis = st.bad || k < 0 || j < seen; g.box("c" + i + "_" + j, X(j), yy, cw - 4, rh - 5, { t: b, size: 15, bold: b === "1", r: 4, c: vis ? c : "line", fill: !vis ? "none" : b === "1" && (on || k >= 0) ? "solid" : "tint" }); }); }); y += A.length * rh + 6; g.line("sep", x0 - 40, y, x0 + B * cw, y, { c: "ink", w: 1.6 }); y += 20; g.text("rl", x0 - 12, y, "XOR", { size: 13, bold: true, a: "end", c: "soft" }); for (let j = 0; j < B; j++) { const kn = j < seen, b = R[j]; g.box("r" + j, X(j), y, cw - 4, 28, { t: kn ? b : "?", size: 16, bold: true, r: 4, c: !kn ? "line" : b === "1" ? "g2" : "soft", fill: kn ? (b === "1" ? "tint" : "pane") : "none", on: kn && j === k && !st.fi }); } y += 24; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
