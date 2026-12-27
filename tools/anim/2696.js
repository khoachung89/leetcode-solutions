const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2696, Minimum String Length After Removing Substrings. Removing AB or CD can bring a new pair together, just like matching brackets. A stack keeps the letters that survive so far, and each new letter only has to look at the top. Viewers play, pause, step or scrub, switch language, change speed and try random strings of capital letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ABFCACDB"] },
    ex1: { name: ["Lồng nhau, mất sạch", "Nested, nothing is left"], input: ["CABD"] },
    ex2: { name: ["Không có cặp nào", "No pair at all"], input: ["ACBBD"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let s = arr(r(1, 3), () => "ABCDF"[r(0, 4)]).join(""); const k = r(1, 3); for (let i = 0; i < k; i++) { const p = r(0, s.length); s = s.slice(0, p) + ["AB", "CD"][r(0, 1)] + s.slice(p); } return [s];
  },
  code: [
    "stack = []",
    "for ch in s:",
    "    if stack and stack[-1] + ch in (\"AB\", \"CD\"):",
    "        stack.pop()",
    "    else:",
    "        stack.append(ch)",
    "return len(stack)",
  ],

  record([T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = T.length, L = [...T], S = [], K = []; L.forEach((c, i) => { const t = K.at(-1), hit = t !== undefined && (L[t] + c === "AB" || L[t] + c === "CD"); S.push({ i, c, t, hit, K: [...K, i] }); if (hit) K.pop(); else K.push(i); });
    const answer = K.length; let q = T; while (/AB|CD/.test(q)) q = q.replace(/AB|CD/, ""); if (q.length !== answer) throw new Error("the stack differs from repeated removal");
    const once = T.replace(/AB|CD/g, ""), mk = new Set(); for (const m of T.matchAll(/AB|CD/g)) { mk.add(m.index); mk.add(m.index + 1); } const M = [...mk], left = K.map((i) => L[i]).join(""), le = (k) => `${k} letter${es(k)}`, none = answer === n;
    push(0, ["Xóa AB và CD, càng nhiều càng tốt", "Remove AB and CD as often as you can"], ["Sau mỗi lần xóa, hai phần còn lại <b>ghép liền</b> với nhau. Hỏi chuỗi ngắn nhất dài bao nhiêu?", "After each removal the two sides <b>close up</b>. How short can the string get?"], {});
    push(0, [`Ngắn nhất: ${answer} chữ`, `The shortest: ${le(answer)}`], none ? ["Không có AB hay CD nào, nên giữ nguyên cả chuỗi.", "There is no AB and no CD, so the whole string stays."] : answer ? [`Cuối cùng chỉ còn "<b>${left}</b>".`, `In the end only "<b>${left}</b>" is left.`] : ["Mọi chữ đều bị xóa hết.", "Every letter disappears."], { keep: [...K] });
    push(1, ["Quét một lượt rồi dừng?", "Sweep once and stop?"], none ? ["Ở đây không có gì để xóa. Nhưng nói chung, xóa xong có thể sinh ra <b>cặp mới</b>, một lượt là không đủ.", "Here there is nothing to remove. In general, though, a removal can create a <b>new pair</b>, so one sweep is not enough."] : once.length !== answer ? [`Một lượt để lại "<b>${once}</b>", dài ${once.length}. Nhưng hai chữ vừa ghép liền lại tạo ra <b>cặp mới</b>.`, `One sweep leaves "<b>${once}</b>", ${le(once.length)}. But letters that just met form a <b>new pair</b>.`] : ["Lần này một lượt là đủ, nhưng nói chung xóa xong có thể sinh ra <b>cặp mới</b>.", "This time one sweep is enough, but in general a removal can create a <b>new pair</b>."], { M, once: 1 });
    push(1, ["Quét đi quét lại thì chậm", "Sweeping again and again is slow"], ["Dựng lại chuỗi sau mỗi lần xóa tốn <b>O(n²)</b>. Chữ mới chỉ có thể ghép với chữ <b>gần nhất còn sót lại</b>, nên hãy để các chữ đó trong một <b>ngăn xếp</b>.", "Rebuilding the string after each removal costs <b>O(n²)</b>. A new letter can only pair with the <b>nearest survivor</b>, so keep the survivors on a <b>stack</b>."], {});
    push(2, ["Ngăn xếp đang rỗng", "The stack is empty"], ["Đọc từng chữ từ trái sang phải.", "Read the letters from left to right."], { stk: [], i: -1, lines: [0] });
    S.forEach((s) => push(2, s.hit ? [`${L[s.t]}${s.c}: xóa cả hai`, `${L[s.t]}${s.c}: remove both`] : [`${s.c}: đặt lên ngăn xếp`, `${s.c}: goes on the stack`], s.hit ? [`Đỉnh là ${L[s.t]}, gặp ${s.c} thành một cặp. Lấy ${L[s.t]} ra, ${s.c} cũng không vào.`, `The top is ${L[s.t]}, and with ${s.c} it makes a pair. Pop ${L[s.t]}, and ${s.c} never goes in.`] : s.t === undefined ? ["Ngăn xếp rỗng, không có gì để ghép.", "The stack is empty, so there is nothing to pair with."] : [`Đỉnh là ${L[s.t]}: ${L[s.t]}${s.c} không phải AB hay CD.`, `The top is ${L[s.t]}: ${L[s.t]}${s.c} is neither AB nor CD.`], { stk: s.K, i: s.i, hit: s.hit ? 1 : 0, lines: s.hit ? [1, 2, 3] : [1, 2, 4, 5] }));
    push(2, [`Đọc hết: còn ${answer} chữ`, `All read: ${le(answer)} left`], [answer ? `Trong ngăn xếp là "${left}", không còn cặp nào.` : "Ngăn xếp rỗng.", answer ? `The stack holds "${left}", with no pair in it.` : "The stack is empty."], { stk: [...K], i: n, fin: 1, lines: [6] });
    end([`Độ dài ngắn nhất: <b>${answer}</b>.`, `The shortest length: <b>${answer}</b>.`], ["Mỗi chữ vào và ra ngăn xếp nhiều nhất một lần: <b>O(n)</b> thời gian và bộ nhớ.", "Each letter goes on and off the stack at most once: <b>O(n)</b> time and memory."], ["Phần tử mới triệt tiêu phần tử <b>gần nhất còn sót lại</b>? Dùng <b>ngăn xếp</b>, như ghép ngoặc ở bài 20.", "Does a new item cancel the <b>nearest survivor</b>? Use a <b>stack</b>, as with the brackets in problem 20."], { stk: [...K], i: n, fin: 1 });
    return { answer, steps, L, n, once };
  },

  draw(st, g, { L, n, once, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = cells("a", L, (v, i) => (st.keep ? (st.keep.includes(i) ? "g2#" : "red~") : st.M ? (st.M.includes(i) ? "red~" : "g0") : i === st.i ? (st.hit ? "red#" : "g1#") : st.stk && i < st.i ? "line-" : "g0"), { max: 46, h: 36, idx: false });
    if (st.once) { y += 4; note("o1", ["sau một lượt", "after one sweep"], { size: 13.5, bold: true }); const o = [...once], bad = (i) => ["AB", "CD"].includes(o[i] + o[i + 1]) || ["AB", "CD"].includes(o[i - 1] + o[i]); if (o.length) cells("o", o, (v, i) => (bad(i) ? "red#" : "g0"), { max: 46, h: 36, idx: false }); }
    if (st.stk) { y += 4; note("sl", ["ngăn xếp (đỉnh ở bên phải)", "stack (the top is on the right)"], { size: 13.5, bold: true }); const at = y + 22, m = st.stk.length, x0 = R.X(0); g.line("fl", x0 - R.c / 2, at + 24, x0 + (n - .5) * R.c, at + 24, { c: "line", w: 3 }); g.line("fw", x0 - R.c / 2, at - 20, x0 - R.c / 2, at + 24, { c: "line", w: 3 }); st.stk.forEach((q, d) => { const gone = st.hit && d >= m - 2; g.box("k" + q, x0 + d * R.c, at, R.c - (R.c > 24 ? 8 : 5), 34, { t: L[q], size: Math.min(18, R.c * .5), bold: true, r: 6, c: gone ? "red" : st.fin ? "g2" : q === st.i ? "g1" : "g0", fill: st.fin ? "solid" : "tint", ink: st.fin ? undefined : "ink", dash: gone, from: [R.X(q), R.y] }); }); y = at + 34; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
