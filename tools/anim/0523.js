const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 523, Continuous Subarray Sum. Keep only the remainder of the running sum. When the same remainder comes back, everything added in between is a multiple of k, and the piece counts if it holds at least two numbers. Viewers play, pause, step or scrub, switch language, change speed and try random three to nine numbers and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 7, 3, 4, 6, 9], 7] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[23, 2, 4, 6, 7], 6] },
    ex1: { name: ["Không có đoạn nào", "No such piece"], input: [[23, 2, 6, 4, 7], 13] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(0, 12)), r(2, 13)];
  },
  code: [
    ["đầu = {0: 0};     dư = 0", "first = {0: 0};     rem = 0"],
    ["với i = 1 … n:", "for i = 1 … n:"],
    ["    dư = (dư + số thứ i) mod k", "    rem = (rem + i-th number) mod k"],
    ["    dư có trong đầu:     i − đầu[dư] ≥ 2 thì trả về có", "    rem is in first:     if i − first[rem] ≥ 2, return true"],
    ["    chưa có:     đầu[dư] = i", "    not there:     first[rem] = i"],
    ["trả về không", "return false"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = [0], F = new Map([[0, 0]]); let answer = false, pr = null; const S = []; for (let i = 1; i <= n && !answer; i++) { const o = R[i - 1], v = (o + A[i - 1]) % k; R.push(v); const f = F.get(v); if (f === undefined) F.set(v, i); else if (i - f >= 2) { answer = true; pr = [f, i]; } S.push({ i, o, v, f, ok: f !== undefined && i - f >= 2 }); } const sumOf = (a, b) => A.slice(a, b).reduce((x, z) => x + z, 0), sm = n <= 12;
    push(0, [`Đoạn từ 2 số trở lên, tổng chia hết cho ${num(k)}?`, `A piece of 2 or more with a sum divisible by ${numE(k)}?`], ["Đoạn phải <b>liền nhau</b> và có <b>ít nhất hai số</b>. Tổng bằng 0 cũng tính là chia hết.", "The piece must be <b>contiguous</b> and hold <b>at least two numbers</b>. A sum of 0 counts as divisible."], { u: -1 });
    push(0, answer ? ["Có", "Yes"] : ["Không có", "No"], answer ? [`${A.slice(pr[0], pr[1]).map(num).join(" + ")} = ${num(sumOf(...pr))}.`, `${A.slice(pr[0], pr[1]).map(numE).join(" + ")} = ${numE(sumOf(...pr))}.`] : [`Không đoạn nào từ hai số có tổng chia hết cho ${num(k)}.`, `No piece of two or more has a sum divisible by ${numE(k)}.`], { u: -1, pr });
    push(1, ["Tính tổng của mọi đoạn?", "Add up every piece?"], [`${num(n)} số có ${num((n * (n - 1)) / 2)} đoạn; 100.000 số là khoảng <b>5 tỉ</b>. Cần tìm đoạn mà không phải thử từng đoạn.`, `${numE(n)} number${es(n)} have ${numE((n * (n - 1)) / 2)} piece${es((n * (n - 1)) / 2)}; 100,000 have about <b>5 billion</b>. We must find one without trying each.`], { u: -1 });
    push(2, ["Chỉ giữ phần dư của tổng chạy", `Keep only the running sum's remainder`], [`Cùng <b>phần dư</b> khi chia cho ${num(k)} ở hai mốc nghĩa là phần thêm vào giữa hai mốc <b>chia hết cho ${num(k)}</b>. Mốc 0, chưa cộng gì, có dư 0.`, `The same <b>remainder</b> modulo ${numE(k)} at two marks means that what was added in between is <b>divisible by ${numE(k)}</b>. Mark 0, before adding anything, has remainder 0.`], { u: 0, lines: [0] });
    S.forEach((s) => { const t = [`Mốc ${s.i}: (${num(s.o)} + ${num(A[s.i - 1])}) mod ${num(k)} = ${num(s.v)}`, `Mark ${s.i}: (${numE(s.o)} + ${numE(A[s.i - 1])}) mod ${numE(k)} = ${numE(s.v)}`]; push(2, t, s.f === undefined ? [`Dư ${num(s.v)} <b>chưa gặp</b>: ghi nhớ mốc ${s.i}.`, `Remainder ${numE(s.v)} is <b>new</b>: remember mark ${s.i}.`] : s.ok ? [`Dư ${num(s.v)} đã có ở mốc ${s.f}: ở giữa có <b>${s.i - s.f} số</b>, tổng ${num(sumOf(s.f, s.i))}. <b>Tìm thấy!</b>`, `Remainder ${numE(s.v)} was at mark ${s.f}: <b>${s.i - s.f} numbers</b> in between, sum ${numE(sumOf(s.f, s.i))}. <b>Found!</b>`] : [`Dư ${num(s.v)} đã có ở mốc ${s.f}, nhưng ở giữa chỉ có <b>một số</b>. Đi tiếp, và <b>giữ mốc cũ</b> để đoạn sau dài hơn.`, `Remainder ${numE(s.v)} was at mark ${s.f}, but only <b>one number</b> lies between. Go on and <b>keep the old mark</b>, so later pieces are longer.`], { u: s.i, f: s.f, ok: s.ok, lines: s.f === undefined ? [1, 2, 4] : [1, 2, 3] }); });
    if (!answer) push(2, ["Đi hết mảng mà không thấy", "The end, and nothing was found"], ["Trả về <b>không</b>.", "Return <b>false</b>."], { u: n, lines: [5] });
    end(answer ? ["<b>Có</b> đoạn như vậy.", "<b>Yes</b>, there is such a piece."] : ["<b>Không có</b> đoạn nào.", "<b>No</b>, there is none."], ["Đi một lượt, mỗi số tra bảng một lần: <b>O(n)</b>.", "One walk, one look-up per number: <b>O(n)</b>."], ["Tổng đoạn chia hết cho k: tìm hai tổng đầu <b>cùng phần dư</b>, nhớ <b>lần sớm nhất</b>.", "Piece sums divisible by k: find two prefix sums with <b>the same remainder</b>, keep <b>the earliest</b>."], { u: R.length - 1, pr });
    return { answer, steps, A, n, k, R, answer };
  },

  draw(st, g, { A, n, R, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const cw = Math.min(50, (W - 26) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + i * cw, mx = Math.max(...A.map((v) => String(v).length)), S = st.pr || (st.f != null ? [st.f, st.u] : null), good = !!st.pr || st.ok, kc = good ? "g2" : "g1", full = st.u < 0, y1 = y + 18; A.forEach((v, i) => { const ins = S && i >= S[0] && i < S[1]; g.box("a" + i, X(i + 0.5), y1, cw - 5, 34, { t: String(v), size: Math.max(11, Math.min(17, ((cw - 8) / mx) * 1.7)), bold: true, r: 6, c: ins ? kc : !full && i === st.u - 1 ? "g0" : "soft", fill: ins || (!full && i < st.u) ? "tint" : "none", on: !full && !st.done && i === st.u - 1, dim: !full && i >= st.u && !ins }); });
    const y2 = y1 + 48; const seen = new Set(); if (!full) R.forEach((v, i) => { const see = i <= st.u, fst = !seen.has(v); seen.add(v); const on = S && (i === S[0] || i === S[1]); if (see) { g.line("k" + i, X(i), y1 + 14, X(i), y2 - 13, { c: "line", w: 1.2 }); g.box("r" + i, X(i), y2, 26, 26, { t: String(v), size: String(v).length > 3 ? 11 : 14, bold: true, r: 13, c: on ? kc : fst ? "g3" : "soft", fill: on ? "solid" : "tint" }); g.text("m" + i, X(i), y2 + 22, String(i), { size: 11.5, c: "soft" }); } }); if (S && !full) g.line("arc", X(S[1]), y2 + 32, X(S[0]), y2 + 32, { c: kc, w: 2.6, bend: 12 + 5 * (S[1] - S[0]) }); y = y2 + 72; note("lg", full ? [" ", " "] : ["trong vòng tròn: phần dư, dưới: mốc", "in the circles: remainder, below: mark"], { size: 13, c: "soft" });
    if (st.done) ans(answer ? ["có", "true"] : ["không", "false"]);
    g.text("floor", 0, y, "");
  },
};
