const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3810, Minimum Operations to Reach Target Array. A wrong position can only change through an operation on its own starting value, and one operation per such value never spoils anything, so count the distinct starting values on wrong positions. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 4, 2, 7, 2], [1, 7, 6, 2, 3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [2, 1, 3]] },
    ex1: { name: ["Đã giống sẵn", "Already equal"], input: [[5, 3], [5, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8), t = arr(n, () => r(1, 6)); return [t.map((v) => (r(0, 1) ? v : r(1, 6))), t];
  },
  code: [
    ["sai = tập rỗng", "wrong = empty set"],
    ["với mỗi vị trí i:   nếu nums[i] ≠ target[i]:   thêm nums[i] vào sai", "for each place i:   if nums[i] ≠ target[i]:   add nums[i] to wrong"],
    ["return số phần tử của sai", "return size of wrong"],
  ],

  record([A, T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, W4 = [], S = []; A.forEach((v, i) => { if (v !== T[i]) { W4.push(i); if (!S.includes(v) && S.length < 5000) S.push(v); } }); const answer = new Set(W4.map((i) => A[i])).size; let cur = [...A]; const ops = S.slice(0, 6).map((x) => { const at = cur.map((v, i) => (v === x ? i : -1)).filter((i) => i >= 0), was = cur; cur = cur.map((v, i) => (v === x ? T[i] : v)); return { x, at, was, now: cur, fix: at.filter((i) => was[i] !== T[i]).length }; });
    push(0, ["Chọn x, mọi ô mang x về đích", "Pick x: every x jumps to its target"], ["Một thao tác chọn giá trị x. <b>Mọi vị trí đang mang x</b> được ghi thành giá trị đích của chính vị trí đó.", "One operation picks a value x. <b>Every place holding x</b> becomes the target value of that place."], { cur: A });
    push(0, [`Ít nhất ${answer} thao tác`, `At least ${answer} operation${es(answer)}`], answer ? [`Chọn lần lượt x = <b>${S.slice(0, 6).join(", ")}</b>.`, `Pick x = <b>${S.slice(0, 6).join(", ")}</b> in turn.`] : ["Hai mảng đã giống nhau.", "The arrays are equal already."], { cur: A, mk: true });
    push(1, ["Đếm số vị trí sai?", "Count the wrong places?"], ["Chưa đúng. Một thao tác sửa được <b>mọi vị trí cùng giá trị</b> một lúc.", "Not quite. One operation fixes <b>all places of the same value</b> at once."], { cur: A });
    push(1, ["Thử mọi thứ tự chọn x?", "Try every order of x?"], ["Số trạng thái <b>bùng nổ</b>. Hãy xem một vị trí sai cần gì.", "The number of states <b>explodes</b>. Ask what a wrong place needs."], { cur: A });
    push(2, ["Vị trí sai bắt buộc cần x của nó", "A wrong place needs its own x"], ["Trước lần đổi đầu tiên, nó vẫn mang giá trị ban đầu. Nên <b>phải có thao tác với đúng giá trị đó</b>.", "Until its first change it holds its starting value. So <b>an operation on that value is unavoidable</b>."], { cur: A, mk: true, lines: [0] });
    const seen = []; for (let i = 0; i < Math.min(n, 8); i++) { const bad = A[i] !== T[i], nw = bad && !seen.includes(A[i]); if (nw) seen.push(A[i]); push(2, bad ? [`Vị trí ${i}: ${A[i]} phải thành ${T[i]}`, `Place ${i}: ${A[i]} must become ${T[i]}`] : [`Vị trí ${i}: đã đúng`, `Place ${i}: already right`], bad ? (nw ? [`Thêm <b>${A[i]}</b> vào tập.`, `Add <b>${A[i]}</b> to the set.`] : [`${A[i]} đã có trong tập, <b>dùng chung</b>.`, `${A[i]} is in the set already: <b>shared</b>.`]) : ["Bỏ qua.", "Skip it."], { cur: A, mk: true, at: i, S: [...seen], lines: [1] }); }
    ops.slice(0, 4).forEach((o) => push(2, [`Làm thử với x = ${o.x}`, `Run it with x = ${o.x}`], [`${o.at.length} ô mang ${o.x}, sửa được ${o.fix}. Ô vốn đúng được ghi lại <b>vẫn đúng</b>.`, `${o.at.length} place${es(o.at.length)} hold${o.at.length === 1 ? "s" : ""} ${o.x}; ${o.fix} fixed. A right place <b>stays right</b>.`], { cur: o.was, nx: o.now, hot: o.at, S: S.slice(0, 9), x: o.x, lines: [2] }));
    end([`Cần <b>${answer}</b> thao tác.`, `It takes <b>${answer}</b> operation${es(answer)}.`], ["Một lượt qua hai mảng: <b>thời gian tuyến tính</b>.", "One pass over both arrays: <b>linear time</b>."], ["Chỉ ra điều <b>bắt buộc phải làm</b>, rồi cho thấy làm bấy nhiêu là <b>đủ</b>.", "Show what <b>must be done</b>, then that it is <b>enough</b>."], { cur, S: S.slice(0, 9), mk: true, lines: [2] });
    return { answer, steps, T };
  },

  draw(st, g, { T, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const o = { max: 50, h: 38 }; note("an", ["mảng hiện tại", "the current array"], { size: 13 }); cells("a", st.cur, (v, i) => (st.hot ? (st.hot.includes(i) ? "g1!" : "-") : st.mk ? (v !== T[i] ? "red" : "g2") + (i === st.at ? "!" : "") : ""), o);
    if (st.nx) { note("bn", ["sau thao tác", "after the operation"], { size: 13 }); cells("b", st.nx, (v, i) => (v === T[i] ? "g2" : "red") + (st.hot.includes(i) ? "!" : ""), { ...o, idx: false }); }
    note("tn", ["mảng đích", "the target array"], { size: 13 }); cells("t", T, (v, i) => (st.hot && st.hot.includes(i) ? "g0!" : i === st.at ? "g0!" : "g0"), { ...o, idx: false });
    if (st.S) { note("sn", ["các giá trị x cần chọn", "values x to pick"], { size: 13 }); chips("s", st.S.length ? st.S : [["trống", "empty"]], (v) => (!st.S.length ? "-" : v === st.x ? "g1!" : "g1")); } if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
