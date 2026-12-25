const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3192, Minimum Operations to Make Binary Array Elements Equal to One II. Going from the left, the first zero can only be repaired by the operation that starts right there. Each operation flips the whole rest, so instead of flipping just remember if their number is odd or even. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 0, 1, 0, 1, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 0, 1]] },
    ex1: { name: ["Một thao tác là xong", "One operation is enough"], input: [[1, 1, 0, 0, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(0, 1))];
  },
  code: [
    ["lần = 0", "ops = 0"],
    ["với mỗi số x từ trái sang phải:", "for each number x from left to right:"],
    ["    lần lẻ:   x đang bị đảo,     lần chẵn:   x như cũ", "    ops odd:   x is flipped now,     ops even:   x is as before"],
    ["    giá trị hiện tại là 0:   lần += 1          (đảo từ đây tới cuối)", "    the current value is 0:   ops += 1          (flip from here to the end)"],
    ["trả về lần", "return ops"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, T = [], F = []; let answer = 0; for (let i = 0; i < n; i++) { const v = A[i] ^ (answer & 1), bf = answer; if (!v) { answer++; if (sm) F.push(i); } if (sm) T.push({ i, v, bf, ops: answer, F: [...F] }); }
    push(0, ["Đảo từ một chỗ tới hết mảng", "Flip from one place to the end"], ["Mỗi thao tác chọn một chỗ, đảo nó và <b>mọi số phía sau</b>. Làm cho tất cả thành 1.", "An operation picks a place and flips it and <b>everything after it</b>. Turn all into 1."], {});
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], answer ? ["Các ô cam là chỗ bắt đầu đảo.", "Orange cells are where a flip starts."] : ["Mảng đã toàn số 1.", "The array is all ones already."], { M: F });
    push(1, ["Mỗi lần đều đảo thật?", "Really flip every time?"], ["Mỗi lần tốn n bước, tổng cộng <b>O(n²)</b>.", "Each flip costs n steps, <b>O(n²)</b> in total."], {});
    push(2, ["Số 0 đầu tiên chỉ có một cách sửa", "The first 0 has only one repair"], ["Đảo từ trước nó sẽ <b>làm hỏng số 1</b> đã xong. Đảo từ sau thì không chạm tới nó. Vậy phải đảo <b>đúng tại nó</b>.", "Flipping earlier <b>ruins finished ones</b>, flipping later misses it. So flip <b>right there</b>."], { ops: 0, F: [], lines: [0] });
    T.forEach((t) => push(2, t.v ? [`Giá trị hiện tại là 1: qua`, `The current value is 1: move on`] : ["Giá trị hiện tại là 0: đảo từ đây", "The current value is 0: flip from here"], [`Đã đảo ${num(t.bf)} lần (${t.bf % 2 ? "lẻ" : "chẵn"}), nên số ${A[t.i]} đang là <b>${t.v}</b>.${t.v ? "" : ` Giờ là ${num(t.ops)} lần.`}`, `${numE(t.bf)} flip${es(t.bf)} so far (${t.bf % 2 ? "odd" : "even"}), so this ${A[t.i]} reads <b>${t.v}</b>.${t.v ? "" : ` Now it is ${numE(t.ops)}.`}`], { ...t, lines: t.v ? [1, 2] : [2, 3] })); if (!sm) push(2, ["Chỉ nhớ số lần là lẻ hay chẵn", "Only remember odd or even"], ["Không cần sửa mảng.", "The array itself is never changed."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Một lượt, chỉ nhớ một số: <b>O(n)</b>.", "One pass, one number kept: <b>O(n)</b>."], ["Thao tác tác động <b>cả phần còn lại</b>? Hãy nhớ tổng tác động, đừng làm thật.", "The operation touches <b>all that is left</b>? Remember the effect, do not carry it out."], { M: F, ops: answer, F, lines: [4] });
    return { answer, steps, A, n, sm };
  },

  draw(st, g, { A, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const M = st.M || []; note("na", ["mảng ban đầu:", "the original array:"], { size: 13 }); const X = cells("a", A, (v, i) => (M.includes(i) ? "g1!" : i === st.i ? "g3!" : v ? "g0" : ""), { max: 42, h: 36 }); if (st.F) { note("nc", ["giá trị hiện tại:", "how it reads now:"], { size: 13 }); const f = (i) => st.F.filter((p) => p <= i).length & 1, cur = A.map((v, i) => v ^ f(i)); cells("c", cur, (v, i) => (st.i != null && i <= st.i || st.done ? "g2" : v ? "g0" : "") + (i === st.i ? "!" : ""), { max: 42, h: 36, idx: false }); if (st.i != null && st.F.includes(st.i)) { const x1 = X.X(st.i) - X.c / 2 + 2, x2 = X.X(n - 1) + X.c / 2 - 2; g.line("fl", x1, y + 5, x2, y + 5, { c: "g1", w: 4, arrow: x2 - x1 > 30 }); } y += 14; chips("z", [[`số lần đảo: ${st.ops}`, `flips: ${st.ops}`], st.ops % 2 ? ["lẻ: đang bị đảo", "odd: flipped now"] : ["chẵn: như cũ", "even: as before"]], (_, i) => (i ? (st.ops % 2 ? "g1" : "g0") : "g4"), { size: 13 }); } }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
