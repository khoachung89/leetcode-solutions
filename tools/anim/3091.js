const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3091, Apply Operations to Make Sum of Array Greater Than or Equal to k. Copying a large number beats copying a small one, so grow the single 1 to a first and copy it afterwards. Then only a is left to choose, and the best one sits near the square root of k. Viewers play, pause, step or scrub, switch language, change speed and try random small targets k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [11] },
    ex1: { name: ["Không cần thao tác nào", "No operation needed"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 20)];
  },
  code: [
    ["ít nhất = k − 1", "best = k − 1"],
    ["với a = 1, 2, 3, …          (tăng số 1 lên thành a):", "for a = 1, 2, 3, …          (grow the 1 to a):"],
    ["    tăng tốn a − 1,     nếu đã hơn ít nhất thì dừng", "    growing costs a − 1,     stop if that is above best"],
    ["    cần k / a số, làm tròn lên   →   nhân bản tốn (k / a) − 1", "    k / a numbers are needed, rounded up   →   copying costs (k / a) − 1"],
    ["    ít nhất = min(ít nhất,   hai phần cộng lại)", "    best = min(best,   the two together)"],
    ["trả về ít nhất", "return best"],
  ],

  record([k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = k <= 20, T = []; let best = k - 1, ba = 1; for (let a = 1; a <= k; a++) { if (a - 1 > best) break; const c = Math.ceil(k / a), o = a - 1 + c - 1; if (o < best) { best = o; ba = a; } if (sm) T.push({ a, c, o, b: best }); } const answer = best, bc = Math.ceil(k / ba);
    push(0, [`Từ [1] tới tổng ít nhất ${num(k)}`, `From [1] to a sum of at least ${numE(k)}`], ["Mỗi thao tác: <b>tăng</b> một số thêm 1, hoặc <b>nhân bản</b> một số. Dùng ít thao tác nhất.", "Each operation <b>adds 1</b> to a number or <b>copies</b> a number. Use as few as possible."], { a: sm ? 1 : null, c: 1 });
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} operation${es(answer)}`], [`Tăng 1 lên ${num(ba)}, rồi có tất cả ${num(bc)} bản.`, `Grow the 1 to ${numE(ba)}, then have ${numE(bc)} of them.`], { a: sm ? ba : null, c: bc, ok: true });
    push(1, ["Thử mọi dãy thao tác?", "Try every sequence?"], ["Mỗi bước có nhiều lựa chọn, số trạng thái <b>bùng nổ</b>.", "Every step has many choices; the states <b>explode</b>."], { a: sm ? 1 : null, c: 1 });
    push(2, ["Tăng trước, nhân bản sau", "Grow first, copy later"], ["Nhân bản số <b>lớn</b> lợi hơn nhân bản số nhỏ. Vậy mọi số cuối cùng đều bằng <b>a</b>.", "Copying a <b>large</b> number gains more. So in the end all numbers equal <b>a</b>."], { a: sm ? 1 : null, c: 1, k: 0, lines: [0] });
    T.forEach((t, z) => push(2, [`a = ${t.a}: ${t.a - 1} + ${t.c - 1} = ${num(t.o)}`, `a = ${t.a}: ${t.a - 1} + ${t.c - 1} = ${numE(t.o)}`], [`Tăng ${t.a - 1} lần, nhân bản ${t.c - 1} lần. Tổng ${t.a} × ${t.c} = <b>${t.a * t.c}</b>.`, `Grow ${t.a - 1} time${es(t.a - 1)}, copy ${t.c - 1} time${es(t.c - 1)}. The sum is ${t.a} × ${t.c} = <b>${t.a * t.c}</b>.`], { ...t, k: z + 1, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Thử từng a tới khoảng 2√k", "Try each a up to about 2√k"], ["Lớn hơn nữa thì riêng phần tăng đã quá đắt.", "Beyond that growing alone costs too much."], { lines: [1, 2, 3, 4] });
    end([`Ít nhất <b>${num(answer)}</b> thao tác.`, `At least <b>${numE(answer)}</b> operation${es(answer)}.`], ["Chỉ thử a tới cỡ 2√k: <b>O(√k)</b>.", "Only a up to about 2√k: <b>O(√k)</b>."], ["Hai phần kéo ngược nhau như <b>a + k / a</b>? Điểm tốt nhất ở gần √k.", "Two parts pulling apart like <b>a + k / a</b>? The best is near √k."], { a: sm ? ba : null, c: bc, ok: true, k: T.length, lines: [5] });
    return { answer, steps, K: k, sm, R: T.map((t) => [t.a, t.o]), ba };
  },

  draw(st, g, { K, sm, R, ba, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(k quá lớn để vẽ)", "(k too large to draw)"]); else { const { a, c } = st, mh = 6, u = Math.min(22, (W - 20) / Math.max(c, 1), 120 / Math.max(a, 1)), x0 = W / 2 - (c * u) / 2, yb = y + 128; let q = 0; for (let j = 0; j < c; j++) for (let i = 0; i < a; i++) { q = j * a + i + 1; g.box(`s${j}_${i}`, x0 + (j + 0.5) * u + 0, yb - (i + 0.5) * u, u - (u < 14 ? 1.5 : 3), u - (u < 14 ? 1.5 : 3), { t: "", r: 3, ...look(j === 0 ? (i === 0 ? "g0!" : "g0") : st.ok ? "g2" : "g1") }); } for (let j = 0; j < c; j++) if (u > 13) g.text("n" + j, x0 + (j + 0.5) * u, yb + 11, a, { size: 13, bold: true, c: "ink" }); y = yb + 22; note("nn", [`${c} cột, mỗi cột cao ${a}: tổng ${a * c}`, `${c} column${c === 1 ? "" : "s"} of height ${a}: sum ${a * c}`], { size: 13 }); if (st.k) { note("tn", ["số thao tác theo a:", "operations by a:"], { size: 13 }); chips("r", R.slice(0, st.k).map(([x, o]) => `${x} → ${o}`), (_, i) => (st.done ? (R[i][0] === ba ? "g2!" : "") : i === st.k - 1 ? (R[i][1] === st.b ? "g2!" : "red!") : ""), { size: 13 }); } }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
