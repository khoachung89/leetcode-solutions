const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3223, Minimum Length of String After Operations. Each operation removes two copies of one letter and needs three of them. So letters never disturb each other, and a letter ends with one copy if its count is odd, two if it is even. Viewers play, pause, step or scrub, switch language, change speed and try random short words over few letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abaacbcbbab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abaacbcbb"] },
    ex1: { name: ["Không xoá được gì", "Nothing to remove"], input: ["aabbc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => "abcd"[r(0, r(1, 3))]).join("")];
  },
  code: [
    ["đếm số lần xuất hiện của mỗi chữ cái", "count how often each letter appears"],
    ["với mỗi chữ cái có mặt, xuất hiện c lần:", "for each letter present, appearing c times:"],
    ["    mỗi thao tác bớt đi 2,   và cần c ≥ 3", "    each operation removes 2,   and needs c ≥ 3"],
    ["    c lẻ:   còn lại 1", "    c odd:   1 stays"],
    ["    c chẵn:   còn lại 2", "    c even:   2 stay"],
    ["trả về tổng số còn lại", "return the total that stays"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 13, C = {}; for (const c of s) C[c] = (C[c] || 0) + 1; const L = Object.keys(C).sort(), K = []; let answer = 0; const T = [], dead = new Set(), DN = {}; for (const c of L) { const f = C[c] % 2 ? 1 : 2; answer += f; if (sm) { const P = [...s].map((x, i) => (x === c ? i : -1)).filter((i) => i >= 0); while (P.length > 2) { const [a, b, d] = P; dead.add(a); dead.add(d); T.push({ c, a, b, d, was: P.length, now: P.length - 2, X: [...dead], DN: { ...DN } }); P.splice(2, 1); P.splice(0, 1); } DN[c] = f; } }
    push(0, ["Xoá hai bản sao ở hai bên", "Remove a copy on each side"], ["Chọn một chữ có <b>chữ giống nó</b> ở cả bên trái và bên phải. Xoá bản gần nhất ở mỗi bên.", "Pick a letter with <b>a copy</b> on its left and on its right. Remove the nearest copy on each side."], {});
    push(0, [`Ngắn nhất còn ${num(answer)} ký tự`, `The shortest has ${numE(answer)} letter${es(answer)}`], ["Làm cho tới khi không xoá được nữa.", "Keep going until nothing can be removed."], { X: sm ? [...dead] : [] });
    push(1, ["Mô phỏng từng lần xoá?", "Play out each removal?"], ["Tìm rồi xoá mất <b>O(n²)</b>, lại phải lo về thứ tự.", "Searching and removing is <b>O(n²)</b>, and the order is a worry."], {});
    push(2, ["Mỗi chữ cái là một chuyện riêng", "Each letter is its own story"], ["Một thao tác bớt đúng <b>2 bản</b> của cùng một chữ, và cần có ít nhất <b>3 bản</b>.", "An operation removes exactly <b>2 copies</b> of one letter, and needs at least <b>3</b>."], { ct: true, lines: [0, 1] });
    T.forEach((t) => push(2, [`Chữ ${t.c}: từ ${t.was} còn ${t.now}`, `Letter ${t.c}: from ${t.was} to ${t.now}`], [`Giữ bản ở giữa, xoá hai bản hai bên.${t.now < 3 ? " Không đủ 3 bản nữa, <b>dừng</b>." : " Vẫn đủ 3 bản, <b>làm tiếp</b>."}`, `Keep the middle copy, remove its neighbors.${t.now < 3 ? " Fewer than 3 are left, <b>so stop</b>." : " Still 3 or more, <b>so go on</b>."}`], { ...t, ct: true, lines: [2, t.now === 1 ? 3 : t.now === 2 ? 4 : 2] })); push(2, ["Chỉ cần xem c lẻ hay chẵn", "Only odd or even matters"], ["Bớt 2 không đổi tính chẵn lẻ: lẻ còn <b>1</b>, chẵn còn <b>2</b>.", "Taking 2 keeps the parity: odd ends at <b>1</b>, even at <b>2</b>."], { X: sm ? [...dead] : [], ct: true, fin: true, lines: [3, 4] });
    end([`Còn lại ít nhất <b>${num(answer)}</b> ký tự.`, `At least <b>${numE(answer)}</b> letter${es(answer)} stay${answer === 1 ? "s" : ""}.`], ["Chỉ đếm chữ cái một lượt: <b>O(n)</b>.", "Just count the letters once: <b>O(n)</b>."], ["Tìm thứ <b>không đổi</b> qua mỗi thao tác. Ở đây là tính chẵn lẻ của từng chữ.", "Look for what <b>never changes</b>. Here it is the parity of each letter's count."], { X: sm ? [...dead] : [], ct: true, fin: true, lines: [5] });
    return { answer, steps, s, n, sm, C, L };
  },

  draw(st, g, { s, n, sm, C, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], X = new Set(st.X || []), k = (c) => co[L.indexOf(c) % 4]; y += st.c ? 34 : 6; const Q = cells("s", [...s], (c, i) => (i === st.a || i === st.d ? "red!" : X.has(i) ? "-" : i === st.b ? k(c) + "!" : k(c)), { max: 40, h: 36 }); if (st.c) [st.a, st.d].forEach((p, z) => g.line("x" + z, Q.X(st.b), Q.y - 21, Q.X(p), Q.y - 21, { c: "red", w: 2.6, arrow: true, bend: (p > st.b ? 1 : -1) * (12 + Math.min(10, 2 * Math.abs(p - st.b))), layer: 2 })); if (st.ct) chips("c", L.map((c) => { const P = [...s].filter((x, i) => x === c && !X.has(i)).length; return P === C[c] ? `${c}: ${C[c]}` : `${c}: ${C[c]} → ${P}`; }), (_, i) => co[i % 4] + (L[i] === st.c ? "!" : ""), { size: 14 }); }
    if (st.done) ans([`${answer} ký tự`, `${answer} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
