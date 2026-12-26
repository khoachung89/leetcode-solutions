const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3158, Find the XOR of Numbers Which Appear Twice. Keep a set of the numbers already met. The second time a number turns up, XOR it into the result. XORing the whole array would do the opposite, since equal numbers cancel. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 6, 3, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 3]] },
    ex1: { name: ["Không số nào lặp", "Nothing repeats"], input: [[1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const v = []; while (v.length < 5) { const x = r(1, 15); if (!v.includes(x)) v.push(x); } const a = [...v, ...v.slice(0, r(1, 3))]; for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return [a];
  },
  code: [
    "seen = set()",
    "result = 0",
    "for x in nums:",
    "    if x in seen:",
    "        result ^= x",
    "    else:",
    "        seen.add(x)",
    "return result",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, two = [...new Set(A)].filter((x) => A.filter((v) => v === x).length === 2), plain = two.reduce((a, b) => a ^ b, 0), all = A.reduce((a, b) => a ^ b, 0), one = A.filter((x) => !two.includes(x)); let answer = 0; const seen = [];
    const T = two.length, F = two.join(" ^ "), nil = { i: -1, seen: [], res: null };
    push(0, ["XOR các số xuất hiện hai lần", "XOR the numbers that appear twice"], ["Mỗi số xuất hiện <b>một hoặc hai lần</b>. Lấy các số xuất hiện hai lần, XOR chúng lại. Không có số nào thì trả về 0.", "Each number appears <b>once or twice</b>. Take those that appear twice and XOR them. If there are none, return 0."], nil);
    push(0, [`Đáp án: ${plain}`, `The answer: ${plain}`], T ? [`${T === 1 ? `Chỉ có <b>${F}</b> xuất hiện hai lần.` : `Các số lặp: ${F} = <b>${plain}</b>.`}`, `${T === 1 ? `Only <b>${F}</b> appears twice.` : `The repeated ones: ${F} = <b>${plain}</b>.`}`] : ["Không số nào lặp lại.", "Nothing is repeated."], { ...nil, dup: 1 });
    push(1, [`XOR cả mảng: ra ${all}`, `XOR the whole array: ${all}`], [`Hai số giống nhau <b>tự triệt tiêu</b>${T ? ` (${two[0]} ^ ${two[0]} = 0)` : ""}, nên còn lại ${one.length ? `XOR của các số xuất hiện <b>một lần</b>: ${one.join(" ^ ")}` : "0"}. Ngược hẳn với đề.`, `Two equal numbers <b>cancel</b>${T ? ` (${two[0]} ^ ${two[0]} = 0)` : ""}, which leaves ${one.length ? `the XOR of those that appear <b>once</b>: ${one.join(" ^ ")}` : "0"}. That is the opposite of the question.`], { ...nil, single: 1 });
    push(1, ["Đã gặp số này chưa?", "Have I met this number before?"], ["Dò lại cả mảng cho từng số là O(n²). Ghi các số đã gặp vào một <b>tập hợp</b> thì trả lời được ngay.", "Searching the array for each number is O(n²). Put the numbers already met in a <b>set</b> and the answer is immediate."], nil);
    A.forEach((x, i) => { const hit = seen.includes(x), was = answer; if (hit) answer ^= x; else seen.push(x); push(2, hit ? [`Gặp lại ${x}: ${was} ^ ${x} = ${answer}`, `${x} again: ${was} ^ ${x} = ${answer}`] : [`${x} mới gặp lần đầu: ghi lại`, `${x} is new: remember it`], hit ? ["Lần thứ hai gặp thì biết chắc là <b>số lặp</b>, XOR vào kết quả ngay.", "The second meeting proves it is <b>repeated</b>, so XOR it into the result."] : [`Kết quả vẫn là <b>${answer}</b>.`, `The result stays <b>${answer}</b>.`], { i, hit, seen: [...seen], res: answer, was, x, lines: hit ? [2, 3, 4] : [2, 3, 5, 6] }); });
    if (answer !== plain) throw new Error("differs from counting");
    end([`XOR của các số lặp: <b>${answer}</b>.`, `The XOR of the repeated numbers: <b>${answer}</b>.`], ["Mỗi số tra tập hợp một lần: <b>O(n)</b>, bộ nhớ O(n).", "Each number asks the set once: <b>O(n)</b>, with O(n) memory."], ["XOR cả mảng tìm số <b>xuất hiện một lần</b> (bài 136). Tìm số lặp thì cần nhớ những gì <b>đã gặp</b>.", "XORing everything finds the number that appears <b>once</b> (136). For repeats, remember what was <b>already met</b>."], { i: -1, seen: [...seen], res: answer, dup: 1, lines: [7] });
    return { answer, steps, A, n, two };
  },

  draw(st, g, { A, n, two, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 12) note("b", ["(mảng dài)", "(long array)"]); else {
    cells("a", A, (v, i) => (i === st.i ? (st.hit ? "g2#" : "g1#") : (st.dup || (st.single && 0)) && two.includes(v) ? "g2#" : st.single ? (two.includes(v) ? "line-" : "red") : st.i > i ? "g0" : "g0"), { idx: false, max: 50 });
    y += 6; if (st.res !== null) { note("sl", ["các số đã gặp", "numbers already met"], { size: 13.5 }); chips("s", st.seen, (v) => (st.i >= 0 && v === A[st.i] ? (st.hit ? "g2#" : "g1#") : two.includes(v) && st.done ? "g2" : "g3"), { min: 38, size: 16 });
    if (st.i >= 0) { const L = Math.max(3, ...A.map((v) => v.toString(2).length)), bin = (v) => [...v.toString(2).padStart(L, "0")], rows = st.hit ? [bin(st.was), bin(st.x), bin(st.res)] : [bin(st.res)]; y += 4; table("b", rows, (v, i) => (i === rows.length - 1 ? (v === "1" ? "g2#" : "g2") : v === "1" ? "g0#" : "g0"), { side: st.hit ? [["trước: ", "before: "].map((t) => t + st.was), "^ " + st.x, ["kết quả: ", "result: "].map((t) => t + st.res)] : [["kết quả: ", "result: "].map((t) => t + st.res)], sw: 84, max: 40, h: 32 }); } } }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
