const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2956, Find Common Elements Between Two Arrays. Put each array into a set, then walk the original arrays, counting every position whose value is in the other set. Viewers play, pause, step or scrub, switch language, change speed and try random two arrays of 3 to 6 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, 2, 3, 1], [2, 2, 5, 2, 3, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 2], [1, 2]] },
    ex1: { name: ["Không có số chung", "Nothing in common"], input: [[3, 4, 2, 3], [1, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => r(1, 7)), arr(r(3, 6), () => r(1, 7))];
  },
  code: [
    "s1, s2 = set(nums1), set(nums2)",
    "answer1 = sum(x in s2 for x in nums1)",
    "answer2 = sum(x in s1 for x in nums2)",
    "return [answer1, answer2]",
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pa = A.filter((v) => B.indexOf(v) >= 0).length, pb = B.filter((v) => A.indexOf(v) >= 0).length, com = [...new Set(A)].filter((v) => B.includes(v)), sa = [...new Set(A)], sb = [...new Set(B)], cs = com.slice(0, 6).join(", ") + (com.length > 6 ? "…" : "");
    push(0, ["Bao nhiêu phần tử có mặt bên kia?", "How many also appear on the other side?"], ["Đếm số <b>vị trí</b> trong nums1 có giá trị nằm trong nums2, rồi đếm chiều ngược lại.", "Count the <b>positions</b> of nums1 whose value is in nums2, then the other way round."], { w: -1 });
    push(0, [`Đáp án: [${pa}, ${pb}]`, `The answer: [${pa}, ${pb}]`], com.length ? [`Giá trị chung: ${cs}. Bên trên có <b>${pa}</b> chỗ, bên dưới có <b>${pb}</b> chỗ.`, `Shared value${es(com.length)}: ${cs}. There ${pa === 1 ? "is" : "are"} <b>${pa}</b> above and <b>${pb}</b> below.`] : ["Hai mảng không có giá trị nào chung.", "The arrays share no value at all."], { w: -1, com });
    push(1, ["Đếm số giá trị chung?", "Count the shared values?"], pa !== com.length || pb !== com.length ? [`Có ${com.length} giá trị chung, nhưng đáp án là [${pa}, ${pb}]. <b>Số lặp lại vẫn tính từng chỗ</b>.`, `${com.length} value${es(com.length)} ${com.length === 1 ? "is" : "are"} shared, but the answer is [${pa}, ${pb}]. <b>Repeats count at every position</b>.`] : ["Lần này trùng đáp án. Nhưng <b>số lặp lại vẫn tính từng chỗ</b>, nên cách này dễ thiếu.", "It matches this time. But <b>repeats count at every position</b>, so this can fall short."], { w: -1, com });
    push(1, ["Tập hợp để tra, mảng gốc để đếm", "Sets to look up, arrays to count"], [`Quét cả mảng kia cho từng số thì tốn ${A.length} × ${B.length} lần so. <b>Tập hợp</b> trả lời “có hay không” ngay.`, `Scanning the other array for each number costs ${A.length} × ${B.length} comparisons. A <b>set</b> answers “is it there?” at once.`], { w: -1 });
    push(2, ["Lập hai tập hợp", "Build the two sets"], ["Mỗi giá trị chỉ giữ một lần, vì chỉ dùng để tra.", "Each value is kept once, since the sets are only for looking up."], { w: -1, both: true, lines: [0] });
    const M = [[], []], N = [0, 0];
    [[A, B], [B, A]].forEach(([P, Q], w) => P.forEach((x, i) => { const h = Q.includes(x); M[w].push(h); if (h) N[w]++; push(2, h ? [`${x} có trong s${2 - w}: đếm ${N[w]}`, `${x} is in s${2 - w}: count ${N[w]}`] : [`${x} không có trong s${2 - w}`, `${x} is not in s${2 - w}`], h ? [P.indexOf(x) < i ? `${x} gặp lại, <b>vẫn tính thêm</b>.` : `nums${2 - w} có ${x}.`, P.indexOf(x) < i ? `${x} again, and it <b>counts again</b>.` : `nums${2 - w} contains ${x}.`] : ["Bỏ qua.", "Skip it."], { w, i, x, h, M: M.map((m) => [...m]), N: [...N], lines: [w + 1] }); }));
    const answer = [...N]; if (answer[0] !== pa || answer[1] !== pb) throw new Error("wrong counts");
    end([`<b>[${pa}, ${pb}]</b>.`, `<b>[${pa}, ${pb}]</b>.`], ["Lập tập hợp và duyệt mỗi mảng một lần: <b>O(n + m)</b> thời gian và bộ nhớ.", "Building the sets and one walk over each array: <b>O(n + m)</b> time and memory."], ["Hỏi “có trong mảng kia không?” thì dùng <b>tập hợp</b>. Đếm theo vị trí thì <b>duyệt mảng gốc</b>, đừng duyệt tập hợp.", "“Is it in the other array?” calls for a <b>set</b>. To count positions, <b>walk the original array</b>, not the set."], { w: -1, M: M.map((m) => [...m]), N: [...N], lines: [3] });
    return { answer, steps, A, B, sa, sb };
  },

  draw(st, g, { A, B, sa, sb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const max = Math.min(46, (W - 14) / Math.max(A.length, B.length)), lk = (w) => (v, i) => (st.com ? (st.com.includes(v) ? "g2#" : "g0") : st.w === w && st.i === i ? (st.h ? "g2#" : "red#") : st.M && i < st.M[w].length ? (st.M[w][i] ? "g2" : "line") : "g0");
    const lab = (k, nm, w) => note(k, st.N ? `${nm}: ${st.N[w]}` : nm, { size: 14, bold: !!st.N, c: st.N && (st.w === w || st.done) ? "g2" : undefined });
    lab("l1", "nums1", 0); cells("a", A, lk(0), { max, idx: false, h: 34 }); y += 4;
    lab("l2", "nums2", 1); cells("b", B, lk(1), { max, idx: false, h: 34 });
    const put = (k, t, S) => { y += 4; note(k + "l", t, { size: 13.5 }); chips(k, S, (v) => (v === st.x ? "g1#" : "g3"), { size: 16, min: 36 }); };
    if (st.both || st.w === 1) put("s1", ["tập hợp s1, từ nums1", "set s1, from nums1"], sa);
    if (st.both || st.w === 0) put("s2", ["tập hợp s2, từ nums2", "set s2, from nums2"], sb);
    if (st.done) ans(`[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
