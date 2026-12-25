const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3828, Final Element After Subarray Deletions. The first player can keep either end at once. No single deletion removes both ends, so the second player can always hold the result to an original end. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 9, 5, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 2]] },
    ex1: { name: ["Chỉ có hai số", "Just two numbers"], input: [[3, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => r(1, 9))];
  },
  code: [
    ["người đi trước:  xóa hết trừ một đầu   →  được ngay số ở đầu đó", "first player:  delete all but one end   →  gets that end at once"],
    ["người đi sau:  một đầu gốc luôn còn lại,  xóa hết trừ đầu nhỏ hơn", "second player:  one original end always survives;  delete all but the smaller end"],
    ["return max(nums[0], nums[n − 1])", "return max(nums[0], nums[n − 1])"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, answer = Math.max(A[0], A[n - 1]), e = A[0] >= A[n - 1] ? 0 : n - 1; let m = -1; for (let i = 1; i < n - 1; i++) if (m < 0 || A[i] > A[m]) m = i; const rg = (a, b) => [a, b], mv = [];
    if (m > 0) { const f = (a, b, side) => { const k = A[a] <= A[b] ? a : b; mv.push({ a, b, k, side }); }; f(0, m, "R"); f(m, n - 1, "L"); }
    push(0, ["Hai người lần lượt xóa một đoạn", "Two players delete blocks in turn"], ["Đoạn xóa phải <b>ngắn hơn cả mảng</b> hiện tại. Dừng khi còn một số.", "A deleted block must be <b>shorter than the current array</b>. Stop when one number is left."], {});
    push(0, ["Số cuối cùng là bao nhiêu?", "What number remains?"], [`Người đi trước muốn nó <b>lớn nhất</b>, người đi sau muốn <b>nhỏ nhất</b>. Cả hai chơi giỏi thì còn <b>${answer}</b>.`, `The first player wants it <b>large</b>, the second <b>small</b>. With best play <b>${answer}</b> remains.`], { keep: [e, e] });
    push(1, ["Thử mọi cách chơi?", "Try every line of play?"], ["Số trạng thái tăng theo <b>lũy thừa</b>.", "The number of states grows <b>exponentially</b>."], {});
    push(1, ["Giữ được số lớn nhất ở giữa không?", "Can the big middle number be kept?"], m > 0 && A[m] > answer ? [`Muốn giữ ${A[m]} một mình phải xóa <b>hai phía</b>, mà một lượt chỉ xóa được <b>một đoạn liền nhau</b>.`, `To keep ${A[m]} alone she must delete <b>on both sides</b>, but one turn removes only <b>one contiguous block</b>.`] : ["Một số ở giữa muốn đứng một mình thì phải xóa <b>hai phía</b>, một lượt không đủ.", "For a middle number to stand alone, <b>both sides</b> must go, and one turn is not enough."], m > 0 ? { big: m } : {});
    if (n === 1) push(2, ["Chỉ có một số", "There is only one number"], ["Không ai phải đi, <b>còn đúng số đó</b>.", "Nobody moves; <b>that number remains</b>."], { keep: [0, 0], lines: [2] });
    else { push(2, [`Giữ đầu trái: được ${A[0]}`, `Keep the left end: ${A[0]}`], ["Xóa hết phần còn lại trong <b>một lượt</b>, trò chơi kết thúc ngay.", "Delete everything else in <b>one turn</b>; the game is over."], { a: [1, n - 1], keep: [0, 0], lines: [0] });
    push(2, [`Giữ đầu phải: được ${A[n - 1]}`, `Keep the right end: ${A[n - 1]}`], [`Vậy chắc chắn có ít nhất max(${A[0]}, ${A[n - 1]}) = <b>${answer}</b>.`, `So at least max(${A[0]}, ${A[n - 1]}) = <b>${answer}</b> is guaranteed.`], { a: [0, n - 2], keep: [n - 1, n - 1], lines: [0] });
    mv.forEach((q) => push(2, [`Thử để lại từ ${q.a} tới ${q.b}`, `Try leaving places ${q.a} to ${q.b}`], [`Còn đầu gốc ${q.side === "R" ? A[0] : A[n - 1]}. Người đi sau xóa hết trừ đầu nhỏ hơn: chỉ được <b>${A[q.k]}</b>.`, `The original end ${q.side === "R" ? A[0] : A[n - 1]} is still there. The second player deletes all but the smaller end: only <b>${A[q.k]}</b>.`], { a: q.side === "R" ? [q.b + 1, n - 1] : [0, q.a - 1], bq: q.k === q.a ? [q.a + 1, q.b] : [q.a, q.b - 1], keep: [q.k, q.k], lines: [1] }));
    if (n > 2) push(2, ["Thử xóa ở giữa", "Try deleting the middle"], [`Còn ${A[0]} và ${A[n - 1]}. Người đi sau giữ số nhỏ hơn: <b>${Math.min(A[0], A[n - 1])}</b>.`, `Leaves ${A[0]} and ${A[n - 1]}. The second player keeps the smaller: <b>${Math.min(A[0], A[n - 1])}</b>.`], { a: [1, n - 2], bq: [n - 1 - (A[0] <= A[n - 1] ? 0 : n - 1), n - 1 - (A[0] <= A[n - 1] ? 0 : n - 1)], keep: [A[0] <= A[n - 1] ? 0 : n - 1, 0], lines: [1] });
    push(2, ["Một lượt không xóa được cả hai đầu", "One turn cannot remove both ends"], ["Nên luôn còn một đầu gốc, và kết quả <b>không vượt quá đầu đó</b>.", "So one original end always survives, and the result <b>never exceeds it</b>."], { ends: true, lines: [1] }); }
    end([`max(${A[0]}, ${A[n - 1]}) = <b>${answer}</b>.`, `max(${A[0]}, ${A[n - 1]}) = <b>${answer}</b>.`], ["Chỉ nhìn hai số: <b>thời gian không đổi</b>.", "Look at two numbers: <b>constant time</b>."], ["Bài trò chơi: tìm điều người đi trước <b>chắc chắn có</b>, rồi chứng minh đối thủ <b>chặn được</b> mức đó.", "For games: find what the first player <b>can guarantee</b>, then show the opponent <b>can enforce</b> that limit."], { keep: [e, e], ends: true, lines: [2] });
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
    const w = (q, i) => q && i >= q[0] && i <= q[1], o = { max: 54, h: 44 }; note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A, (v, i) => (!st.a && st.keep && i === st.keep[0] ? "g2!" : st.ends && (i === 0 || i === n - 1) ? "g3!" : i === st.big ? "g1!" : ""), o);
    if (st.a) { note("bn", ["người đi trước xóa phần đỏ", "the first player deletes the red part"], { size: 13 }); cells("b", A, (v, i) => (w(st.a, i) ? "red~" : st.bq ? "g0" : "g2!"), { ...o, idx: false }); }
    if (st.bq) { note("cn", ["người đi sau xóa phần cam", "the second player deletes the orange part"], { size: 13 }); cells("c", A.map((v, i) => (w(st.a, i) ? "" : v)), (v, i) => (w(st.a, i) ? "-" : i === st.keep[0] ? "g2!" : "g1~"), { ...o, idx: false }); }
    if (st.a) chips("k", [[`còn lại ${A[st.keep[0]]}`, `${A[st.keep[0]]} remains`]], () => (A[st.keep[0]] === answer ? "g2!" : "red")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
