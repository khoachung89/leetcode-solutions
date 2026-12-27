const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2032, Two Out of Three. What matters is not how often a value occurs but in which arrays. Mark one box per value and array, where marking twice changes nothing, then keep the values with two or more marks. Viewers play, pause, step or scrub, switch language, change speed and try random three arrays of 2 to 4 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 3, 2], [2, 3, 3], [3, 5]] },
    ex1: { name: ["Không số nào chung", "Nothing shared"], input: [[1, 2, 2], [4, 3, 3], [5]] },
    ex2: { name: ["Số nào cũng có ở hai mảng", "Every value in two arrays"], input: [[3, 1], [2, 3], [1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return arr(3, () => arr(r(2, 4), () => r(1, 6)));
  },
  code: [
    ["với b, mảng trong (nums1, nums2, nums3):", "for b, array in (nums1, nums2, nums3):"],
    ["    với v trong mảng:", "    for v in array:"],
    ["        đánh dấu v có mặt trong mảng b", "        mark v as present in array b"],
    ["trả về các v có từ hai dấu trở lên", "return every v with two marks or more"],
  ],

  record([A, B, C]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [A, B, C], U = [...new Set(L.flat())], M = U.map(() => [0, 0, 0]), S = [], cp = () => M.map((m) => [...m]);
    L.forEach((a, b) => a.forEach((v, j) => { const u = U.indexOf(v), again = M[u][b] === 1; M[u][b] = 1; S.push({ b, j, u, v, again, M: cp() }); }));
    const cn = M.map((m) => m[0] + m[1] + m[2]), answer = U.filter((_, i) => cn[i] >= 2), plain = []; for (let v = 1; v <= 100; v++) if (L.filter((a) => a.includes(v)).length > 1) plain.push(v); if (plain.join() !== [...answer].sort((a, b) => a - b).join()) throw new Error("recorded run differs from membership tests");
    const many = U.filter((v) => L.flat().filter((x) => x === v).length > 1), wrong = many.filter((v) => !answer.includes(v)), none = { b: -1, j: -1, u: -1, M: U.map(() => [0, 0, 0]) }, k = answer.length, w = wrong[0], wi = w === undefined ? -1 : L.findIndex((a) => a.includes(w)) + 1, ls = answer.join(", ");
    push(0, ["Số nào có mặt trong ít nhất hai mảng?", "Which numbers are in at least two arrays?"], ["Cho ba mảng. Liệt kê các số có trong <b>từ hai mảng trở lên</b>, mỗi số một lần, thứ tự nào cũng được.", "Given three arrays, list the numbers found in <b>two or more</b> of them, once each, in any order."], none);
    push(0, k ? [`Đáp án: ${ls}`, `The answer: ${ls}`] : ["Đáp án: danh sách rỗng", "The answer: an empty list"], k ? [`${k === 1 ? "Số này" : "Các số này"} được tô xanh ngọc ở mọi mảng có nó.`, `${k === 1 ? "It is" : "They are"} coloured teal in every array.`] : ["Không số nào nằm trong hai mảng khác nhau.", "No number is in two different arrays."], { ...none, show: 1 });
    push(1, ["Đếm số lần xuất hiện?", "Count the occurrences?"], w !== undefined ? [`Số <b>${w}</b> xuất hiện nhiều lần nhưng đều trong <b>nums${wi}</b>. Đếm số lần là nhận nhầm nó.`, `The number <b>${w}</b> occurs more than once, but only in <b>nums${wi}</b>. Counting occurrences would wrongly accept it.`] : ["Ở đây không sao, nhưng số bị lặp trong <b>cùng một mảng</b> sẽ bị nhận nhầm.", "It does no harm here, but a number repeated within <b>one array</b> would be wrongly accepted."], { ...none, bad: w });
    push(1, ["Hỏi: có trong những mảng nào?", "Ask instead: in which arrays?"], ["Mỗi số có <b>ba ô</b>, mỗi ô cho một mảng. Gặp thì đánh dấu; đánh dấu lần nữa <b>không đổi gì</b>.", "Each number gets <b>three boxes</b>, one per array. Mark it when met; marking again <b>changes nothing</b>."], { ...none, g: 1 });
    for (const q of S) { const c = q.M[q.u].reduce((a, x) => a + x, 0); push(2, q.again ? [`nums${q.b + 1} lại có ${q.v}: dấu đã có`, `nums${q.b + 1} has ${q.v} again: already marked`] : [`nums${q.b + 1} có ${q.v}: đánh dấu`, `nums${q.b + 1} has ${q.v}: mark it`], q.again ? [`Số ${q.v} vẫn chỉ có <b>${c}</b> dấu.`, `The number ${q.v} still has <b>${c}</b> mark${es(c)}.`] : c > 1 ? [`Số ${q.v} giờ có <b>${c}</b> dấu: ${c === 2 ? "đủ điều kiện" : "có ở cả ba mảng"}.`, `The number ${q.v} now has <b>${c}</b> marks: ${c === 2 ? "it qualifies" : "it is in all three"}.`] : [`Số ${q.v} mới có <b>1</b> dấu.`, `The number ${q.v} has <b>1</b> mark so far.`], { ...q, g: 1, lines: [0, 1, 2] }); }
    push(2, ["Lấy các số có từ hai dấu", "Keep the numbers with two marks or more"], k ? [`Giữ lại: <b>${ls}</b>.`, `Kept: <b>${ls}</b>.`] : ["Không cột nào có đủ hai dấu.", "No column has two marks."], { ...none, M: cp(), g: 1, pick: 1, lines: [3] });
    end(k ? [`${k === 1 ? "Có một số" : `Có ${k} số`}: <b>${ls}</b>.`, `${k} number${es(k)}: <b>${ls}</b>.`] : ["Không có số nào: trả về <b>danh sách rỗng</b>.", "There is none: return an <b>empty list</b>."], ["Mỗi phần tử được đọc một lần: <b>O(n)</b> với n là tổng độ dài ba mảng.", "Each element is read once: <b>O(n)</b>, where n is the total length of the three arrays."], ["Cần biết \"có trong nhóm nào\" thay vì \"bao nhiêu lần\"? Dùng <b>tập hợp</b>, hoặc <b>mặt nạ bit</b> với phép OR.", "Do you need \"in which groups\" rather than \"how many times\"? Use <b>sets</b>, or a <b>bitmask</b> with OR."], { ...none, M: cp(), g: 1, pick: 1, lines: [3] });
    return { answer, steps, L, U };
  },

  draw(st, g, { L, U, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    table("a", L.map((a) => a.map(String)), (v, i, j) => (i === st.b && j === st.j ? "g1#" : st.show || st.pick ? (answer.includes(+v) ? "g2#" : "soft") : st.bad === +v ? "red#" : st.b > i || (st.b === i && j < st.j) ? "soft" : "g0"), { side: ["nums1", "nums2", "nums3"], sw: 56, max: 44, h: 36 });
    if (st.g) { y += 12; note("h", ["mỗi số có trong mảng nào", "which arrays hold each number"], { size: 13 }); y += 2; const cn = st.M.map((m) => m[0] + m[1] + m[2]); table("m", [0, 1, 2].map((b) => U.map((_, u) => (st.M[u][b] ? "✓" : ""))), (v, i, j) => (i === st.b && j === st.u ? "g1#" : v ? (cn[j] > 1 ? "g2" : "g0") : "line"), { side: ["nums1", "nums2", "nums3"], sw: 56, max: 40, h: 30 }); const m = U.length, c = Math.min(40, (W - 64) / m), x0 = W / 2 - (m * c + 56) / 2 + 56; U.forEach((v, u) => g.box("u" + u, x0 + (u + .5) * c, y + 13, c - 3, 26, { t: String(v), size: 16, bold: true, ...look(st.pick && cn[u] > 1 ? "g2#" : cn[u] > 1 ? "g2" : "line") })); g.text("ul", x0 - 6, y + 13, ["số", "value"], { size: 13, a: "end" }); y += 34; }
    if (st.done) ans("[" + answer.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
