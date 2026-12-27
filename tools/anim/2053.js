const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2053, Kth Distinct String in an Array. Whether a string is unique depends on the whole array, so count everything first and only then walk the original array and count off the strings seen exactly once. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 7 short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["d", "b", "c", "b", "c", "a"], 2] },
    ex1: { name: ["Không đủ k chuỗi", "Fewer than k"], input: [["a", "b", "a"], 3] },
    ex2: { name: ["Chuỗi dài hơn", "Longer strings"], input: [["ab", "ba", "ab", "c", "cc"], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const P = ["a", "b", "c", "d", "ab", "ba"], n = r(5, 7); return [arr(n, () => P[r(0, 5)]), r(1, 3)];
  },
  code: [
    ["đếm số lần xuất hiện của từng chuỗi", "count how often each string occurs"],
    ["với s trong arr, theo thứ tự gốc:", "for s in arr, in the original order:"],
    ["    nếu số lần[s] == 1:", "    if count[s] == 1:"],
    ["        k −= 1", "        k −= 1"],
    ["        nếu k == 0: trả về s", "        if k == 0: return s"],
    ["trả về \"\"", "return \"\""],
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, U = [...new Set(A)], cnt = {}, S = [], one = A.filter((v) => A.indexOf(v) === A.lastIndexOf(v)), answer = one[k - 1] ?? "", at = answer === "" ? -1 : A.indexOf(answer), C = [];
    for (const v of A) { cnt[v] = (cnt[v] || 0) + 1; C.push({ ...cnt }); } let left = k, got = ""; const pick = []; for (let i = 0; i < n; i++) { const u = cnt[A[i]] === 1; if (u) { left--; pick.push(i); } S.push({ i, u, left, pick: [...pick] }); if (u && !left) { got = A[i]; break; } }
    if (got !== answer) throw new Error("recorded run differs from the plain count");
    const nv = U[k - 1] ?? "", all = cnt, show = (x) => (x === "" ? '""' : `"${x}"`), N = one.length, none = { i: -1, cnt: {}, pick: [], left: k };
    push(0, [`Chuỗi thứ ${k} trong số chỉ xuất hiện một lần`, `Number ${k} among the strings that occur once`], [`Bỏ mọi chuỗi bị lặp lại, giữ thứ tự gốc, rồi lấy chuỗi thứ <b>${k}</b>. Không đủ thì trả về chuỗi rỗng.`, `Drop every string that repeats, keep the original order, and take number <b>${k}</b>. If there are too few, return an empty string.`], none);
    push(0, [`Đáp án: ${show(answer)}`, `The answer: ${show(answer)}`], N ? [`Chỉ xuất hiện một lần: <b>${one.map(show).join(", ")}</b>.${answer === "" ? ` Mới có ${N}, chưa đủ ${k}.` : ""}`, `Occurring once: <b>${one.map(show).join(", ")}</b>.${answer === "" ? ` That is ${N}, short of ${k}.` : ""}`] : ["Chuỗi nào cũng bị lặp lại.", "Every string repeats."], { ...none, show: A.map((v, i) => i).filter((i) => cnt[A[i]] === 1), at });
    push(1, ["Vừa đọc vừa đếm luôn?", "Count them off while reading?"], nv === answer ? ["Lần đầu gặp một chuỗi thì trông nó như duy nhất. Ở đây may mà vẫn đúng, nhưng nó có thể <b>lặp lại về sau</b>.", "A string looks unique when first met. Here it happens to work, but it may <b>repeat later</b>."] : [`Cứ gặp chuỗi mới là đếm thì chuỗi thứ ${k} là <b>${show(nv)}</b>. Sai: ${show(nv)} còn <b>lặp lại về sau</b>.`, `Counting every new string makes number ${k} <b>${show(nv)}</b>. Wrong: ${show(nv)} <b>repeats later</b>.`], { ...none, bad: nv === answer ? null : nv });
    push(1, ["Phải biết cả mảng rồi mới kết luận", "Know the whole array before judging"], ["Lượt 1: đếm số lần của từng chuỗi. Lượt 2: đi lại <b>mảng gốc</b>, chỉ tính chuỗi có số lần bằng <b>1</b>.", "Pass 1: count each string. Pass 2: walk the <b>original array</b> again and use only strings whose count is <b>1</b>."], none);
    A.forEach((v, i) => push(2, [`Lượt 1: đếm ${show(v)}, được ${C[i][v]}`, `Pass 1: ${show(v)}, count ${C[i][v]}`], C[i][v] === 1 ? ["Mới gặp lần đầu, <b>chưa</b> kết luận được gì.", "Met for the first time, so <b>nothing</b> can be said yet."] : ["Đã lặp lại: chuỗi này bị loại.", "It repeats: this string is out."], { ...none, i, cnt: C[i], g: 1, lines: [0] }));
    for (const q of S) push(2, q.u ? (q.left ? [`Lượt 2: ${show(A[q.i])} có một lần, còn cần ${q.left}`, `Pass 2: ${show(A[q.i])} occurs once, ${q.left} to go`] : [`Lượt 2: ${show(A[q.i])} là chuỗi thứ ${k}`, `Pass 2: ${show(A[q.i])} is number ${k}`]) : [`Lượt 2: ${show(A[q.i])} có ${all[A[q.i]]} lần, bỏ qua`, `Pass 2: ${show(A[q.i])} occurs ${all[A[q.i]]} times, skip`], q.u ? (q.left ? [`k giảm còn <b>${q.left}</b>.`, `k drops to <b>${q.left}</b>.`] : ["k về <b>0</b>: dừng và trả về chuỗi này.", "k reaches <b>0</b>: stop and return this string."]) : [`k vẫn là ${q.left}.`, `k stays at ${q.left}.`], { ...q, cnt: all, g: 2, lines: q.u ? (q.left ? [1, 2, 3] : [1, 2, 3, 4]) : [1, 2] });
    end(answer === "" ? [`Chỉ có ${N} chuỗi xuất hiện một lần, chưa đủ ${k}: trả về <b>chuỗi rỗng</b>.`, `Only ${N} string${es(N)} occur${N === 1 ? "s" : ""} once, short of ${k}: return an <b>empty string</b>.`] : [`Chuỗi thứ ${k}: <b>${show(answer)}</b>.`, `Number ${k}: <b>${show(answer)}</b>.`], ["Hai lượt đi qua mảng: <b>O(n)</b> thời gian, O(n) bộ nhớ cho bảng đếm.", "Two passes over the array: <b>O(n)</b> time, O(n) memory for the counts."], ["Câu hỏi phụ thuộc <b>cả mảng</b>? Đếm trước, duyệt sau. Họ hàng: 387, tìm ký tự duy nhất đầu tiên.", "Does the question depend on the <b>whole array</b>? Count first, walk after. A relative: 387, the first unique character."], { i: -1, cnt: all, pick, left, at, g: 2, lines: answer === "" ? [5] : [4] });
    return { answer, steps, A, U, k };
  },

  draw(st, g, { A, U, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("a", A, (v, i) => (st.show ? (i === st.at ? "g2#" : st.show.includes(i) ? "g2" : "soft-") : st.done && i === st.at ? "g2#" : i === st.i ? "g1#" : st.bad && v === st.bad ? "red" : st.pick.includes(i) ? "g2" : st.g === 2 && st.cnt[v] > 1 ? "soft" : "g0"), { max: 50 });
    if (st.g) { y += 4; note("h", ["số lần xuất hiện", "how often each occurs"], { size: 13 }); chips("c", U.map((u) => (st.cnt[u] ? `${u} × ${st.cnt[u]}` : u)), (v, i) => { const c = st.cnt[U[i]] || 0, on = st.i >= 0 && A[st.i] === U[i] ? "!" : ""; return (c > 1 ? "red" : c === 1 ? (st.g === 2 ? "g2" : "g0") : "line~") + on; }, { min: 62 }); if (st.g === 2 && !st.done) note("k", [`còn cần: ${st.left}`, `still to find: ${st.left}`], { size: 16, bold: true, c: "g2" }); }
    if (st.done) ans(answer === "" ? '""' : `"${answer}"`);
    g.text("floor", 0, y, "");
  },
};
