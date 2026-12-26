const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 390, Elimination Game. After every sweep the survivors are still evenly spaced, so three numbers describe them all: the first, the gap and how many are left. The only question is when the first one is removed. Viewers play, pause, step or scrub, switch language, change speed and try random rows of 5 to 16 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [9] },
    ex1: { name: ["Một nghìn số", "A thousand numbers"], input: [1000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(5, 16)];
  },
  code: [
    ["đầu = 1,     cách = 1,     còn = n", "first = 1,     gap = 1,     left = n"],
    ["khi còn > 1,     đổi chiều sau mỗi lượt:", "while left > 1,     changing direction after each sweep:"],
    ["    quét từ trái, hoặc còn là số lẻ:     đầu += cách", "    sweep from the left, or left is odd:     first += gap"],
    ["    còn = còn / 2 (bỏ phần lẻ),     cách × 2", "    left = left / 2 (rounded down),     gap × 2"],
    ["trả về đầu", "return first"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let f = 1, st = 1, c = n, L = true; const S = [{ f, st, c }]; while (c > 1) { const mv = L || c % 2 === 1; if (mv) f += st; c = Math.floor(c / 2); st *= 2; S.push({ f, st, c, L, mv }); L = !L; } const answer = f, sm = n <= 16, R = S.length - 1, all = (t) => Array.from({ length: t.c }, (_, i) => t.f + i * t.st), sh = (t, g) => (t.c <= 9 ? all(t).map(g).join(", ") : `${g(t.f)}, ${g(t.f + t.st)}, …, ${g(t.f + (t.c - 1) * t.st)}`);
    push(0, ["Xóa xen kẽ, mỗi lượt đổi chiều", "Remove every other one, back and forth"], [`Các số 1 tới ${num(n)}. Lượt đầu từ trái: <b>xóa, giữ, xóa, giữ…</b> Lượt sau từ phải, rồi lại từ trái. Số nào còn lại cuối cùng?`, `The numbers 1 to ${numE(n)}. First from the left: <b>remove, keep, remove, keep…</b> Then from the right, then from the left again. Which number is left at the end?`], { k: 0 });
    push(0, [`Còn lại số ${num(answer)}`, `The number ${numE(answer)} is left`], [n === 1 ? "Chỉ có một số thì không phải xóa gì." : `Sau ${num(R)} lượt.`, n === 1 ? "With a single number nothing is removed." : `After ${numE(R)} sweep${es(R)}.`], { k: 0, fi: 1 });
    push(1, ["Giữ cả dãy rồi xóa thật?", "Keep the whole row and really remove?"], ["Đúng, nhưng n có thể tới <b>1 tỉ</b>: chỉ riêng việc ghi dãy ra đã không đủ bộ nhớ.", "Correct, but n may be <b>1 billion</b>: just writing the row down takes too much memory."], { k: 0 });
    push(2, ["Những số còn lại luôn cách đều", "The survivors are always evenly spaced"], ["Mỗi lượt, khoảng cách <b>gấp đôi</b> và số lượng <b>còn một nửa</b>. Vậy chỉ cần nhớ ba số: <b>đầu, cách, còn</b>. Việc duy nhất phải nghĩ: khi nào số đầu bị xóa?", "With each sweep the gap <b>doubles</b> and the count is <b>halved</b>. So three numbers are enough: <b>first, gap, left</b>. The only question: when is the first one removed?"], { k: 0, t: 1, lines: [0] });
    S.slice(1).forEach((t, q) => { const o = S[q]; push(2, t.L ? [`Lượt ${q + 1}, từ trái: đầu thành ${num(t.f)}`, `Sweep ${q + 1}, from the left: first becomes ${numE(t.f)}`] : t.mv ? [`Lượt ${q + 1}, từ phải, còn ${num(o.c)} lẻ: đầu thành ${num(t.f)}`, `Sweep ${q + 1}, from the right, ${numE(o.c)} is odd: first is ${numE(t.f)}`] : [`Lượt ${q + 1}, từ phải, còn ${num(o.c)} chẵn: đầu vẫn ${num(t.f)}`, `Sweep ${q + 1}, from the right, ${numE(o.c)} is even: first stays ${numE(t.f)}`], [`${t.L ? "Quét từ trái thì số đầu bị xóa ngay." : t.mv ? "Đếm lẻ từ cuối nên lượt xóa <b>chạm tới số đầu</b>." : "Đếm chẵn từ cuối nên số đầu <b>được giữ</b>."} Còn ${sh(t, num)}.`, `${t.L ? "From the left the first one goes at once." : t.mv ? "With an odd count the sweep <b>reaches the first one</b>." : "With an even count the first one <b>is kept</b>."} Left: ${sh(t, numE)}.`], { k: q + 1, t: 1, lines: [1, 2, 3] }); });
    push(2, ["Chỉ còn một số", "Only one number is left"], [`Đó chính là <b>đầu = ${num(answer)}</b>.`, `It is <b>first = ${numE(answer)}</b>.`], { k: R, t: 1, lines: [4] });
    end([`Còn lại số <b>${num(answer)}</b>.`, `The number <b>${numE(answer)}</b> is left.`], ["Mỗi lượt còn một nửa: <b>O(log n)</b>, nhớ ba số.", "Each sweep halves the count: <b>O(log n)</b>, with three numbers kept."], ["Dãy có quy luật thì <b>nhớ quy luật</b>, đừng nhớ cả dãy.", "If a row follows a pattern, <b>keep the pattern</b>, not the row."], { k: R, t: 1, fi: 1 });
    return { answer, steps, n, S, sm, R, as: num(answer), answer };
  },

  draw(st, g, { n, S, sm, R, as, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const lc = (v) => { const s = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return g.t([s, s.replace(/\./g, ",")]); }, k = st.k; if (sm) { const cw = Math.min(34, (W - 26) / n), x0 = (W + 20 - n * cw) / 2, X = (v) => x0 + (v - 0.5) * cw, rh = 33; S.forEach((t, q) => { if (q > k) return; const yy = y + 18 + q * rh, nx = S[q + 1]; if (q < k) g.text("d" + q, x0 - 12, yy, nx.L ? "→" : "←", { size: 16, bold: true, c: "red" }); for (let i = 0; i < t.c; i++) { const v = t.f + i * t.st, gone = q < k && !(v >= nx.f && (v - nx.f) % nx.st === 0 && v < nx.f + nx.c * nx.st), last = (st.fi && v === answer) || (q === R && t.c === 1); g.box("c" + q + "_" + v, X(v), yy, cw - 3, 27, { t: String(v), size: Math.max(11, Math.min(15, cw * 0.55)), bold: true, r: 5, c: last ? "g2" : gone ? "red" : "g0", fill: last && (q === k) ? "solid" : gone ? "none" : "tint", dash: gone }); } }); y += 18 + (R + 1) * rh; } else if (S.length <= 14) { const rh = 27, w = Math.min(96, (W - 40) / 3), X = (j) => W / 2 + 12 + (j - 1) * w; [["đầu", "first"], ["cách", "gap"], ["còn", "left"]].forEach((h, j) => g.text("h" + j, X(j), y + 10, g.t(h), { size: 13, c: "soft" })); S.forEach((t, q) => { if (q > k) return; const yy = y + 34 + q * rh; if (q) g.text("d" + q, X(0) - w / 2 - 12, yy, t.L ? "→" : "←", { size: 15, bold: true, c: "red" }); [t.f, t.st, t.c].forEach((v, j) => g.box("t" + q + "_" + j, X(j), yy, w - 5, rh - 4, { t: lc(v), size: 13, bold: true, r: 5, c: j === 0 ? (q && t.mv ? "g1" : "g0") : "soft", fill: j === 0 ? "tint" : "pane", on: q === k && j === 0 })); }); y += 34 + S.length * rh; } else note("b", ["(quá nhiều lượt để vẽ)", "(too many sweeps to draw)"]); if (sm) { const t = S[k]; if (st.t) chips("ch", [[`đầu ${lc(t.f)}`, `first ${lc(t.f)}`], [`cách ${lc(t.st)}`, `gap ${lc(t.st)}`], [`còn ${lc(t.c)}`, `left ${lc(t.c)}`]], (v, j) => (j ? "g3" : t.mv ? "g1!" : "g0"), { size: 14.5, h: 30 }); else y += 36; }
    if (st.done || st.fi) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
