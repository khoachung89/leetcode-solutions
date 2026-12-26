const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3866, First Unique Even Element. Appearing exactly once is a fact about the whole array, so count first, then read again in the original order and stop at the first even number with a count of one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 2, 4, 5, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 4]] },
    ex1: { name: ["Lặp ở cuối", "A repeat at the end"], input: [[8, 6, 3, 10, 6, 8]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(1, 10))];
  },
  code: [
    "freq = Counter(nums)",
    "for x in nums:",
    "    if x % 2 == 0 and freq[x] == 1:",
    "        return x",
    "return -1",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, right = A.find((v) => v % 2 === 0 && A.filter((w) => w === v).length === 1) ?? -1, fe = A.findIndex((v) => v % 2 === 0), C = new Map(), snap = () => [...C], total = A.reduce((m, v) => m.set(v, (m.get(v) || 0) + 1), new Map()), P = [];
    push(0, ["Số chẵn đầu tiên chỉ xuất hiện một lần", "The first even number that appears once"], ["Theo thứ tự trong mảng. Không có số nào như vậy thì trả về −1.", "In the order of the array. If there is none, return −1."], { i: -1, C: [] });
    push(0, right < 0 ? ["Đáp án: −1", "The answer: −1"] : [`Đáp án: ${right}`, `The answer: ${right}`], right < 0 ? ["Không số chẵn nào xuất hiện đúng một lần.", "No even number appears exactly once."] : [`<b>${right}</b> chẵn, chỉ có một lần, và đứng trước mọi số khác như vậy.`, `<b>${right}</b> is even, appears once, and comes before any other such number.`], { i: -1, C: [], win: right });
    if (fe >= 0 && A[fe] !== right) push(1, [`Thấy ${A[fe]} lần đầu, chọn luôn?`, `Seeing ${A[fe]} for the first time, take it?`], [`Vội quá: <b>${A[fe]}</b> còn xuất hiện lại ở vị trí ${A.indexOf(A[fe], fe + 1)}. Lúc mới đọc tới, ta <b>chưa thể biết</b> điều đó.`, `Too early: <b>${A[fe]}</b> shows up again at position ${A.indexOf(A[fe], fe + 1)}. On first sight we <b>cannot know</b> that yet.`], { i: -1, C: [], bad: A[fe] });
    else push(1, ["Với mỗi số, đếm lại cả mảng?", "Recount the whole array for each number?"], [`Mỗi số chẵn lại phải đọc cả ${n} ô: tới <b>O(n²)</b>.`, `Every even number rereads all ${n} cell${es(n)}: up to <b>O(n²)</b>.`], { i: -1, C: [] });
    push(1, ["Đọc mảng hai lượt", "Read the array twice"], ["Lượt một chỉ <b>đếm</b>. Lượt hai đi lại <b>theo thứ tự cũ</b> và dừng ở số chẵn đầu tiên có số đếm là 1.", "The first pass only <b>counts</b>. The second goes <b>in the same order</b> and stops at the first even number counted once."], { i: -1, C: [] });
    const few = n <= 12; if (!few) A.forEach((v) => C.set(v, (C.get(v) || 0) + 1));
    if (few) A.forEach((v, i) => { const c = (C.get(v) || 0) + 1; C.set(v, c); push(2, c === 1 ? [`Lượt 1: gặp ${v}`, `Pass 1: here is ${v}`] : [`Lượt 1: gặp lại ${v}`, `Pass 1: ${v} again`], c === 1 ? [`Số lần của ${v} là <b>1</b>.`, `The count of ${v} is <b>1</b>.`] : [`Số lần của ${v} lên <b>${c}</b>.`, `The count of ${v} rises to <b>${c}</b>.`], { i, C: snap(), pass: 1, now: v, lines: [0] }); }); else push(2, ["Lượt 1: đếm hết", "Pass 1: count everything"], [`${n} số.`, `${n} numbers.`], { i: -1, C: snap(), pass: 1, lines: [0] });
    let answer = -1;
    for (let i = 0; i < n; i++) { const v = A[i], c = C.get(v), ev = v % 2 === 0; if (ev && c === 1) { answer = v; push(2, [`Lượt 2: ${v} chẵn, đếm được 1`, `Pass 2: ${v} is even, counted once`], ["Đây là số đầu tiên đạt cả hai điều kiện. <b>Dừng</b>.", "It is the first to meet both conditions. <b>Stop</b>."], { i, C: snap(), pass: 2, now: v, win: v, P: [...P], lines: [1, 2, 3] }); break; } P.push(i); push(2, ev ? [`Lượt 2: ${v} chẵn nhưng có ${c} lần`, `Pass 2: ${v} is even but appears ${c} times`] : [`Lượt 2: ${v} lẻ, bỏ qua`, `Pass 2: ${v} is odd, skip`], ev ? ["Không phải số duy nhất. Đi tiếp.", "Not unique. Move on."] : ["Không cần xem số đếm.", "No need to look at its count."], { i, C: snap(), pass: 2, now: v, P: [...P], lines: [1, 2] }); }
    if (answer < 0) push(2, ["Hết mảng mà không có số nào đạt", "The array ends with no match"], ["Trả về <b>−1</b>.", "Return <b>−1</b>."], { i: -1, C: snap(), pass: 2, P: [...P], lines: [4] });
    if (answer !== right) throw new Error("recorded run differs from recounting");
    end(answer < 0 ? ["Không có số nào: <b>−1</b>.", "There is none: <b>−1</b>."] : [`Số cần tìm: <b>${answer}</b>.`, `The number we want: <b>${answer}</b>.`], ["Hai lượt đọc: <b>O(n)</b> thời gian. Bảng đếm tốn <b>O(n)</b> bộ nhớ.", "Two passes: <b>O(n)</b> time. The table of counts takes <b>O(n)</b> memory."], ["\"Chỉ xuất hiện một lần\" phải đọc hết mới biết: <b>đếm trước, chọn sau</b>. Cùng kiểu với bài 387.", "\"Appears once\" is known only after reading everything: <b>count first, choose later</b>. Problem 387 works the same way."], { i: -1, C: snap(), pass: 2, P: [...P], win: answer });
    return { answer, steps, A, n };
  },

  draw(st, g, { A, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const P = st.P || [], R = cells("a", A, (v, i) => (v === st.win ? "g2#" : v === st.bad ? "red!" : i === st.i ? (st.pass === 2 && P.includes(i) ? "red!" : "g1!") : P.includes(i) ? "soft-" : v % 2 ? "soft" : "g0"), { max: 50 });
    note("lg", ["xanh: chẵn, xám: lẻ", "blue: even, grey: odd"], { size: 13 });
    y += 4;
    if (st.C.length) { note("h", ["số lần xuất hiện", "how many times each appears"], { size: 13.5, bold: true }); chips("c", st.C.map(([v, c]) => `${v}: ${c}`), (t, i) => { const v = st.C[i][0]; return v === st.win ? "g2#" : v === st.now && (st.pass === 1 || v % 2 === 0) ? (st.pass === 2 ? "red!" : "g1!") : "line"; }, { min: 44 }); }
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
