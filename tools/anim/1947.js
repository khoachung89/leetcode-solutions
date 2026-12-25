const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1947, Maximum Compatibility Score Sum. Once the first few students are placed, only the set of used mentors matters, not who took whom. The best total for every set of mentors is built one student at a time. Viewers play, pause, step or scrub, switch language, change speed and try random small groups of students and mentors.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 1, 0], [1, 1, 0, 1], [0, 0, 1, 1]], [[1, 1, 0, 0], [1, 0, 1, 0], [0, 1, 1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 1, 0], [1, 0, 1], [0, 0, 1]], [[1, 0, 0], [0, 0, 1], [1, 1, 0]]] },
    ex1: { name: ["Không ai hợp ai", "Nobody matches"], input: [[[0, 0], [0, 0], [0, 0]], [[1, 1], [1, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(1, 4), n = r(1, 5), f = () => arr(m, () => arr(n, () => r(0, 1))); return [f(), f()];
  },
  code: [
    ["điểm[i][j] = số câu học sinh i và người hướng dẫn j trả lời giống nhau", "score[i][j] = answers that student i and mentor j share"],
    ["tốt[∅] = 0", "best[∅] = 0"],
    ["với mỗi tập T đã dùng:     i = số người trong T          (học sinh kế tiếp)", "for each used set T:     i = size of T          (the next student)"],
    ["    với mỗi người hướng dẫn j chưa có trong T:", "    for each mentor j not in T:"],
    ["        tốt[T ∪ {j}] = lớn hơn giữa nó và tốt[T] + điểm[i][j]", "        best[T ∪ {j}] = max(itself, best[T] + score[i][j])"],
    ["trả về tốt[tất cả]", "return best[everyone]"],
  ],

  record([S, T]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = S.length, n = S[0].length, sc = S.map((a) => T.map((b) => a.filter((v, i) => v === b[i]).length)), N = 1 << m, dp = Array(N).fill(-1), fr = Array(N).fill(-1), pc = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }; dp[0] = 0; for (let k = 0; k < N; k++) { const i = pc(k); if (i === m) continue; for (let j = 0; j < m; j++) if (!(k >> j & 1)) { const q = k | (1 << j), v = dp[k] + sc[i][j]; if (v > dp[q]) { dp[q] = v; fr[q] = j; } } } const answer = dp[N - 1], pick = Array(m); for (let k = N - 1, i = m - 1; i >= 0; i--) { pick[i] = fr[k]; k ^= 1 << fr[k]; }
    const used = new Set(), gr = []; let gs = 0; sc.forEach((R) => { let b = -1; R.forEach((v, j) => { if (!used.has(j) && (b < 0 || v > R[b])) b = j; }); used.add(b); gr.push(b); gs += R[b]; }); const L = (j) => "ABCDEFGH"[j], sm = m <= 4, eq = (P) => P.map((j, i) => sc[i][j]).join(" + ");
    push(0, ["Ghép học sinh với người hướng dẫn", "Match students with mentors"], ["Điểm của một cặp là số câu <b>trả lời giống nhau</b>. Ghép mỗi người đúng một cặp, sao cho tổng điểm lớn nhất.", "A pair scores the number of <b>equal answers</b>. Pair everyone up exactly once for the largest total."], { bits: true });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `Largest total: ${numE(answer)}`], [m > 1 ? `Ghép như hình: ${eq(pick)} = ${answer}.` : `Chỉ có một cặp: ${answer} điểm.`, m > 1 ? `As shown: ${eq(pick)} = ${answer}.` : `There is only one pair: ${answer}.`], { bits: true, P: pick });
    push(1, ["Ai cũng chọn người hợp nhất?", "Everyone takes their best match?"], gs < answer ? [`Lần lượt chọn người hợp nhất còn trống: ${eq(gr)} = <b>${gs}</b>, kém ${answer}. Người chọn trước có thể <b>lấy mất</b> của người sau.`, `Taking the best free mentor in turn: ${eq(gr)} = <b>${gs}</b>, below ${answer}. An early pick may <b>take away</b> a later one’s best.`] : ["Ở đây may mà đúng, nhưng người chọn trước có thể <b>lấy mất</b> người hợp nhất của người sau.", "Lucky here, but an early pick may <b>take away</b> the best mentor of a later student."], { tab: true, P: gr, bad: gs < answer });
    push(2, ["Tính điểm mọi cặp", "Score every pair"], ["Hàng là học sinh, cột là người hướng dẫn.", "Rows are students, columns are mentors."], { tab: true, lines: [0] });
    push(2, ["Chỉ cần nhớ tập đã dùng", "Remember only who is used"], m > 1 ? ["Hai học sinh đầu đã lấy A và B thì phần sau <b>không quan tâm ai lấy ai</b>. Mỗi tập giữ một tổng tốt nhất.", "If the first two took A and B, the rest <b>doesn’t care who took whom</b>. Each set keeps one best total."] : ["Mỗi tập người hướng dẫn đã dùng giữ <b>một tổng tốt nhất</b>.", "Each set of used mentors keeps <b>one best total</b>."], { tab: true, net: 0, lines: [1, 2] });
    for (let i = 0; i < m; i++) push(2, [`Xếp học sinh ${i + 1}`, `Place student ${i + 1}`], i === 0 ? ["Từ tập rỗng, lấy một người bất kỳ: cộng điểm ở hàng 1.", "From the empty set, take anyone: add the score in row 1."] : [`Từ mỗi tập ${i} người, thêm một người mới. Nhiều đường tới cùng một tập thì <b>giữ đường tốt nhất</b>.`, `From each set of ${i}, add someone new. When several ways reach a set, <b>keep the best</b>.`], { tab: true, row: i, net: i + 1, lines: [2, 3, 4] });
    push(2, ["Lần ngược lại cách ghép", "Trace the matching back"], [`Tập đủ mọi người có tổng <b>${answer}</b>.`, `The full set holds the total <b>${answer}</b>.`], { tab: true, P: pick, net: m, path: true, lines: [5] });
    end([`Tổng điểm lớn nhất là <b>${num(answer)}</b>.`, `The largest total is <b>${numE(answer)}</b>.`], ["Có 2ᵐ tập, mỗi tập thử m người: <b>O(2ᵐ · m)</b>, thêm O(m² · n) để tính điểm.", "2ᵐ sets, m choices each: <b>O(2ᵐ · m)</b>, plus O(m² · n) for the scores."], ["Ghép cặp với vài phần tử? <b>Quy hoạch động trên tập đã dùng</b> thay cho m! hoán vị.", "Pairing up a few items? <b>DP over the used set</b> beats m! permutations."], { tab: true, P: pick, lines: [5] });
    const path = [0]; { let k = 0; pick.forEach((j) => { k |= 1 << j; path.push(k); }); }
    return { answer, steps, S, T, m, n, sc, sm, dp: sm ? dp : [], fr: sm ? fr : [], path, answer };
  },

  draw(st, g, { S, T, m, n, sc, sm, dp, fr, path, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = "ABCDEFGH"; if (st.bits) { const u = Math.min(22, (W - 120) / (2 * n)), rh = Math.min(34, 220 / m), xl = W / 2 - 34 - n * u, xr = W / 2 + 34; g.text("hs", xl + (n * u) / 2, y + 10, ["học sinh", "students"], { size: 13, c: "soft" }); g.text("hm", xr + (n * u) / 2, y + 10, ["hướng dẫn", "mentors"], { size: 13, c: "soft" }); const Y = (i) => y + 36 + i * rh, C = ["g0", "g1", "g3", "g2", "g4"]; for (let i = 0; i < m; i++) { const w = st.P ? st.P.indexOf(i) : -1; g.text("s" + i, xl - 13, Y(i), String(i + 1), { size: 15, bold: true, c: "g0" }); g.text("m" + i, xr + n * u + 14, Y(i), L[i], { size: 15, bold: true, c: "g1" }); S[i].forEach((v, k) => { const eq = st.P && T[st.P[i]][k] === v; g.box(`a${i}_${k}`, xl + (k + 0.5) * u, Y(i), u - 2, Math.min(u + 2, rh - 5), { t: String(v), size: Math.min(14, u - 5), bold: true, r: 3, c: eq ? "g2" : "g0", fill: eq ? "tint" : "pane" }); }); T[i].forEach((v, k) => { const eq = w >= 0 && S[w][k] === v; g.box(`b${i}_${k}`, xr + (k + 0.5) * u, Y(i), u - 2, Math.min(u + 2, rh - 5), { t: String(v), size: Math.min(14, u - 5), bold: true, r: 3, c: eq ? "g2" : "g1", fill: eq ? "tint" : "pane" }); }); if (st.P) g.line("l" + i, W / 2 - 30, Y(i), W / 2 + 30, Y(st.P[i]), { c: "g2", w: 2.4 }); } y = Y(m - 1) + rh / 2 + 10; }
    if (st.tab) table("t", sc, (v, i, j) => (st.P && st.P[i] === j ? (st.bad ? "red!" : "g2!") : st.row === i ? "g1" : ""), { top: sc.map((_, j) => L[j]), side: sc.map((_, i) => String(i + 1)), sw: 22, max: 44, h: m > 5 ? 26 : 28, size: 15 });
    if (st.net != null && sm) { const pc = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; }, bw = m > 3 ? 46 : 62, gx = m > 3 ? Math.min(52, (W - 4) / 6) : Math.min(92, (W - 10) / 3), rows = Array.from({ length: m + 1 }, () => []); for (let k = 0; k < 1 << m; k++) rows[pc(k)].push(k); const y0 = y + 20, pos = []; rows.forEach((R, i) => R.forEach((k, q) => { pos[k] = [W / 2 + (q - (R.length - 1) / 2) * gx, y0 + i * 48]; })); const on = new Set(path); for (let k = 1; k < 1 << m; k++) { const i = pc(k); if (i > st.net) continue; const p = k ^ (1 << fr[k]), hp = st.path && on.has(k) && on.has(p); if (st.path && !hp) continue; g.line("e" + k, pos[p][0], pos[p][1] + 13, pos[k][0], pos[k][1] - 14, { c: hp ? "g2" : i === st.net ? "g1" : "soft", w: hp || i === st.net ? 2.6 : 1.5, arrow: true }); } pos.forEach(([a, b], k) => { const i = pc(k), nm = k ? [...L].filter((_, j) => k >> j & 1).join("") : "∅", kn = i <= st.net, hp = st.path && on.has(k); g.box("n" + k, a, b, Math.max(bw, nm.length > 3 ? 74 : 0), 26, { t: kn ? `${nm}: ${dp[k]}` : nm, size: m > 3 ? 11.5 : 14, bold: kn, r: 7, c: hp ? "g2" : !kn ? "line" : i === st.net && !st.path && i ? "g1" : "g0", fill: kn ? "tint" : "pane", on: hp }); }); y = y0 + m * 48 + 24; }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
