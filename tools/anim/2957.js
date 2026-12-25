const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2957, Remove Adjacent Almost-Equal Characters. In a bad pair change the second letter: with 26 letters it can be made far from both neighbors, so the next pair is fixed for free. Then jump two places on. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abddezyx"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaaa"] },
    ex1: { name: ["Không cặp nào xấu", "No bad pair at all"], input: ["azazaz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => "abcde"[r(0, 4)]).join("")];
  },
  code: [
    ["i = 1,     đổi = 0", "i = 1,     changes = 0"],
    ["chừng nào i < độ dài:", "while i < length:"],
    ["    chữ i và chữ i − 1 giống hoặc liền nhau:", "    letters i and i − 1 are equal or next to each other:"],
    ["        đổi += 1,     i += 2          (đổi chữ i, cặp i, i + 1 cũng ổn luôn)", "        changes += 1,     i += 2          (change letter i; pair i, i + 1 is fine too)"],
    ["    ngược lại:   i += 1", "    otherwise:   i += 1"],
    ["trả về đổi", "return changes"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 14, w = [...s], X = [], T = [], c = (q) => q.charCodeAt(0) - 97, near = (a, b) => Math.abs(c(a) - c(b)) <= 1; let i = 1, answer = 0; while (i < n) { if (near(s[i], s[i - 1])) { answer++; let q = 0; for (; q < 26; q++) { const z = String.fromCharCode(97 + q); if (!near(z, w[i - 1]) && (i + 1 >= n || !near(z, s[i + 1]))) { w[i] = z; break; } } X.push(i); if (T.length < 12) T.push({ i, bad: true, w: [...w], X: [...X], c: answer, a: s[i - 1], b: s[i], z: w[i], fr: i + 1 < n && near(s[i], s[i + 1]) }); i += 2; } else { if (T.length < 12) T.push({ i, bad: false, w: [...w], X: [...X], c: answer, a: s[i - 1], b: s[i] }); i++; } }
    push(0, ["Không để hai chữ kề nhau gần bằng nhau", "No two neighbors almost equal"], ["Gần bằng nghĩa là <b>giống</b> hoặc <b>liền nhau</b> trong bảng chữ cái. Đổi ít chữ nhất.", "Almost equal means <b>the same</b> or <b>next to each other</b> in the alphabet. Change as few letters as possible."], { bp: true });
    push(0, [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} change${es(answer)}`], answer ? ["Các chữ xanh lá là chữ mới.", "Green letters are new."] : ["Không có cặp xấu nào.", "There is no bad pair."], { w, X, fin: true });
    push(1, ["Thử mọi chữ ở mọi vị trí?", "Try every letter everywhere?"], ["Quy hoạch động 26 chữ mỗi vị trí cũng được, nhưng <b>không cần</b>.", "A table with 26 letters per place works, but is <b>not needed</b>."], { bp: true });
    push(2, ["Đổi một chữ sửa được hai cặp", "One change fixes two pairs"], ["Hai hàng xóm cấm nhiều nhất <b>6 chữ</b>, còn ít nhất 20 chữ để chọn. Đổi chữ <b>đứng sau</b> thì cặp kế tiếp cũng xong.", "Two neighbors rule out at most <b>6 letters</b>, leaving 20 or more. Change the <b>second</b> one and the next pair is fixed too."], { bp: true, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.bad ? [`${t.a} và ${t.b}: xấu, đổi ${t.b}`, `${t.a} and ${t.b}: bad, change ${t.b}`] : [`${t.a} và ${t.b}: ổn`, `${t.a} and ${t.b}: fine`], t.bad ? [`Thành <b>${t.z}</b>, xa cả hai bên${t.fr ? ", nên cặp sau cũng <b>hết xấu</b>" : ""}. Nhảy 2 bước.`, `It becomes <b>${t.z}</b>, far from both sides${t.fr ? ", so the next pair is <b>fixed too</b>" : ""}. Jump by 2.`] : ["Đi tiếp 1 bước.", "Move on by 1."], { ...t, lines: t.bad ? [1, 2, 3] : [1, 4] })); else push(2, ["Đi từ trái sang phải", "Go from left to right"], ["Gặp cặp xấu thì đổi và nhảy 2 bước.", "At a bad pair change and jump by 2."], { lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> change${es(answer)}.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Buộc phải sửa? Chọn chỗ sửa <b>có ích nhất cho phía sau</b>.", "When a fix is forced, put it where it <b>helps what comes next</b>."], { w, X, fin: true, lines: [5] });
    return { answer, steps, s, sm, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { s, sm, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const w = st.w || [...s], X = st.X || [], cd = (q) => q.charCodeAt(0), C = cells("a", w, (_, i) => (X.includes(i) ? (i === st.i ? "g2#" : "g2!") : st.i != null && (i === st.i || i === st.i - 1) ? (st.bad ? "g1!" : "g0!") : ""), { max: 50 }); for (let i = 1; i < w.length; i++) if (Math.abs(cd(w[i]) - cd(w[i - 1])) <= 1) g.line("p" + i, C.X(i - 1), y + 4, C.X(i), y + 4, { c: "red", w: 3.6 }); y += 12; note("rn", ["vạch đỏ: cặp gần bằng nhau", "red marks: almost equal pairs"], { size: 12.5 }); if (st.w) { note("on", ["từ ban đầu:", "the original word:"], { size: 13 }); cells("o", [...s], (_, i) => (X.includes(i) ? "red" : "-"), { max: 50, h: 28, size: 15, idx: false }); } if (st.c != null) chips("z", [[`đổi: ${st.c}`, `changes: ${st.c}`]], () => "g4", { size: 13 }); }
    if (st.done) ans([`${out} lần đổi`, `${outE} ${one ? "change" : "changes"}`]);
    g.text("floor", 0, y, "");
  },
};
