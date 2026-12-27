const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2511, Maximum Enemy Forts That Can Be Captured. A march is a run of zeros with 1 at one end and −1 at the other, so it is enough to compare each non-zero cell with the previous non-zero cell. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 5 to 11 cells.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, -1, 0, 1, 0, 0, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 0, -1, 0, 0, 0, 0, 1]] },
    ex1: { name: ["Không chiếm được gì", "Nothing to capture"], input: [[0, 0, 1, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => [0, 0, 0, 1, -1][r(0, 4)])];
  },
  code: [
    "best, last = 0, -1",
    "for i, f in enumerate(forts):",
    "    if f != 0:",
    "        if last >= 0 and forts[last] == -f:",
    "            best = max(best, i - last - 1)",
    "        last = i",
    "return best",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length; let plain = 0, span = null, zr = 0, zs = null, run = 0;
    for (let i = 0; i < n; i++) if (A[i] === 1) for (const d of [-1, 1]) { let j = i + d; while (j >= 0 && j < n && A[j] === 0) j += d; if (j >= 0 && j < n && A[j] === -1 && Math.abs(j - i) - 1 > plain) { plain = Math.abs(j - i) - 1; span = [Math.min(i, j), Math.max(i, j)]; } }
    for (let i = 0; i < n; i++) { run = A[i] ? 0 : run + 1; if (run > zr) { zr = run; zs = [i - run, i + 1]; } }
    let answer = 0, last = -1; const S = [], m = (v) => String(v).replace("-", "−");
    A.forEach((f, i) => { if (!f) return; const L = last, ok = L >= 0 && A[L] === -f, c = i - L - 1, up = ok && c > answer; if (up) answer = c; S.push({ i, f, L, ok, c, up, best: answer }); last = i; });
    if (answer !== plain) throw new Error("recorded run differs from marching from each fort");
    const fin = { win: span }, badEnd = zs ? [zs[0] < 0 ? null : A[zs[0]], zs[1] >= n ? null : A[zs[1]]] : null;
    push(0, ["Quân đi từ 1 tới −1, băng qua các số 0", "March from a 1 to a −1 across zeros"], ["<b>1</b> là pháo đài của ta, <b>−1</b> là ô trống, <b>0</b> là pháo đài địch. Đi một mạch, băng qua ô địch nào thì chiếm ô đó.", "<b>1</b> is our fort, <b>−1</b> is an empty place, <b>0</b> is an enemy fort. One march captures every enemy fort it crosses."], {});
    push(0, [`Chiếm được nhiều nhất: ${answer}`, `The most captured: ${answer}`], answer ? [`Đi giữa vị trí ${span[0]} và ${span[1]}, băng qua ${answer} pháo đài địch.`, `Between positions ${span[0]} and ${span[1]}, crossing ${answer} enemy fort${es(answer)}.`] : ["Không có cuộc hành quân nào băng qua được ô địch.", "No march crosses any enemy fort."], fin);
    push(1, zr > answer ? [`Đoạn 0 dài nhất có ${zr} ô, nhưng không đi được`, `The longest run of zeros has ${zr}, but no march fits`] : ["Lấy đoạn 0 dài nhất là chưa đủ", "The longest run of zeros is not enough"], zr > answer ? (badEnd[0] !== null && badEnd[1] !== null ? [`Hai đầu đều là <b>${m(badEnd[0])}</b>. Phải đi từ 1 tới −1, nên hai đầu phải <b>khác nhau</b>.`, `Both ends are <b>${m(badEnd[0])}</b>. A march goes from 1 to −1, so the ends must be <b>different</b>.`] : ["Đoạn này chạm <b>mép mảng</b>, thiếu một đầu nên không có cuộc hành quân nào.", "This run touches the <b>edge of the array</b>. With one end missing, no march fits."]) : ["Còn phải xem <b>hai đầu</b>: một đầu là 1, đầu kia là −1.", "The <b>two ends</b> matter as well: one must be 1, the other −1."], zr > answer ? { bad: zs } : {});
    push(1, ["Chỉ cần nhìn các ô khác 0 liên tiếp nhau", "Only look at neighbouring non-zero cells"], ["Đi từ từng số 1 sang hai phía có thể tốn <b>O(n²)</b>. Thay vào đó, so mỗi ô khác 0 với <b>ô khác 0 ngay trước nó</b>.", "Walking both ways from every 1 can take <b>O(n²)</b>. Instead, compare each non-zero cell with the <b>previous non-zero cell</b>."], { nz: true });
    push(2, ["Nhớ vị trí ô khác 0 gần nhất: last", "Remember the last non-zero cell: last"], ["Lúc đầu chưa có ô nào, last = −1. Gặp số 0 thì đi tiếp.", "At first there is none, last = −1. Zeros are passed over."], { best: 0, lines: [0] });
    if (!S.length) push(2, ["Cả mảng toàn số 0", "The whole array is zeros"], ["Không có quân ta, cũng không có ô trống.", "There is no fort of ours and no empty place."], { best: 0, lines: [1, 2] });
    for (const q of S) push(2, q.L < 0 ? [`Vị trí ${q.i}: ô khác 0 đầu tiên`, `Position ${q.i}: the first non-zero cell`] : q.ok ? [`${m(A[q.L])} và ${m(q.f)} khác nhau: chiếm ${q.c}`, `${m(A[q.L])} and ${m(q.f)} differ: capture ${q.c}`] : [`Hai đầu cùng là ${m(q.f)}: không đi được`, `Both ends are ${m(q.f)}: no march`], q.L < 0 ? ["Chưa có gì phía trước để ghép. Ghi nhớ nó.", "Nothing before it to pair with. Remember it."] : q.ok ? [`${q.i} − ${q.L} − 1 = ${q.c} ô địch ở giữa. ` + (q.up ? `Nhiều nhất tới giờ: <b>${q.best}</b>.` : `Không hơn ${q.best}.`), `${q.i} − ${q.L} − 1 = ${q.c} enemy fort${es(q.c)} between. ` + (q.up ? `The most so far: <b>${q.best}</b>.` : `Not more than ${q.best}.`)] : [`Bỏ qua, rồi chuyển last tới vị trí ${q.i}.`, `Skip it, then move last to position ${q.i}.`], { i: q.i, L: q.L, ok: q.ok, best: q.best, lines: q.L < 0 || !q.ok ? [2, 3, 5] : [2, 3, 4, 5] });
    end(answer ? [`Nhiều nhất <b>${answer}</b> pháo đài địch.`, `The most in one march: <b>${answer}</b> enemy fort${es(answer)}.`] : ["Không chiếm được ô nào: <b>0</b>.", "Nothing can be captured: <b>0</b>."], ["Đi một lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass: <b>O(n)</b> time, O(1) memory."], ["Đoạn hợp lệ do <b>hai đầu</b> quyết định? Chỉ cần nhớ mốc gần nhất. Bài họ hàng: 849, 868.", "Is a stretch decided by its <b>two ends</b>? Just remember the last marker. Related: 849, 868."], { ...fin, lines: [6] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), sp = st.win || st.bad || (st.i >= 0 && st.L >= 0 ? [st.L, st.i] : null), sc = st.bad || (!st.win && !st.ok) ? "red" : st.win ? "g2" : "g1";
    y += 4; const C = cells("a", A.map(m), (_, i) => { const v = A[i], inn = sp && i > sp[0] && i < sp[1]; if (inn) return sc === "red" ? "red" : sc + "#"; if (sp && (i === sp[0] || i === sp[1])) return v === 1 ? "g0#!" : "g3#!"; if (i === st.i) return v === 1 ? "g0#!" : "g3#!"; return v === 1 ? "g0" : v === -1 ? "g3" : st.nz ? "line-" : "line"; }, { max: 48, h: 40 });
    if (st.i >= 0) { g.text("pi", C.X(st.i), y + 6, "i", { size: 14, bold: true, c: "g1" }); if (st.L >= 0) g.text("pl", C.X(st.L), y + 6, "last", { size: 13, bold: true, c: "ink" }); }
    y += 20;
    note("lg", ["1: của ta, −1: ô trống, 0: địch", "1: ours, −1: empty, 0: enemy"], { size: 13 });
    if (st.best !== undefined) note("bs", [`nhiều nhất tới giờ: ${st.best}`, `most so far: ${st.best}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
