const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 525, Contiguous Array. Walk one step up for a 1 and one step down for a 0. Two moments at the same height have as many 1s as 0s between them, so remember only the first time each height is reached. Viewers play, pause, step or scrub, switch language, change speed and try random four to twelve zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 0, 0, 1, 0, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 1, 1, 1, 0, 0, 0]] },
    ex1: { name: ["Chỉ có số 1", "Only ones"], input: [[1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 12), () => r(0, 1))];
  },
  code: [
    ["đầu[0] = 0;     cao = 0", "first[0] = 0;     height = 0"],
    ["với i = 1 … n:", "for i = 1 … n:"],
    ["    cao += 1 nếu gặp số 1, −= 1 nếu gặp số 0", "    height += 1 for a 1, −= 1 for a 0"],
    ["    đã từng ở độ cao này:     dài = max(dài, i − đầu[cao])", "    seen this height before:     best = max(best, i − first[height])"],
    ["    chưa từng:     đầu[cao] = i", "    never seen:     first[height] = i"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, H = [0], F = new Map([[0, 0]]); let best = 0, bp = null; const S = []; A.forEach((x, q) => { const i = q + 1, h = H[q] + (x ? 1 : -1); H.push(h); const f = F.get(h), w = f !== undefined && i - f > best; if (f === undefined) F.set(h, i); if (w) { best = i - f; bp = [f, i]; } S.push({ i, h, f, w, best }); }); const answer = best, hs = (h) => String(h).replace("-", "−"), half = best / 2;
    push(0, ["Đoạn dài nhất có số 0 bằng số 1", "The longest piece with as many 0s as 1s"], ["Đoạn phải <b>liền nhau</b>. Trả về độ dài.", "The piece must be <b>contiguous</b>. Return its length."], { u: -1 });
    push(0, best ? [`Dài nhất là ${best}`, `The longest has length ${best}`] : ["Không có đoạn nào: 0", "There is none: 0"], best ? [`Vị trí ${bp[0]} tới ${bp[1] - 1}: ${half} số 0 và ${half} số 1.`, `Places ${bp[0]} to ${bp[1] - 1}: ${half} zero${es(half)} and ${half} one${es(half)}.`] : ["Mảng chỉ có một loại số.", "The array holds only one kind."], { u: -1, bp });
    push(1, ["Đếm 0 và 1 trong mọi đoạn?", "Count 0s and 1s in every piece?"], [`${n} số đã có <b>${(n * (n + 1)) / 2}</b> đoạn; 100.000 số là khoảng <b>5 tỉ</b> đoạn.`, `${n} number${es(n)} already give <b>${(n * (n + 1)) / 2}</b> piece${es((n * (n + 1)) / 2)}; 100,000 numbers give about <b>5 billion</b>.`], { u: -1 });
    push(2, ["Gặp 1 thì lên, gặp 0 thì xuống", "Up for a 1, down for a 0"], ["Đang ở <b>cùng một độ cao</b> tại hai thời điểm nghĩa là giữa chúng lên bao nhiêu thì xuống bấy nhiêu: <b>số 0 bằng số 1</b>.", "Being at <b>the same height</b> twice means going up as often as down in between: <b>as many 0s as 1s</b>."], { u: 0, lines: [0] });
    S.forEach((s) => push(2, s.f === undefined ? [`Độ cao ${hs(s.h)}: lần đầu`, `Height ${hs(s.h)}: the first time`] : [`Độ cao ${hs(s.h)}: đã ở đây lúc ${s.f}`, `Height ${hs(s.h)}: was here at ${s.f}`], s.f === undefined ? [`Ghi nhớ: tới đây lần đầu lúc <b>${s.i}</b>.`, `Remember: first reached at <b>${s.i}</b>.`] : [`${s.i} − ${s.f} = <b>${s.i - s.f}</b>${s.w ? ", dài nhất tới giờ" : `, không hơn ${s.best}`}. <b>Không ghi đè</b> lần đầu, vì càng sớm đoạn càng dài.`, `${s.i} − ${s.f} = <b>${s.i - s.f}</b>${s.w ? ", the longest so far" : `, not above ${s.best}`}. <b>Do not overwrite</b> the first time: earlier means longer.`], { u: s.i, f: s.f, w: s.w, lines: s.f === undefined ? [1, 2, 4] : [1, 2, 3] }));
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Đi một lượt, tra bảng tức thì: <b>O(n)</b>.", "One walk with instant look-ups: <b>O(n)</b>."], ["“Bằng nhau” giữa hai loại: đổi thành <b>+1 và −1</b>, rồi tìm hai lần <b>cùng tổng</b>.", "“As many of each”: turn them into <b>+1 and −1</b>, then look for the <b>same sum twice</b>."], { u: n, bp });
    return { answer, steps, A, n, H, bp, answer };
  },

  draw(st, g, { A, n, H, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lo = Math.min(...H), hi = Math.max(...H), cw = Math.min(40, (W - 40) / n), x0 = (W - n * cw) / 2 + 8, X = (i) => x0 + i * cw, sp = Math.max(1, hi - lo), dh = Math.min(26, 130 / sp), y0 = y + 14, Y = (h) => y0 + (hi - h) * dh; for (let h = lo; h <= hi; h++) { g.line("g" + h, X(0), Y(h), X(n), Y(h), { c: "line", w: 1, layer: 0 }); if (sp <= 8 || h % 2 === 0) g.text("h" + h, X(0) - 18, Y(h), String(h).replace("-", "−"), { size: 11.5, c: "soft" }); }
    const S = st.bp || (st.f != null ? [st.f, st.u] : null), done = st.done, full = st.u < 0; const upto = full ? 0 : st.u; for (let i = 1; i <= upto; i++) { const ins = S && i > S[0] && i <= S[1]; g.line("p" + i, X(i - 1), Y(H[i - 1]), X(i), Y(H[i]), { c: ins ? (done ? "g2" : st.w ? "g2" : "g1") : "ink", w: ins ? 3.4 : 2.2 }); } if (S && !full) g.line("eq", X(S[0]), Y(H[S[0]]), X(S[1]), Y(H[S[1]]), { c: done || st.w ? "g2" : "g1", w: 2, dash: true, layer: 2 }); const seen = new Set(); for (let i = 0; i <= upto && !full; i++) { const fst = !seen.has(H[i]); seen.add(H[i]); g.box("d" + i, X(i), Y(H[i]), fst ? 12 : 8, fst ? 12 : 8, { t: "", r: fst ? 6 : 4, c: fst ? "g3" : "soft", fill: "solid" }); }
    y = Y(lo) + 30; A.forEach((v, i) => { const ins = S && i >= S[0] && i < S[1]; g.box("a" + i, X(i + 0.5), y, cw - 4, 32, { t: String(v), size: Math.min(17, cw * 0.55), bold: true, r: 6, c: ins ? (done || full || st.w ? "g2" : "g1") : i === upto - 1 ? "g0" : "soft", fill: full && !ins ? "none" : "tint", on: !full && !done && i === upto - 1, dim: !full && i >= upto }); }); y += 28; note("lg", full ? [" ", " "] : ["chấm tím: lần đầu tới độ cao đó", "purple dot: first time at that height"], { size: 13, c: "g3" });
    if (done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
