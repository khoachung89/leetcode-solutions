const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1010, Pairs of Songs With Total Durations Divisible by 60. Whether a sum divides by 60 depends only on the two remainders. So each song asks a small counter how many earlier songs have the remainder that completes 60. Viewers play, pause, step or scrub, switch language, change speed and try random short playlists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[50, 10, 60, 70, 110, 120, 30]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[30, 20, 150, 100, 40]] },
    ex1: { name: ["Ghép với chính loại của mình", "Pairing with their own kind"], input: [[30, 90, 60, 120, 150]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 12) * 10)];
  },
  code: [
    ["đếm[0 … 59] = 0,     số cặp = 0", "count[0 … 59] = 0,     pairs = 0"],
    ["với mỗi bài hát dài t giây:", "for each song of t seconds:"],
    ["    dư = t mod 60", "    rem = t mod 60"],
    ["    số cặp + đếm[(60 − dư) mod 60]", "    pairs + count[(60 − rem) mod 60]"],
    ["    đếm[dư] + 1", "    count[rem] + 1"],
    ["trả về số cặp", "return pairs"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, R = A.map((t) => t % 60), c = Array(60).fill(0), S = []; let answer = 0; const sm = n <= 9; R.forEach((q, i) => { const nd = (60 - q) % 60, ad = c[nd]; answer += ad; c[q]++; if (sm) S.push({ i, q, nd, pr: R.map((x, j) => (j < i && x === nd ? j : -1)).filter((j) => j >= 0), b: answer, ct: c.map((v, k) => [k, v]).filter((x) => x[1]) }); }); const all = []; if (sm) S.forEach((s) => s.pr.forEach((j) => all.push([j, s.i])));
    push(0, ["Cặp bài hát có tổng chia hết cho 60", "Pairs of songs that sum to whole minutes"], ["Mỗi số là độ dài một bài, tính bằng giây. Đếm số cặp có <b>tổng chia hết cho 60</b>.", "Each number is a song's length in seconds. Count the pairs whose <b>sum divides by 60</b>."], {});
    push(0, [`Có ${num(answer)} cặp`, `There ${answer === 1 ? "is 1 pair" : `are ${numE(answer)} pairs`}`], [all.length ? `Ví dụ ${A[all[0][0]]} + ${A[all[0][1]]} = ${A[all[0][0]] + A[all[0][1]]}.` : "Mỗi cặp tính một lần.", all.length ? `For example ${A[all[0][0]]} + ${A[all[0][1]]} = ${A[all[0][0]] + A[all[0][1]]}.` : "Each pair counts once."], { ar: all });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`${num((n * (n - 1)) / 2)} cặp ở đây. Với 60.000 bài thì có tới <b>1,8 tỷ</b> cặp.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)} here. With 60,000 songs there are <b>1.8 billion</b>.`], {});
    push(2, ["Chỉ số dư là quan trọng", "Only the remainder matters"], ["150 giây và 30 giây như nhau: đều dư 30. Bài dư r cần một bài dư <b>60 − r</b>. Riêng dư 0 thì cần <b>dư 0</b>.", "150 and 30 seconds act alike: both leave 30. A song with remainder r needs one with <b>60 − r</b>. Remainder 0 needs <b>another 0</b>."], { r: 1, lines: [0] });
    if (sm) S.forEach((s) => push(2, [`${A[s.i]}: dư ${s.q}, cần ${s.nd}: ${s.pr.length ? `+${s.pr.length} cặp` : "chưa có"}`, `${A[s.i]}: remainder ${s.q}, needs ${s.nd}: ${s.pr.length ? `+${s.pr.length} pair${es(s.pr.length)}` : "none yet"}`], s.pr.length ? [`Phía trước có ${s.pr.length} bài dư ${s.nd}. Tổng: ${num(s.b)} cặp.`, `${s.pr.length} earlier song${es(s.pr.length)} left ${s.nd}. Total: ${numE(s.b)} pair${es(s.b)}.`] : [`Phía trước chưa bài nào dư ${s.nd}. Ghi thêm một bài dư ${s.q}.`, `No earlier song left ${s.nd}. Note one more with ${s.q}.`], { r: 1, i: s.i, ar: s.pr.map((j) => [j, s.i]), ct: s.ct, b: s.b, nd: s.nd, q: s.q, lines: [2, 3, 4] })); else push(2, ["Mỗi bài tra bảng đếm một lần", "Each song looks the counter up once"], [`${num(n)} bài.`, `${numE(n)} songs.`], { lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi bài một lần tra, bảng chỉ 60 ô: <b>O(n)</b>.", "One look-up per song, only 60 counters: <b>O(n)</b>."], ["Chia hết cho k? <b>Đổi mọi số ra số dư</b>, rồi tìm phần bù.", "Divisible by k? <b>Turn every number into its remainder</b>, then look for the complement."], { r: 1, ar: all });
    return { answer, steps, A: sm ? A : [], R, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, R, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều bài để vẽ)", "(too many songs to draw)"]); else { const sw = 72, u = Math.min(48, (W - sw - 8) / n), x0 = W / 2 - (n * u + sw) / 2 + sw, X = (i) => x0 + (i + 0.5) * u, cy = y + 74, fs = (v) => Math.max(11, Math.min(16, ((u - 9) / String(v).length) * 1.6)), pr = new Set((st.ar || []).flat()); (st.ar || []).forEach(([a, b]) => g.line("a" + a + "." + b, X(a), cy - 18, X(b), cy - 18, { c: "g2", w: 2.6, bend: Math.min(48, 10 + (b - a) * 7) })); g.text("l0", x0 - 6, cy, ["giây", "seconds"], { size: 12.5, c: "soft", a: "end" }); A.forEach((v, i) => g.box("v" + i, X(i), cy, u - 6, 34, { t: String(v), size: fs(v), bold: true, r: 7, c: st.i === i ? "g1" : pr.has(i) ? "g2" : st.i != null && i > st.i ? "line" : "g0", fill: st.i != null && i > st.i ? "pane" : "tint", on: st.i === i || (st.i != null && pr.has(i)) })); y = cy + 24; if (st.r) { const y2 = y + 14; g.text("l1", x0 - 6, y2, ["số dư", "remainder"], { size: 12.5, bold: true, c: "g3", a: "end" }); R.forEach((v, i) => g.box("r" + i, X(i), y2, u - 6, 26, { t: String(v), size: fs(v), bold: true, r: 13, c: st.i != null && i > st.i ? "line" : pr.has(i) && i !== st.i ? "g2" : "g3", fill: st.i != null && i > st.i ? "pane" : "tint", on: st.i === i })); y = y2 + 20; } if (st.ct) { note("cl", ["đã gặp (số dư: số bài)", "seen so far (remainder: songs)"], { size: 12.5, c: "soft" }); chips("ct", st.ct.map(([k, v]) => k + ": " + v), (v, i) => (st.ct[i][0] === st.nd && st.ar.length ? "g2!" : st.ct[i][0] === st.q ? "g1" : "soft"), { size: 13.5, h: 26, min: 44 }); } }
    if (st.done) ans([`${out} cặp`, `${outE} pair${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
