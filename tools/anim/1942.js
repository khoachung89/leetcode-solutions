const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1942, The Number of the Smallest Unoccupied Chair. Handle people in order of arrival with two heaps. One gives back the chairs of those who have left, the other hands out the smallest free chair. Viewers play, pause, step or scrub, switch language, change speed and try random visiting times and a target.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 10], [2, 6], [3, 9], [4, 5], [7, 11], [8, 12]], 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[3, 10], [1, 5], [2, 6]], 0] },
    ex1: { name: ["Đến đúng lúc người khác về", "Arriving as another leaves"], input: [[[1, 4], [2, 3], [4, 6], [3, 7]], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(2, 6), a = Array.from({ length: 10 }, (_, i) => i + 1).sort(() => Math.random() - 0.5).slice(0, n); return [a.map((x) => [x, x + r(1, 13 - x)]), r(0, n - 1)];
  },
  code: [
    ["xếp khách theo giờ đến,     ghế mới = 0", "sort people by arrival,     new chair = 0"],
    ["với mỗi khách (đến, về):", "for each person (arrive, leave):"],
    ["    ai trong “đang ngồi” có giờ về ≤ đến:     trả ghế vào “trống”", "    anyone in “seated” leaving ≤ arrive:     chair goes back to “free”"],
    ["    ghế = nhỏ nhất trong “trống”,     nếu rỗng:     ghế mới, rồi + 1", "    chair = smallest in “free”,     if empty:     new chair, then + 1"],
    ["    là khách cần tìm:     trả về ghế", "    this is the target:     return chair"],
    ["    thêm (về, ghế) vào “đang ngồi”", "    add (leave, chair) to “seated”"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((_, i) => i).sort((a, b) => A[a][0] - A[b][0]), sm = n <= 7 && Math.max(...A.map((a) => a[1])) <= 16; let answer = -1, nx = 0, free = [], busy = []; const ch = Array(n).fill(null), T = []; for (const i of O) { const [a, b] = A[i], back = busy.filter((x) => x[0] <= a).sort((x, y) => x[0] - y[0]); busy = busy.filter((x) => x[0] > a); back.forEach((x) => free.push(x[1])); free.sort((x, y) => x - y); const f0 = free.slice(), nw = !free.length; let c; if (free.length) c = free.shift(); else c = nx++; ch[i] = c; busy.push([b, c]); if (sm) T.push({ i, back: back.map((x) => x[1]), f0, c, nw, ch: ch.slice(), free: free.slice(), nx }); if (i === K) { answer = c; break; } }
    const bc = Array(n).fill(null); { let q = [], bz = [], z = 0; for (const i of O) { const [a, b] = A[i]; const bk = bz.filter((x) => x[0] <= a).sort((x, y) => x[0] - y[0]); bz = bz.filter((x) => x[0] > a); bk.forEach((x) => q.push(x[1])); const c = q.length ? q.shift() : z++; bc[i] = c; bz.push([b, c]); if (i === K) break; } } const [ka, kb] = A[K], w = bc[K];
    push(0, [`Khách ${num(K)} ngồi ghế số mấy?`, `Which chair does person ${numE(K)} get?`], ["Ai đến cũng ngồi <b>ghế trống có số nhỏ nhất</b>. Ghế đánh số từ 0, và trống ngay lúc người ngồi ra về.", "Everyone takes <b>the smallest-numbered free chair</b>. Chairs start at 0 and are free the moment someone leaves."], { ch: Array(sm ? n : 0).fill(null), raw: true });
    push(0, [`Ghế số ${num(answer)}`, `Chair ${numE(answer)}`], [`Khách ${num(K)} đến lúc ${num(ka)}.`, `Person ${numE(K)} arrives at ${numE(ka)}.`], { ch: sm ? ch : [], hot: K });
    push(1, ["Lấy ghế vừa trống sớm nhất?", "Take the chair freed first?"], w !== answer ? [`Khách ${num(K)} sẽ ngồi ghế <b>${num(w)}</b>, sai: phải là ghế có <b>số nhỏ nhất</b>, không phải ghế trống lâu nhất.`, `Person ${numE(K)} would get chair <b>${numE(w)}</b>, which is wrong: it must be the <b>smallest number</b>, not the longest free.`] : ["Ở đây vẫn ra đúng ghế, nhưng luật là <b>số nhỏ nhất</b>, không phải ghế trống lâu nhất.", "Same chair here, but the rule is the <b>smallest number</b>, not the longest free."], { ch: sm ? bc : [], hot: K, bad: w !== answer });
    push(2, ["Hai câu hỏi, hai hàng đợi ưu tiên", "Two questions, two heaps"], ["“Đang ngồi” xếp theo giờ về: ai đã về? “Trống” xếp theo số ghế: ghế nào nhỏ nhất?", "“Seated” is ordered by leaving time: who has left? “Free” is ordered by number: which is smallest?"], { ch: Array(sm ? n : 0).fill(null), fr: [], nx: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Lúc ${A[t.i][0]}: khách ${t.i} đến`, `Time ${A[t.i][0]}: person ${t.i} arrives`], [`${t.back.length ? `Ghế ${t.back.join(", ")} vừa được trả. ` : ""}${t.nw ? `Không còn ghế nào được trả, lấy <b>ghế mới ${t.c}</b>.` : `Trống: ${t.f0.join(", ")}. Lấy <b>ghế ${t.c}</b>.`}`, `${t.back.length ? `Chair${es(t.back.length)} ${t.back.join(", ")} came back. ` : ""}${t.nw ? `No returned chair left, so take <b>new chair ${t.c}</b>.` : `Free: ${t.f0.join(", ")}. Take <b>chair ${t.c}</b>.`}`], { ch: t.ch, hot: t.i, now: A[t.i][0], fr: t.free, nx: t.nx, lines: t.i === K ? [2, 3, 4] : [2, 3, 5] })); else push(2, ["Lần lượt từng khách", "Person by person"], ["Tới khách cần tìm thì dừng.", "Stop at the target."], { ch: [], lines: [2, 3, 4, 5] });
    end([`Khách ${num(K)} ngồi ghế <b>${num(answer)}</b>.`, `Person ${numE(K)} sits on chair <b>${numE(answer)}</b>.`], ["Mỗi khách vào và ra mỗi hàng đợi một lần: <b>O(n log n)</b>.", "Each person enters and leaves each heap once: <b>O(n log n)</b>."], ["Hỏi “nhỏ nhất” trên một tập <b>luôn thay đổi</b>? Dùng hàng đợi ưu tiên.", "Need “the smallest” of a set that <b>keeps changing</b>? Use a heap."], { ch: sm ? ch : [], hot: K, lines: [4] });
    return { answer, steps, A: sm ? A : [], K, sm, rows: sm ? Math.max(...ch.concat(bc).map((v) => (v == null ? 0 : v))) + 1 : 0, answer };
  },

  draw(st, g, { A, K, sm, rows, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều khách để vẽ)", "(too many people to draw)"]); else { const n = A.length, lo = Math.min(...A.map((a) => a[0])), hi = Math.max(...A.map((a) => a[1])), x0 = 58, X = (t) => x0 + ((t - lo) / (hi - lo)) * (W - x0 - 16), R = st.raw ? n : rows, rh = 32, y0 = y + 8; const C = ["g0", "g3", "g4", "g2", "g1", "g0", "g3"]; for (let i = 0; i < R; i++) { g.text("r" + i, 28, y0 + (i + 0.5) * rh, st.raw ? [`khách ${i}`, `pers. ${i}`] : [`ghế ${i}`, `chair ${i}`], { size: 13, bold: true, c: "soft" }); g.line("h" + i, x0, y0 + (i + 1) * rh, W - 14, y0 + (i + 1) * rh, { c: "line", w: 1 }); } A.forEach(([a, b], i) => { const c = st.raw ? i : st.ch[i]; if (c == null) return; const h = st.hot === i; g.box("p" + i, (X(a) + X(b)) / 2, y0 + (c + 0.5) * rh, X(b) - X(a) - 2, rh - 8, { t: String(i), size: 14, bold: true, r: 5, c: h ? (st.bad ? "red" : "g1") : i === K ? "g1" : "g0", fill: h && !st.bad && st.done ? "solid" : "tint", on: h || (st.raw && i === K) }); }); const yb = y0 + R * rh; if (st.now != null) g.line("now", X(st.now), y0 - 4, X(st.now), yb + 2, { c: "g1", w: 2.2, dash: true, layer: 0 }); const seen = []; [...new Set(A.flat())].sort((p, q) => p - q).forEach((t) => { if (seen.length && X(t) - X(seen[seen.length - 1]) < 17) return; seen.push(t); g.text("t" + t, X(t), yb + 12, String(t), { size: 12.5, c: st.now === t ? "g1" : "soft", bold: st.now === t }); }); y = yb + 28; if (st.fr) chips("f", [[`trống: ${st.fr.length ? st.fr.join(", ") : "không"}`, `free: ${st.fr.length ? st.fr.join(", ") : "none"}`], [`ghế mới kế tiếp: ${st.nx}`, `next new: ${st.nx}`]], (v, i) => (i ? "g3" : "g2"), { size: 14, h: 27 }); }
    if (st.done) ans([`ghế ${answer}`, `chair ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
