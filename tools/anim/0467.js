const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 467, Unique Substrings in Wraparound String. A valid piece is fixed by its last letter and its length. So for each letter only the longest run ending there matters, because it already contains every shorter one exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random strings of four to nine letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cdbcdeab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["zab"] },
    ex1: { name: ["Không có hai chữ liền nhau", "No neighbours"], input: ["cac"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let o = "", c = r(0, 25); const n = r(4, 9); while (o.length < n) { o += "abcdefghijklmnopqrstuvwxyz"[c]; c = r(0, 3) ? (c + 1) % 26 : r(0, 1) ? (c + 24) % 26 : (c + 23) % 26; } return [o];
  },
  code: [
    ["dài[c] = 0 với 26 chữ cái;     đoạn = 0", "longest[c] = 0 for the 26 letters;     run = 0"],
    ["với mỗi chữ c của s:", "for each letter c of s:"],
    ["    c đứng ngay sau chữ trước (z rồi tới a):     đoạn += 1,     không thì đoạn = 1", "    c follows the letter before (z, then a):     run += 1,     otherwise run = 1"],
    ["    dài[c] = max(dài[c], đoạn)", "    longest[c] = max(longest[c], run)"],
    ["trả về tổng của 26 số", "return the sum of the 26 numbers"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, AB = "abcdefghijklmnopqrstuvwxyz", ix = [...s].map((c) => AB.indexOf(c)), Lg = Array(26).fill(0), S = [], R = []; let run = 0, all = 0; ix.forEach((c, i) => { run = i && (c - ix[i - 1] + 26) % 26 === 1 ? run + 1 : 1; all += run; const old = Lg[c]; Lg[c] = Math.max(old, run); if (n <= 12) { R.push(run); S.push({ i, run, old, L: [...Lg] }); } }); const answer = Lg.reduce((a, b) => a + b, 0), K = AB.split("").map((_, i) => i).filter((i) => Lg[i]), sm = n <= 12 && Math.max(...Lg) <= 9, z = Array(26).fill(0);
    push(0, ["Bao nhiêu chuỗi con nằm trong vòng chữ cái?", "How many pieces lie in the endless alphabet?"], ["Vòng chữ cái là <b>…xyzabcd…</b> lặp mãi. Đếm các chuỗi con <b>khác nhau</b> của s mà mỗi chữ đứng ngay sau chữ trước (sau z là a).", "The endless alphabet is <b>…xyzabcd…</b>, on and on. Count the <b>different</b> substrings of s in which each letter follows the one before (after z comes a)."], { L: z, u: 0 });
    push(0, [`Có ${num(answer)} chuỗi`, answer === 1 ? "There is 1" : `There are ${numE(answer)}`], ["Một chữ đứng riêng cũng tính.", "A single letter counts too."], { L: Lg, u: n, all: 1 });
    push(1, ["Đếm trong từng đoạn liên tiếp rồi cộng?", "Count inside each run and add?"], all !== answer ? [`Được ${num(all)}, <b>sai</b>: cùng một chuỗi nằm ở hai chỗ bị đếm hai lần. Bỏ hết vào một tập hợp để khử trùng thì quá nhiều chuỗi: O(n²).`, `That gives ${numE(all)}, <b>wrong</b>: the same piece at two places is counted twice. Putting them all into a set means far too many: O(n²).`] : ["Ở đây tình cờ đúng, vì không chuỗi nào lặp lại. Bỏ hết vào một tập hợp để khử trùng thì quá nhiều chuỗi: O(n²).", "Right here by luck, as nothing repeats. Putting them all into a set to be safe means far too many: O(n²)."], { L: z, u: n });
    push(2, ["Biết chữ cuối và độ dài là biết cả chuỗi", "Last letter and length fix the piece"], ["Kết thúc bằng d, dài 3 thì <b>chỉ có thể là bcd</b>. Vậy với mỗi chữ, chỉ cần nhớ <b>đoạn dài nhất</b> kết thúc ở đó: nó chứa đủ mọi đoạn ngắn hơn.", "Ending in d with length 3 can <b>only be bcd</b>. So for each letter remember just <b>the longest run</b> ending there: it contains all the shorter ones."], { L: z, u: 0, lines: [0] });
    if (sm) S.forEach((t) => { const c = s[t.i], up = t.run > t.old; push(2, [`Chữ ${c}: đoạn dài ${t.run}`, `Letter ${c}: run of ${t.run}`], [`${t.i === 0 ? "Chữ đầu tiên, đoạn bắt đầu." : t.run > 1 ? `${c} đứng ngay sau ${s[t.i - 1]}, đoạn <b>dài thêm</b>.` : `${c} không đứng ngay sau ${s[t.i - 1]}, <b>bắt đầu lại</b>.`} ${up ? `Cột ${c} có thêm ${t.run - t.old} chuỗi mới.` : `Cột ${c} đã có ${t.old}, <b>không thêm gì</b>.`}`, `${t.i === 0 ? "The first letter starts a run." : t.run > 1 ? `${c} follows ${s[t.i - 1]}, so the run <b>grows</b>.` : `${c} does not follow ${s[t.i - 1]}, so <b>start again</b>.`} ${up ? `Column ${c} gains ${t.run - t.old} new piece${es(t.run - t.old)}.` : `Column ${c} already has ${t.old}, so <b>nothing new</b>.`}`], { L: t.L, u: t.i + 1, cur: t.i, old: t.old, lines: up ? [1, 2, 3] : [1, 2] }); }); else push(2, ["Đi một lượt qua chuỗi", "One pass over the string"], [`${num(n)} chữ, 26 con số.`, `${numE(n)} letters, 26 numbers.`], { L: Lg, u: n, lines: [1, 2, 3] });
    push(2, ["Cộng các cột lại", "Add up the columns"], [K.length <= 10 ? `${K.map((i) => num(Lg[i])).join(" + ")} = <b>${num(answer)}</b>.` : `Tổng của ${K.length} cột là <b>${num(answer)}</b>.`, K.length <= 10 ? `${K.map((i) => numE(Lg[i])).join(" + ")} = <b>${numE(answer)}</b>.` : `The ${K.length} columns add up to <b>${numE(answer)}</b>.`], { L: Lg, u: n, all: 1, lines: [4] });
    end([`Có <b>${num(answer)}</b> chuỗi khác nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> different piece${es(answer)}.`], ["Một lượt, 26 con số để nhớ: <b>O(n)</b>.", "One pass and 26 numbers to keep: <b>O(n)</b>."], ["Đếm thứ khác nhau: tìm <b>dấu vân tay ngắn gọn</b> của mỗi thứ, rồi đếm dấu vân tay.", "To count different things, find <b>a short fingerprint</b> for each and count those."], { L: Lg, u: n, all: 1 });
    return { answer, steps, s: s.slice(0, 40), n, R, K, mx: Math.max(...Lg), sm, as: num(answer), answer };
  },

  draw(st, g, { s, n, R, K, mx, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const AB = "abcdefghijklmnopqrstuvwxyz", C = cells("s", [...s], (v, i) => (i === st.cur ? "g1!" : st.cur != null && i < st.cur && i > st.cur - R[st.cur] ? "g1" : i < st.u ? "" : "g0"), { max: 38, h: 34, size: 17, idx: false }); s.split("").forEach((_, i) => g.text("r" + i, C.X(i), C.y + 28, i < st.u && (st.cur != null || st.all) ? String(R[i]) : "", { size: 13, bold: i === st.cur, c: i === st.cur ? "g1" : "soft" })); y += 26; const cw = Math.min(62, (W - 6) / K.length), x0 = (W - cw * K.length) / 2, X = (j) => x0 + (j + 0.5) * cw, rh = 23, top = y; K.forEach((c, j) => { const L = st.L[c], cur = st.cur != null && AB.indexOf(s[st.cur]) === c; for (let q = 1; q <= mx; q++) { if (q > L) continue; let w = ""; for (let t = q - 1; t >= 0; t--) w += AB[(c - t + 26) % 26]; const nw = cur && q > st.old; g.box("p" + j + "_" + q, X(j), top + (mx - q + 0.5) * rh, cw - 4, rh - 3, { t: w.length * 6.6 < cw - 8 ? w : String(q), size: 12.5, bold: nw, r: 4, c: nw ? "g1" : "g2", fill: nw ? "solid" : "tint" }); } g.text("k" + j, X(j), top + mx * rh + 12, AB[c], { size: 15, bold: true, c: cur ? "g1" : "ink" }); }); y = top + mx * rh + 28; note("lg", ["cột: chữ cuối của chuỗi", "columns: the last letter"], { size: 13, c: "soft" }); }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
