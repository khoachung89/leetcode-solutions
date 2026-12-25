const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2546, Apply Bitwise Operations to Make Strings Equal. Work out the four possible pairs by hand: a 1 next to a 0 spreads, two 1s can lose one, and two 0s stay. So the last 1 can never vanish and a 1 can never appear from nothing. Viewers play, pause, step or scrub, switch language, change speed and try random short binary strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10010", "01100"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1010", "0110"] },
    ex1: { name: ["Không thể xoá hết số 1", "All 1s cannot vanish"], input: ["11", "00"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), f = () => (r(0, 4) ? arr(n, () => r(0, 1)).join("") : "0".repeat(n)); return [f(), f()];
  },
  code: [
    ["s có số 1?     đích có số 1?", "does s hold a 1?     does target hold a 1?"],
    ["trả về hai câu trả lời có giống nhau không", "return whether both answers are equal"],
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = s.includes("1"), b = t.includes("1"), answer = a === b, sm = n <= 10, T = []; if (sm && a && b && s !== t) { const v = [...s].map(Number); let guard = 0; const src = v.indexOf(1); while (v.join("") !== t && guard++ < 30) { let i = v.findIndex((x, q) => x === 0 && t[q] === "1"); if (i >= 0) { const j = v.indexOf(1); v[i] = 1; T.push({ i, j, v: [...v], add: true }); continue; } i = v.findIndex((x, q) => x === 1 && t[q] === "0"); const j = v.findIndex((x, q) => x === 1 && q !== i); v[i] = 0; T.push({ i, j, v: [...v], add: false }); } }
    push(0, ["Biến chuỗi trên thành chuỗi dưới", "Turn the top string into the bottom one"], ["Mỗi thao tác chọn hai vị trí, thay hai bit bằng <b>OR</b> và <b>XOR</b> của chúng (đặt bên nào cũng được).", "Each step picks two positions and replaces the bits by their <b>OR</b> and <b>XOR</b> (in either order)."], {});
    push(0, answer ? ["Làm được", "It can be done"] : ["Không làm được", "It cannot be done"], answer ? (a ? ["Cả hai chuỗi đều có số 1.", "Both strings hold a 1."] : ["Cả hai chuỗi đều toàn số 0.", "Both strings are all 0."]) : ["Một chuỗi có số 1, chuỗi kia thì không.", "One string holds a 1, the other does not."], { hl: true });
    push(1, ["Thử mọi chuỗi đạt được?", "Explore all reachable strings?"], [`Có tới <b>2ⁿ</b> chuỗi. Hãy tìm thứ mà thao tác <b>không bao giờ đổi</b>.`, `There are up to <b>2ⁿ</b> strings. Look for something the steps <b>never change</b>.`], {});
    push(2, ["Chỉ có ba kiểu cặp bit", "Only three kinds of pairs"], ["0 và 0 giữ nguyên. 1 và 0 thành <b>1 và 1</b>. 1 và 1 thành <b>1 và 0</b>.", "0 and 0 stay. 1 and 0 become <b>1 and 1</b>. 1 and 1 become <b>1 and 0</b>."], { tab: true, lines: [0] });
    push(2, ["Số 1 cuối cùng không mất được", "The last 1 cannot vanish"], ["Muốn xoá một số 1 phải có <b>số 1 khác</b> đi cùng. Và toàn số 0 thì không sinh ra số 1.", "To erase a 1 you need <b>another 1</b> with it. And all 0s never produce a 1."], { tab: true, lines: [0] });
    if (T.length && T.length <= 9) T.forEach((q) => push(2, q.add ? [`Thêm số 1 vào vị trí ${q.i}`, `Put a 1 at position ${q.i}`] : [`Xoá số 1 ở vị trí ${q.i}`, `Erase the 1 at position ${q.i}`], q.add ? [`Dùng số 1 ở vị trí ${q.j}: cặp 1, 0 thành 1, 1.`, `Use the 1 at position ${q.j}: the pair 1, 0 becomes 1, 1.`] : [`Dùng số 1 ở vị trí ${q.j}: cặp 1, 1 thành 1, 0.`, `Use the 1 at position ${q.j}: the pair 1, 1 becomes 1, 0.`], { v: q.v, i: q.i, j: q.j, add: q.add, lines: [0, 1] })); else push(2, !answer ? ["Không có đường nào", "There is no way"] : ["Có số 1 là đi được mọi nơi", "With a 1, everything is reachable"], !answer ? (a ? ["Có số 1 mà đích toàn số 0: không xoá hết được.", "There is a 1 but the target is all 0: it cannot be cleared."] : ["Toàn số 0 thì không tạo ra số 1 được.", "All 0s cannot create a 1."]) : ["Rải số 1 tới chỗ cần, rồi xoá chỗ thừa.", "Spread 1s where needed, then erase the extra ones."], { hl: true, lines: [0, 1] });
    end(answer ? ["Đáp án: <b>được</b>.", "The answer: <b>yes</b>."] : ["Đáp án: <b>không</b>.", "The answer: <b>no</b>."], ["Tìm số 1 trong hai chuỗi: <b>O(n)</b>.", "Look for a 1 in both strings: <b>O(n)</b>."], ["Biến đổi lặp đi lặp lại? Tìm <b>điều không đổi</b>, rồi xem trong đó đi được tới đâu.", "Repeated moves? Find <b>what never changes</b>, then see what is reachable."], { hl: true, v: T.length ? T[T.length - 1].v : null, lines: [1] });
    return { answer, steps, s, t, n, sm, answer };
  },

  draw(st, g, { s, t, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.tab) { const row = (key, a, b, c, d, look1) => { const yy = y + 17, x0 = W / 2 - 78, bx = (k, x, v, on) => g.box(key + k, x, yy, 32, 30, { t: String(v), size: 16, bold: true, r: 6, c: on || (v ? "g0" : "soft"), fill: v || on ? "tint" : "pane", on: !!on }); bx("a", x0, a); bx("b", x0 + 38, b); g.line(key + "l", x0 + 64, yy, x0 + 92, yy, { c: "ink", w: 2, arrow: true }); bx("c", x0 + 118, c); bx("d", x0 + 156, d, look1); y += 38; }; row("r1", 0, 0, 0, 0); row("r2", 1, 0, 1, 1, "g2"); row("r3", 1, 1, 1, 0, "red"); note("n", ["cặp bit → OR, XOR", "pair → OR, XOR"], { size: 12.5 }); } else if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const v = st.v || [...s].map(Number); table("t", [v, [...t].map(Number)], (x, r0, j) => { if (r0 === 0 && j === st.i) return st.add ? "g2!" : "red!"; if (r0 === 0 && j === st.j) return "g1!"; return x ? (st.hl ? (answer ? "g2" : "red") : "g0") : ""; }, { side: [["đang có", "now"], ["đích", "target"]].map((q) => g.t(q)), sw: 56, max: 42, h: 34, size: 16 }); }
    if (st.done) ans(answer ? ["được", "yes"] : ["không", "no"]);
    g.text("floor", 0, y, "");
  },
};
