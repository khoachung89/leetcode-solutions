const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2670, Find the Distinct Difference Array. A set of the values seen so far only grows. Sweep from the right to store how many distinct values each suffix has, then sweep from the left with a set for the prefix and subtract. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 2, 3, 4, 2]] },
    ex1: { name: ["Mọi số giống nhau", "All the same number"], input: [[1, 1, 1]] },
    ex2: { name: ["Mọi số khác nhau", "All different"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 5))];
  },
  code: [
    "seen = set()",
    "for i in range(n - 1, -1, -1):",
    "    seen.add(nums[i])",
    "    suffix[i] = len(seen)",
    "seen = set()",
    "for i, x in enumerate(nums):",
    "    seen.add(x)",
    "    ans.append(len(seen) - suffix[i + 1])",
    "return ans",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sf = Array(n + 1).fill(0), pf = [], S = [], Q = []; let see = new Set(); for (let i = n - 1; i >= 0; i--) { const nw = !see.has(A[i]); see.add(A[i]); sf[i] = see.size; S.push({ i, nw, set: [...see] }); }
    see = new Set(); const answer = A.map((x, i) => { const nw = !see.has(x); see.add(x); pf[i] = see.size; Q.push({ i, nw, set: [...see] }); return see.size - sf[i + 1]; });
    A.forEach((_, i) => { if (new Set(A.slice(0, i + 1)).size - new Set(A.slice(i + 1)).size !== answer[i]) throw new Error("differs from building both sets afresh"); });
    const m = (x) => String(x).replace("-", "−"), plain = A.map((_, i) => i + 1 - (n - 1 - i)), w = plain.findIndex((v, i) => v !== answer[i]), dv = (k) => `${k} distinct value${es(k)}`, md = Math.min(n - 1, 1), E0 = { sf: n + 1, a: 0 }, cv = answer.map(m), F = { sf: 0, a: n };
    push(0, ["Khác nhau bên trái trừ khác nhau bên phải", "Distinct on the left minus distinct on the right"], ["Tại mỗi vị trí i: số giá trị <b>khác nhau</b> từ đầu tới i, trừ đi số giá trị <b>khác nhau</b> ở sau i.", "At each i: how many <b>distinct</b> values there are from the start up to i, minus how many <b>distinct</b> ones come after i."], { ...E0 });
    push(0, ["Đáp án của ví dụ", "The answer for this example"], [`Tại i = ${md}: bên trái ${pf[md]} giá trị, bên phải ${sf[md + 1]}, nên ${pf[md]} − ${sf[md + 1]} = <b>${cv[md]}</b>.`, `At i = ${md}: ${pf[md]} on the left, ${sf[md + 1]} on the right, so ${pf[md]} − ${sf[md + 1]} = <b>${cv[md]}</b>.`], { ...F, only: 1, now: md, split: md });
    push(1, ["Bẫy: đếm số ô thay vì số giá trị", "The trap: counting cells, not values"], w >= 0 ? [`Tại i = ${w}, đếm ô thì được ${w + 1} − ${n - 1 - w} = <b>${m(plain[w])}</b>, còn đáp án đúng là <b>${cv[w]}</b>. Số lặp lại chỉ tính một lần.`, `At i = ${w}, counting cells gives ${w + 1} − ${n - 1 - w} = <b>${m(plain[w])}</b>, but the right answer is <b>${cv[w]}</b>. A repeated number counts once.`] : ["Ở đây không số nào lặp lại nên đếm ô cũng đúng. Có số lặp là sai ngay, vì mỗi giá trị chỉ tính <b>một lần</b>.", "No number repeats here, so counting cells works. With a repeat it fails, because each value counts only <b>once</b>."], { ...E0, split: Math.max(0, w) });
    push(1, ["Dựng lại hai tập ở mỗi vị trí?", "Build both sets again at each place?"], ["Tốn <b>O(n²)</b>. Đi về một phía thì tập chỉ <b>lớn thêm</b>, nên một lượt từ phải và một lượt từ trái là đủ.", "That is <b>O(n²)</b>. Moving one way, the set only <b>grows</b>, so one sweep from the right and one from the left will do."], { ...E0 });
    push(2, ["Lượt 1: đi từ phải sang trái", "Sweep 1: from right to left"], ["Hàng “sau” ghi số giá trị khác nhau từ ô đó tới cuối. Quá cuối mảng thì không có gì: <b>0</b>.", "The “suffix” row holds the distinct values from that cell to the end. Past the end there is nothing: <b>0</b>."], { sf: n, a: 0, set: [], lines: [0] });
    S.forEach((s) => push(2, s.nw ? [`${A[s.i]} là giá trị mới`, `${A[s.i]} is a new value`] : [`${A[s.i]} đã có trong tập`, `${A[s.i]} is already in the set`], [`suffix[${s.i}] = <b>${sf[s.i]}</b>.`, `suffix[${s.i}] = <b>${sf[s.i]}</b>.`], { sf: s.i, a: 0, now: s.i, row: 1, set: s.set, lines: [1, 2, 3] }));
    push(2, ["Lượt 2: đi từ trái sang phải", "Sweep 2: from left to right"], ["Làm rỗng tập. Lần này tập chứa các giá trị <b>từ đầu mảng</b>.", "Empty the set. Now it collects the values <b>from the start</b>."], { sf: 0, a: 0, set: [], lines: [4] });
    Q.forEach((s) => push(2, [`i = ${s.i}: ${pf[s.i]} − ${sf[s.i + 1]} = ${cv[s.i]}`, `i = ${s.i}: ${pf[s.i]} − ${sf[s.i + 1]} = ${cv[s.i]}`], [`${A[s.i]} ${s.nw ? "là giá trị mới" : "đã có rồi"}: bên trái có ${pf[s.i]} giá trị. Bên phải lấy suffix[${s.i + 1}] = ${sf[s.i + 1]}.`, `${A[s.i]} is ${s.nw ? "new" : "not new"}: ${dv(pf[s.i])} on the left. For the right, take suffix[${s.i + 1}] = ${sf[s.i + 1]}.`], { sf: 0, a: s.i + 1, now: s.i, row: 2, set: s.set, lines: [5, 6, 7] }));
    end([`Mảng hiệu: <b>[${cv.join(", ")}]</b>.`, `The differences: <b>[${cv.join(", ")}]</b>.`], ["Hai lượt quét: <b>O(n)</b> thời gian và bộ nhớ.", "Two sweeps: <b>O(n)</b> time and memory."], ["Mỗi vị trí cần thông tin của <b>cả hai phía</b>? Tính trước một phía, quét phía còn lại, như bài 238.", "Does each place need facts from <b>both sides</b>? Precompute one side and sweep the other, as in problem 238."], { ...F, lines: [8] });
    return { answer, steps, A, n, sfx: sf, pf, cv };
  },

  draw(st, g, { A, n, sfx, pf, cv }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const rows = [[...A, null]]; if (!st.only) { rows.push(sfx.map((v, i) => (i >= st.sf ? v : "")), [...pf.map((v, i) => (i < st.a ? v : "")), null]); } rows.push([...cv.map((v, i) => (i < st.a ? v : "")), null]);
    const side = st.only ? [["số", "nums"], ["đáp án", "answer"]] : [["số", "nums"], ["sau", "suffix"], ["trước", "prefix"], ["đáp án", "answer"]];
    table("t", rows, (v, i, j) => { if (i === 0) return j === st.now ? "g1#" : st.split !== undefined ? (j <= st.split ? "g0" : "g3") : "g0"; if (v === "") return "line-"; if (i === rows.length - 1) return st.row === 2 && j === st.now ? "g2#" : "g2"; if (i === 1) return st.row === 1 && j === st.now || st.row === 2 && j === st.now + 1 ? "g3#" : "g3"; return st.row === 2 && j === st.now ? "g0#" : "g0"; }, { side, sw: 54, max: 46, h: 38, top: Array.from({ length: n + 1 }, (_, i) => i) });
    y += 6;
    if (st.set) { note("sl", ["tập đã gặp", "the set of seen values"], { size: 13.5, bold: true }); if (st.set.length) chips("s", st.set, () => "g4", { h: 28 }); else { note("se", ["(rỗng)", "(empty)"]); } }
    if (st.done) ans("[" + cv.join(", ") + "]");
    g.text("floor", 0, y, "");
  },
};
