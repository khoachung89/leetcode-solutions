const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4145, Count Subarrays With Exactly Two Equal Endpoints. A valid subarray joins one occurrence of a value to the very next one, so every number that has been seen before closes exactly one subarray. Arcs appear as the sweep moves. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 2, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 2, 1]] },
    ex1: { name: ["Không có đoạn nào", "None at all"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 4))];
  },
  code: [
    ["đếm = 0, đã gặp = {}", "count = 0, seen = {}"],
    ["với mỗi số x:", "for each number x:"],
    ["    nếu x đã gặp: đếm += 1", "    if x was seen: count += 1"],
    ["    thêm x vào đã gặp", "    add x to seen"],
    ["return đếm   # = n − số giá trị khác nhau", "return count   # = n − number of distinct values"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, prev = A.map((v, i) => A.lastIndexOf(v, i - 1)); prev[0] = -1; let answer = 0; const kinds = new Set(A).size;
    let lazy = 0; if (n < 2000) A.forEach((v, i) => { for (let j = 0; j < i; j++) if (A[j] === v) lazy++; });
    const far = A.map((v, i) => [A.indexOf(v), i]).find(([a, b]) => a < prev[b]), first = prev.findIndex((p) => p >= 0);
    push(0, ["Hai đầu bằng nhau, và chỉ hai lần", "Equal ends, and only twice"], ["Đếm các đoạn mà số đầu <b>bằng</b> số cuối, và số đó xuất hiện <b>đúng hai lần</b> trong đoạn.", "Count the subarrays whose first and last numbers are <b>equal</b>, with that number appearing <b>exactly twice</b> inside."], first > 0 ? { win: [prev[first], first] } : {});
    push(0, ["Có bao nhiêu đoạn?", "How many are there?"], [`Dãy này có <b>${n - kinds}</b> đoạn như vậy.`, `This array has <b>${n - kinds}</b> of them.`], { all: true });
    push(1, ["Cứ hai số bằng nhau là một đoạn?", "Any two equal numbers?"], far ? [`Có ${lazy} cặp số bằng nhau, nhưng cặp ở ${far[0]} và ${far[1]} thì số ${A[far[1]]} <b>còn xuất hiện ở giữa</b>, nên không được tính.`, `There are ${lazy} equal pairs, but between positions ${far[0]} and ${far[1]} the number ${A[far[1]]} <b>appears again</b>, so that pair fails.`] : ["Ở đây tình cờ đúng. Nhưng với 1 1 1, cặp ngoài cùng chứa <b>ba</b> số 1 nên không được tính.", "It happens to work here. But in 1 1 1 the outer pair holds <b>three</b> 1s and fails."], far ? { win: far, bad: true } : {});
    push(1, ["Thử mọi đoạn?", "Try every subarray?"], ["100.000 số có <b>5 tỉ</b> đoạn.", "100,000 numbers have <b>5 billion</b> subarrays."]);
    push(2, ["Chỉ nối với lần gặp gần nhất", "Join only to the latest occurrence"], ["Giữa hai đầu không được có số đó nữa. Vậy hai đầu là <b>hai lần xuất hiện liền nhau</b> của cùng một số.", "The number may not appear between the ends. So the ends are <b>two occurrences in a row</b> of the same number."], { all: true });
    A.forEach((v, i) => { const old = prev[i] >= 0; if (old) answer++; push(2, old ? [`Số ${v} đã gặp: thêm 1`, `${v} was seen: add 1`] : [`Số ${v} mới gặp lần đầu`, `${v} is new`], old ? [`Nối với số ${v} gần nhất, ở vị trí ${prev[i]}. Đã đếm được <b>${answer}</b>.`, `Join it to the latest ${v}, at position ${prev[i]}. Count so far: <b>${answer}</b>.`] : ["Chưa có số nào để nối, không thêm gì.", "There is nothing to join it to, so nothing is added."], { i, tot: answer, lines: old ? [1, 2, 3] : [1, 3] }); });
    end([`<b>${num(answer)}</b> đoạn. Cũng chính là ${num(n)} số trừ ${num(kinds)} giá trị khác nhau.`, `<b>${numE(answer)}</b> subarray${es(answer)}. That is also ${numE(n)} number${es(n)} minus ${numE(kinds)} distinct value${es(kinds)}.`], ["Một lượt đi qua với một tập hợp: <b>O(n)</b> thời gian và bộ nhớ.", "One pass with a set: <b>O(n)</b> time and memory."], ["Hãy <b>mô tả lại</b> thứ cần đếm. Mỗi số có mặt c lần cho đúng c − 1 đoạn, nên chỉ cần đếm số giá trị khác nhau.", "<b>Describe again</b> what you count. A value that appears c times gives exactly c − 1 subarrays, so counting distinct values is enough."], { all: true, lines: [4] });
    return { answer, steps, A, prev, kinds };
  },

  draw(st, g, { A, prev, kinds, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.i !== undefined, hue = (v) => "g" + [...new Set(A)].indexOf(v) % 5, room = 62; y = room;
    const c = cells("a", A, (v, i) => (run ? (i > st.i ? "-" : i === st.i || i === prev[st.i] ? hue(v) + "!" : hue(v)) : st.win ? (st.win.includes(i) ? (st.bad ? "red!" : "g2!") : A[i] === A[st.win[0]] && i > st.win[0] && i < st.win[1] ? "red" : "") : hue(v)));
    const arc = (a, b, o) => g.line("r" + a + "_" + b, c.X(a), room, c.X(b), room, { bend: Math.min(50, 14 + (b - a) * 7), w: 2.5, layer: 2, ...o });
    if (st.win) arc(st.win[0], st.win[1], { c: st.bad ? "red" : "g2", dash: st.bad }); else if (st.all || run) prev.forEach((p, i) => { if (p >= 0 && (st.all || i <= st.i)) arc(p, i, { c: hue(A[i]), w: i === st.i ? 4 : 2.5 }); });
    if (run) { note("sn", ["đã gặp", "seen"]); const seen = [...new Set(A.slice(0, st.i + 1))]; chips("s", seen, (v) => hue(v)); chips("t", [[`đã đếm ${st.tot}`, `count ${st.tot}`]], () => "g2"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
