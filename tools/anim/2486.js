const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2486, Append Characters to String to Make Subsequence. Letters added at the end can only supply the tail of t. So match as long a beginning of t as possible inside s, always at the first chance, and append whatever is left. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["banana", "bnaanb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["coaching", "coding"] },
    ex1: { name: ["Không cần thêm gì", "Nothing to add"], input: ["abcde", "ace"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => "abcd"[r(0, 3)]).join(""), arr(r(1, 7), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["j = 0          (chữ của t đang chờ)", "j = 0          (the letter of t we are waiting for)"],
    ["với mỗi chữ c của s:", "for each letter c of s:"],
    ["    c = t[j]:   j += 1          (khớp ngay,   không để dành)", "    c = t[j]:   j += 1          (match at once,   never wait)"],
    ["trả về độ dài t − j", "return length of t − j"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = t.length, P = [], T = []; let j = 0; for (let i = 0; i < n; i++) { const hit = j < m && s[i] === t[j]; if (hit) { P.push([i, j]); j++; } T.push({ i, hit, j, full: j === m }); if (j === m) break; } const answer = m - j, sm = n <= 13 && m <= 11, tail = t.slice(j);
    push(0, ["Nối thêm chữ vào cuối s", "Append letters to the end of s"], ["Sau khi nối, phải tìm được t trong s <b>theo đúng thứ tự</b>, không cần liền nhau. Nối ít chữ nhất.", "Afterwards t must appear in s <b>in order</b>, gaps allowed. Append as few letters as possible."], {});
    push(0, answer ? [`Cần thêm ${num(answer)} chữ`, `Add ${numE(answer)} letter${es(answer)}`] : ["Không cần thêm chữ nào", "Nothing to add"], answer && tail.length <= 12 ? [`Nối thêm <b>${tail}</b>.`, `Append <b>${tail}</b>.`] : answer ? ["Phần nối thêm là đoạn cuối của t.", "The added part is the tail of t."] : ["t đã nằm sẵn trong s.", "t is already inside s."], { P, ad: true, u: n });
    push(1, ["Thử nối dần từng chữ rồi kiểm tra?", "Append one by one and recheck?"], ["Mỗi lần kiểm tra lại cả hai chuỗi: <b>O(|t| × (|s| + |t|))</b>, quá chậm.", "Each recheck reads both strings: <b>O(|t| × (|s| + |t|))</b>, too slow."], { P: [], u: -1 });
    push(2, ["Phần nối chỉ lo được đoạn cuối", "What you append covers only the tail"], ["Đoạn <b>đầu</b> của t phải có sẵn trong s. Đoạn đầu này càng dài thì nối càng ít.", "The <b>beginning</b> of t must already be in s. The longer it is, the less you add."], { P: [], u: -1, lines: [0] });
    if (sm) T.forEach((q) => push(2, q.hit ? [`${s[q.i]} đúng chữ đang chờ`, `${s[q.i]} is the letter we want`] : [`${s[q.i]} không phải ${t[q.j]}: đi tiếp`, `${s[q.i]} is not ${t[q.j]}: move on`], q.hit ? (q.full ? ["Đã khớp <b>hết t</b>, dừng ở đây.", "All of <b>t is matched</b>; stop here."] : [`Khớp ngay để chừa nhiều chữ nhất cho sau. Giờ chờ <b>${t[q.j]}</b>.`, `Match at once to leave the most letters. Now waiting for <b>${t[q.j]}</b>.`]) : [`Vẫn chờ chữ <b>${t[q.j]}</b>.`, `Still waiting for <b>${t[q.j]}</b>.`], { P: P.slice(0, q.j), u: q.i, cur: true, hit: q.hit, lines: q.hit ? [1, 2] : [1] })); else push(2, ["Đi một lượt dọc s", "One walk along s"], ["Gặp đúng chữ đang chờ thì khớp ngay.", "Match as soon as the wanted letter appears."], { lines: [1, 2] });
    end([`${num(m)} − ${num(j)} = <b>${num(answer)}</b> chữ phải nối.`, `${numE(m)} − ${numE(j)} = <b>${numE(answer)}</b> letter${es(answer)} to append.`], ["Mỗi con trỏ chỉ đi tới: <b>O(|s| + |t|)</b>.", "Each pointer only moves forward: <b>O(|s| + |t|)</b>."], ["Tìm dãy con theo thứ tự? <b>Khớp sớm nhất có thể</b> luôn đúng.", "Matching a subsequence? <b>Taking the first chance</b> is always right."], { P, ad: true, u: n, lines: [3] });
    return { answer, steps, s, t, n, m, j, sm, answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, t, n, m, j, sm, answer, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const P = st.P || [], L = n + answer, u = st.u == null ? -1 : st.u, si = P.map((p) => p[0]), tj = P.length, nxt = st.cur && !st.hit ? tj : -1; note("s", ["s", "s"], { size: 13, bold: true }); const A = cells("s", [...s, ...t.slice(j)].map((c, i) => (i < n || st.ad ? c : "")).slice(0, L), (c, i) => (i >= n ? (st.ad ? "g1!" : "~") : st.cur && i === u ? (st.hit ? "g2!" : "red!") : si.includes(i) ? "g2" : st.u != null && i <= u ? "" : st.cur ? "g0" : "g0"), { max: 36, idx: false }); const ya = A.y + A.h / 2; y += 44; const B = cells("t", [...t], (c, i) => (i < tj ? "g2" : st.ad ? "g1!" : i === nxt ? "g0!" : ""), { max: 36, idx: false }), yb = B.y - B.h / 2; P.forEach(([a, b], q) => g.line("p" + q, A.X(a), ya + 2, B.X(b), yb - 2, { c: "g2", w: st.hit && q === P.length - 1 ? 3.4 : 2.2 })); if (st.ad) for (let q = 0; q < answer; q++) g.line("q" + q, A.X(n + q), ya + 2, B.X(j + q), yb - 2, { c: "g1", w: 2.2, dash: true }); note("t", ["t", "t"], { size: 13, bold: true }); }
    if (st.done) ans([`${out} chữ`, `${outE} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
