const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2784, Check if Array is Good. The length alone fixes n, and then counting each value shows whether 1 to n − 1 appear once and n twice. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 8 numbers, some of them good.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 3, 1, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 3, 2]] },
    ex1: { name: ["Có số quá lớn", "A number that is too big"], input: [[2, 6, 1, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7), A = arr(n, (i) => i + 1).concat(n); for (let i = n; i > 0; i--) { const j = r(0, i); [A[i], A[j]] = [A[j], A[i]]; } if (r(0, 1)) A[r(0, n)] = r(1, n + 1); return [A];
  },
  code: [
    "n = len(nums) - 1",
    "if n < 1: return False",
    "cnt = [0] * (n + 1)",
    "for x in nums:",
    "    if x > n: return False",
    "    cnt[x] += 1",
    "return all(cnt[v] == 1 for v in range(1, n)) and cnt[n] == 2",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length - 1, mx = Math.max(...A), top2 = A.filter((x) => x === mx).length === 2, srt = [...A].sort((a, b) => a - b), answer = n >= 1 && srt.every((x, i) => x === Math.min(i + 1, n)), cnt = Array(n + 1).fill(0), lst = (k) => Array.from({ length: k }, (_, i) => i + 1).concat(k).join(", ");
    push(0, ["Mảng này có “chuẩn” không?", "Is this array “good”?"], ["Mảng chuẩn bậc n: mỗi số từ 1 tới n − 1 có <b>một lần</b>, số n có <b>hai lần</b>, xếp kiểu nào cũng được.", "A good array of order n has each of 1 to n − 1 <b>once</b> and n <b>twice</b>, in any order."]);
    push(0, answer ? ["Chuẩn", "It is good"] : ["Không chuẩn", "It is not good"], answer ? [`Sắp lại sẽ được ${lst(n)}.`, `Sorted, it reads ${lst(n)}.`] : n >= 1 ? [`${A.length} số thì phải là ${n < 9 ? lst(n) : "1, 2, …, " + n + ", " + n}. Ở đây không khớp.`, `With ${A.length} numbers it would have to be ${n < 9 ? lst(n) : "1, 2, …, " + n + ", " + n}. This does not match.`] : ["Một số thì không thể có số nào xuất hiện hai lần.", "With a single number, nothing can appear twice."], { v: 1 });
    push(1, ["Chỉ xem số lớn nhất?", "Look only at the largest?"], top2 && !answer ? [`${mx} có đủ hai lần nên tưởng là chuẩn, nhưng <b>sai</b>: các số còn lại chưa hề được kiểm tra.`, `${mx} does appear twice, so it looks good, but that is <b>wrong</b>: the other numbers were never checked.`] : answer ? [`${mx} có hai lần, đúng. Nhưng thế chưa đủ: 4, 1, 3, 1, 4 cũng có hai số 4 mà vẫn hỏng.`, `${mx} appears twice, fine. But that is not enough: 4, 1, 3, 1, 4 also has two 4s and still fails.`] : [`${mx} ${A.filter((x) => x === mx).length === 1 ? "chỉ có một lần" : "có quá nhiều lần"} nên loại được ngay. Nhưng khi nó có đủ hai lần thì vẫn phải kiểm tra các số còn lại.`, `${mx} appears ${A.filter((x) => x === mx).length === 1 ? "only once" : "too often"}, so this one fails at once. But even with two of them, the rest would still need checking.`], { mx: 1 });
    push(1, ["Độ dài đã cho biết n", "The length gives n away"], [`Mảng chuẩn bậc n dài <b>n + 1</b>. Ở đây có ${A.length} số nên n chỉ có thể là <b>${n}</b>. Việc còn lại là đếm.`, `A good array of order n has <b>n + 1</b> numbers. Here there ${A.length === 1 ? "is 1 number" : `are ${A.length} numbers`}, so n can only be <b>${n}</b>. The rest is counting.`]);
    let ok = n >= 1;
    if (!ok) push(2, ["n = 0: dừng ngay", "n = 0: stop at once"], ["Không có mảng chuẩn nào bậc 0.", "There is no good array of order 0."], { lines: [0, 1] });
    else {
    push(2, [`n = ${n}, bảng đếm toàn 0`, `n = ${n}, all counts at 0`], [`Hàng “cần” là số lần phải có của mỗi giá trị từ 1 tới ${n}.`, `The “need” row says how often each value from 1 to ${n} must appear.`], { cnt: [...cnt], i: -1, lines: [0, 1, 2] });
    for (let i = 0; i <= n && ok; i++) { const x = A[i]; if (x > n) { ok = false; push(2, [`${x} > ${n}: loại`, `${x} > ${n}: reject`], [`Mảng chuẩn bậc ${n} không chứa số nào lớn hơn ${n}. <b>Dừng luôn</b>.`, `A good array of order ${n} holds nothing above ${n}. <b>Stop here</b>.`], { cnt: [...cnt], i, big: 1, lines: [3, 4] }); } else { cnt[x]++; push(2, [`Gặp ${x}: đếm lên ${cnt[x]}`, `See ${x}: its count is ${cnt[x]}`], cnt[x] > (x === n ? 2 : 1) ? ["Đã nhiều hơn mức cần.", "That is already more than needed."] : [`Ô ${x} tăng thêm 1.`, `Box ${x} goes up by 1.`], { cnt: [...cnt], i, lines: [3, 5] }); } }
    if (ok) { const bad = []; for (let v = 1; v <= n; v++) if (cnt[v] !== (v === n ? 2 : 1)) bad.push(v); ok = !bad.length; push(2, ok ? ["Hai hàng khớp nhau", "The two rows match"] : ["Hai hàng không khớp", "The two rows differ"], ok ? [n > 1 ? `Từ 1 tới ${n - 1} mỗi số một lần, số ${n} hai lần.` : "Số 1 có đúng hai lần.", n > 1 ? `${n === 2 ? "1 appears" : n === 3 ? "1 and 2 appear" : `1 to ${n - 1} appear`} once${n === 2 ? "" : " each"}, and ${n} appears twice.` : "1 appears exactly twice."] : [`Lệch ở ${bad.slice(0, 5).join(", ")}.`, `They differ at ${bad.slice(0, 5).join(", ")}.`], { cnt: [...cnt], i: -1, cmp: 1, lines: [6] }); }
    }
    if (ok !== answer) throw new Error("counting differs from sorting");
    const L = steps.at(-1), keep = { cnt: L.cnt, i: L.big ? L.i : -1, big: L.big, cmp: L.cmp, v: 1 };
    end(answer ? ["Mảng chuẩn: <b>true</b>.", "A good array: <b>true</b>."] : ["Không phải mảng chuẩn: <b>false</b>.", "Not a good array: <b>false</b>."], ["Một lượt đếm: <b>O(n)</b> thời gian và bộ nhớ.", "One counting pass: <b>O(n)</b> time and memory."], ["Trước khi đi tìm một đại lượng, xem <b>độ dài</b> đã cho sẵn nó chưa. Giá trị nằm trong 1..n thì đếm bằng mảng là đủ.", "Before searching for a quantity, see whether the <b>length</b> already gives it. Values in 1..n can be counted in a plain array."], { ...keep, lines: L.lines });
    return { answer, steps, A, n, mx, answer };
  },

  draw(st, g, { A, n, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("a", A, (x, i) => (st.mx ? (x === mx ? "g1#" : "g0-") : st.big && i === st.i ? "red#" : i === st.i ? "g1#" : st.v && !st.cnt ? (answer ? "g2" : "red") : st.cnt && !st.cmp && i > st.i ? "g0" : st.cnt && !st.done && i < st.i ? "soft-" : "g0"), { idx: false, h: 40 });
    note("n", [`độ dài ${n + 1}, vậy n = ${n}`, `length ${n + 1}, so n = ${n}`].map((s, k) => (steps0(st) ? s : [`độ dài ${n + 1}`, `length ${n + 1}`][k])), { bold: true, c: "ink" });
    function steps0(s) { return !!s.cnt || !!s.lines; }
    if (st.cnt) { y += 6; const need = [], have = []; for (let v = 1; v <= n; v++) { need.push(v === n ? 2 : 1); have.push(st.cnt[v]); } table("c", [need, have], (v, i, j) => (i === 0 ? "line" : st.cmp || (st.done && !st.big) ? (v === need[j] ? "g2#" : "red#") : v > need[j] ? "red" : st.i >= 0 && !st.big && A[st.i] === j + 1 ? "g1#" : v ? "g0" : "line"), { top: need.map((_, j) => j + 1), side: [g.t(["cần", "need"]), g.t(["có", "have"])], sw: 44 }); }
    if (st.done) ans(answer ? "true" : "false");
    g.text("floor", 0, y, "");
  },
};
