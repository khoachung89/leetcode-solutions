const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1647, Minimum Deletions to Make Character Frequencies Unique. Only the counts matter. Sort them from high to low; each letter may keep at most one less than the letter before it. Keeping as many as allowed never hurts the later ones. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bdacbadbcadbca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaabbbcc"] },
    ex1: { name: ["Có chữ phải xóa hết", "A letter vanishes"], input: ["ababc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 14), () => "abcdef"[r(0, r(1, 5))]).join("")];
  },
  code: [
    ["đếm số lần mỗi chữ,     xếp giảm dần", "count each letter,     sort from high to low"],
    ["trần = n,     xóa = 0", "limit = n,     deleted = 0"],
    ["với mỗi số lần f:", "for each count f:"],
    ["    giữ = min(f, trần)", "    keep = min(f, limit)"],
    ["    xóa + (f − giữ)", "    deleted + (f − keep)"],
    ["    trần = max(giữ − 1, 0)", "    limit = max(keep − 1, 0)"],
    ["trả về xóa", "return deleted"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = {}; for (const c of s) m[c] = (m[c] || 0) + 1; const P = Object.keys(m).sort((p, q) => m[q] - m[p] || (p < q ? -1 : 1)).map((c) => [c, m[c]]), T = [], K = []; let lim = s.length, del = 0; P.forEach(([c, f], i) => { const kp = Math.min(f, lim); del += f - kp; T.push({ i, c, f, lim, kp, del }); K.push(kp); lim = Math.max(kp - 1, 0); }); const answer = del, n = s.length, sm = P.length <= 7 && P[0][1] <= 9, F = P.map((p) => p[1]), one = F.map((f, i) => (i && F[i - 1] === f ? f - 1 : f)), pos = one.filter((v) => v > 0), stillDup = new Set(pos).size < pos.length, dup = new Set(F).size < F.length;
    push(0, ["Không hai chữ nào có số lần bằng nhau", "No two letters with the same count"], [n <= 16 ? `Chuỗi <b>${s}</b>. Xóa ít ký tự nhất để số lần xuất hiện của các chữ còn lại <b>đôi một khác nhau</b>.` : "Xóa ít ký tự nhất để số lần xuất hiện của các chữ còn lại <b>đôi một khác nhau</b>.", n <= 16 ? `The string is <b>${s}</b>. Delete as few characters as possible so all remaining letters have <b>different counts</b>.` : "Delete as few characters as possible so all remaining letters have <b>different counts</b>."], { K: F });
    push(0, [`Xóa ít nhất ${num(answer)}`, `Delete at least ${numE(answer)}`], P.length <= 7 ? [`Còn lại các số lần ${K.filter((v) => v).join(", ")}.`, `The counts left are ${K.filter((v) => v).join(", ")}.`] : [`Có ${num(P.length)} chữ cái khác nhau.`, `There are ${numE(P.length)} different letters.`], { K, no: true });
    push(1, ["Trùng thì bớt đi một?", "Equal? Just remove one?"], dup && stillDup ? ["Bớt một xong lại <b>đụng chữ khác</b>. Giảm mò từng chút thì dễ sót và dễ xóa thừa.", "After removing one it <b>clashes with another</b> letter. Poking around like this is easy to get wrong."] : ["Bớt một có thể lại <b>đụng chữ khác</b> ở mức dưới.", "Removing one may <b>clash with another</b> letter one level below."], { K: one, no: true, bad: true });
    push(2, ["Xếp giảm dần, trần hạ dần", "Sort down, with a falling limit"], ["Chữ nhiều nhất giữ nguyên. Mỗi chữ sau chỉ được giữ <b>nhiều nhất là chữ trước trừ 1</b>. Giữ càng nhiều thì trần cho chữ sau càng cao, nên tham lam là đúng.", "The most common letter stays whole. Each next one may keep <b>at most one less than the previous</b>. Keeping more only raises the next limit, so greedy is right."], { K: F, k: 0, lines: [0, 1] });
    if (P.length <= 7) T.forEach((t) => push(2, t.f === t.kp ? [`${t.c}: ${t.f} lần, giữ hết`, `${t.c}: ${t.f}, keep all`] : [`${t.c}: ${t.f} lần, chỉ giữ ${t.kp}`, `${t.c}: ${t.f}, keep only ${t.kp}`], [t.i ? `Trần là ${t.lim}. ${t.f === t.kp ? "Chưa chạm trần." : `Xóa ${t.f - t.kp}, tổng cộng <b>${t.del}</b>.`}` : "Chữ đầu tiên không bị giới hạn.", t.i ? `The limit is ${t.lim}. ${t.f === t.kp ? "It fits." : `Delete ${t.f - t.kp}, total <b>${t.del}</b>.`}` : "The first letter has no limit."], { K: F.map((f, i) => (i <= t.i ? K[i] : f)), k: t.i + 1, i: t.i, lim: t.i ? t.lim : null, lines: [2, 3, 4, 5] })); else push(2, ["Lần lượt từng chữ", "Letter by letter"], ["Nhiều nhất 26 chữ cái.", "There are at most 26 letters."], { K, k: P.length, lines: [2, 3, 4, 5] });
    end([`Xóa ít nhất <b>${num(answer)}</b> ký tự.`, `At least <b>${numE(answer)}</b> deletion${es(answer)}.`], ["Đếm n ký tự, xếp 26 số: <b>O(n)</b>.", "Count n characters, sort 26 numbers: <b>O(n)</b>."], ["Cần các số khác nhau mà chỉ được giảm? <b>Xếp giảm dần</b> rồi cho mỗi số một trần.", "Need different numbers while only lowering? <b>Sort from high to low</b> and give each a limit."], { K, lines: [6] });
    return { answer, steps, P: sm ? P : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { P, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số lần quá lớn để vẽ)", "(counts too large to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2"], n = P.length, mx = P[0][1], h = Math.min(26, 150 / mx), u = Math.min(52, (W - 64) / n), X = (i) => Math.min(W / 2, W - 56 - (n * u) / 2) + (i - (n - 1) / 2) * u, yb = y + 12 + mx * h, cnt = {}; st.K.forEach((v) => { cnt[v] = (cnt[v] || 0) + 1; }); P.forEach(([c, f], i) => { const wait = st.k != null && i >= st.k, clash = st.bad && st.K[i] > 0 && cnt[st.K[i]] > 1; for (let v = 1; v <= f; v++) { const gone = v > st.K[i]; g.box(`b${i}_${v}`, X(i), yb - (v - 0.5) * h, u - 8, h - 3, { t: gone ? "✗" : c, size: Math.min(16, h * 0.66), bold: true, r: 5, c: gone ? "red" : clash ? "red" : C[i % 5], fill: gone ? "pane" : "tint", dash: gone, dim: wait, on: st.i === i && !gone }); } g.text("n" + i, X(i), yb + 15, String(st.K[i]), { size: 16, bold: true, c: clash ? "red" : wait ? "soft" : "ink" }); }); if (st.lim != null) { const yl = yb - st.lim * h; g.line("lv", X(st.i) - u / 2 - 2, yl, X(n - 1) + u / 2 + 4, yl, { c: "g2", w: 2.6, dash: true, layer: 2 }); g.text("lt", X(n - 1) + u / 2 + 29, yl, [`trần ${st.lim}`, `limit ${st.lim}`], { size: 13, bold: true, c: "g2" }); } y = yb + 30; }
    if (st.done) ans([`${out} lần xóa`, `${outE} deleted`]);
    g.text("floor", 0, y, "");
  },
};
