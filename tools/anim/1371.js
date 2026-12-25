const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1371, Find the Longest Substring Containing Vowels in Even Counts. Keep only odd or even for the five vowels. If two places show the same five switches, every vowel between them occurs an even number of times. So remember where each state was first seen. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["obeacbaex"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["leetcodeisgreat"] },
    ex1: { name: ["Không có nguyên âm", "No vowels at all"], input: ["bcbcbc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 12), () => "aeioubc"[r(0, 6)]).join("")];
  },
  code: [
    ["trạng thái = 5 công tắc a e i o u,     đều tắt (chẵn)", "state = 5 switches a e i o u,     all off (even)"],
    ["lầnĐầu[đều tắt] = 0", "first[all off] = 0"],
    ["đọc tới chữ thứ i:     nếu là nguyên âm thì lật công tắc của nó", "read letter number i:     if a vowel, flip its switch"],
    ["    trạng thái mới lạ:     lầnĐầu[trạng thái] = i", "    state never seen:     first[state] = i"],
    ["    đã gặp:     dài nhất = max(dài nhất, i − lầnĐầu[trạng thái])", "    seen before:     best = max(best, i − first[state])"],
    ["trả về dài nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = "aeiou", n = s.length, Fm = new Map([["", 0]]), T = [], on = new Set(); let answer = 0, bs = 0; for (let i = 1; i <= n; i++) { const c = s[i - 1], v = V.includes(c); if (v) { if (on.has(c)) on.delete(c); else on.add(c); } const q = [...V].filter((x) => on.has(x)).join(""); let j = null; if (Fm.has(q)) { j = Fm.get(q); if (i - j > answer) { answer = i - j; bs = j; } } else Fm.set(q, i); if (n <= 17) T.push({ i, c, v, q, j, b: answer, bs, M: [...Fm] }); } const sm = n <= 17, cnt = {}; for (const c of s) if (V.includes(c)) cnt[c] = (cnt[c] || 0) + 1; const od = Object.keys(cnt).filter((c) => cnt[c] % 2), nm = (q) => (q ? [q.split("").join(", "), q.split("").join(", ")] : ["không có", "none"]);
    push(0, ["Đoạn dài nhất mà nguyên âm nào cũng chẵn", "Longest stretch with every vowel even"], ["Tìm đoạn liền nhau dài nhất trong đó <b>a, e, i, o, u</b> mỗi chữ xuất hiện một số <b>chẵn</b> lần. Không xuất hiện cũng là chẵn.", "Find the longest run in which each of <b>a, e, i, o, u</b> occurs an <b>even</b> number of times. Zero times is even too."], { k: 0 });
    push(0, [`Dài nhất ${num(answer)}`, `${numE(answer)} at best`], answer && sm ? [`Đoạn <b>${s.slice(bs, bs + answer)}</b>.`, `The run <b>${s.slice(bs, bs + answer)}</b>.`] : answer ? ["Có một đoạn như vậy.", "There is such a run."] : ["Không có đoạn nào.", "There is no such run."], { k: 0, rg: answer ? [bs, bs + answer] : null });
    push(1, ["Đếm nguyên âm trong mọi đoạn?", "Count the vowels of every run?"], ["Chuỗi có thể dài <b>500.000 chữ</b>, tức hơn trăm tỉ đoạn. Không thể thử hết.", "The string may have <b>500,000 letters</b>, over a hundred billion runs. Far too many."], { k: 0 });
    push(2, ["Mỗi nguyên âm là một công tắc", "Each vowel is a switch"], ["Không cần đếm, chỉ cần <b>chẵn hay lẻ</b>: gặp nguyên âm nào thì lật công tắc đó. Hai chỗ có <b>cùng trạng thái</b> thì đoạn ở giữa có mọi nguyên âm chẵn.", "No counts needed, only <b>odd or even</b>: each vowel flips its switch. Two places with the <b>same state</b> have only even vowels between them."], { k: 0, q: "", M: [["", 0]], lines: [0, 1] });
    if (sm) T.forEach((t) => { const N = nm(t.q); push(2, t.j == null ? [`${t.c}: trạng thái mới`, `${t.c}: a new state`] : [`${t.c}: gặp lại, dài ${t.i - t.j}`, `${t.c}: seen before, length ${t.i - t.j}`], t.j == null ? [`Đang lẻ: <b>${N[0]}</b>. Ghi lại lần đầu ở vị trí ${t.i}.`, `Odd now: <b>${N[1]}</b>. Note its first place, ${t.i}.`] : [`${t.v ? "" : "Phụ âm không đổi gì. "}Đang lẻ: <b>${N[0]}</b>, giống hệt lúc ở vị trí ${t.j}. Đoạn từ đó tới đây: ${t.i} − ${t.j} = <b>${t.i - t.j}</b>.`, `${t.v ? "" : "A consonant changes nothing. "}Odd now: <b>${N[1]}</b>, just as at place ${t.j}. The run since then: ${t.i} − ${t.j} = <b>${t.i - t.j}</b>.`], { k: t.i, q: t.q, M: t.M, fl: t.v ? t.c : "", rg: t.j == null ? null : [t.j, t.i], hit: t.q, b: t.b, lines: t.j == null ? [2, 3] : [2, 4] }); }); else push(2, ["Đọc một lượt", "Read once"], ["Chỉ có 32 trạng thái khác nhau.", "There are only 32 different states."], { k: 0, lines: [2, 3, 4] });
    end([`<b>${num(answer)}</b>.`, `<b>${numE(answer)}</b>.`], ["Một lượt đọc, bảng 32 ô: <b>O(n)</b>.", "One pass, a table of 32 cells: <b>O(n)</b>."], ["Hỏi chẵn lẻ của một đoạn? So <b>trạng thái ở hai đầu</b>.", "Odd or even within a run? Compare the <b>states at both ends</b>."], { k: n, rg: answer ? [bs, bs + answer] : null, lines: [5] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const V = "aeiou", u = Math.min(38, (W - 12) / n), x0 = W / 2 - (n * u) / 2, yy = y + 18; [...s].forEach((c, i) => { const v = V.includes(c), ir = st.rg && i >= st.rg[0] && i < st.rg[1], cur = i === st.k - 1 && !st.done && st.k; g.box("s" + i, x0 + (i + 0.5) * u, yy, u - 3, 32, { t: c, size: u < 24 ? 15 : 17, bold: v, r: 6, c: ir ? "g2" : cur ? "g1" : v ? "g3" : "line", fill: ir || v || cur ? "tint" : "pane", on: !!cur }); }); y = yy + 24; if (st.rg) g.line("rg", x0 + st.rg[0] * u + 3, y, x0 + st.rg[1] * u - 3, y, { c: "g2", w: 4 }); y += 14; if (st.q != null) { const w = 42, xs = W / 2 - 2.5 * w; [...V].forEach((c, i) => { const o = st.q.includes(c); g.box("v" + i, xs + (i + 0.5) * w, y + 18, w - 8, 34, { t: c, size: 17, bold: true, r: 17, c: o ? "g1" : "line", fill: o ? "tint" : "pane", on: st.fl === c }); }); y += 44; note("lg", ["sáng = đang lẻ", "lit = odd so far"], { size: 13 }); chips("m", st.M.map(([q, p]) => (q || g.t(["không", "none"])) + ": " + p), (v, i) => (st.M[i][0] === st.hit ? (st.rg ? "g2!" : "g1!") : "g0"), { size: 14, h: 26 }); if (st.b != null) chips("b", [g.t(["dài nhất: ", "best: "]) + st.b], () => "g2", { size: 14.5, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
