const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2496, Maximum Value of a String in an Array. First decide whether a string is made of digits only. If so its value is the number, otherwise it is the length. Keep the largest. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 5 strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["12ab", "0007", "xyz", "5"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["alic3", "bob", "3", "4", "00000"]] },
    ex1: { name: ["Toàn số 0", "Only zeros"], input: [["0", "00"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => arr(r(1, 5), () => (r(0, 1) ? "0123" : r(0, 2) ? "0012" : "abc")[r(0, 2)]).join(""))];
  },
  code: [
    "best = 0",
    "for s in strs:",
    "    value = int(s) if s.isdigit() else len(s)",
    "    best = max(best, value)",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const val = (s) => (/^[0-9]+$/.test(s) ? +s : s.length), V = A.map(val), D = A.map((s) => /^[0-9]+$/.test(s)), plain = V.reduce((a, v) => Math.max(a, v), 0), loose = A.map((s) => { const p = parseInt(s, 10); return Number.isNaN(p) ? s.length : p; }), lm = loose.reduce((a, v) => Math.max(a, v), 0);
    let answer = 0; const S = A.map((s, i) => { let v = 0; if (D[i]) for (const c of s) v = v * 10 + (c.charCodeAt(0) - 48); else for (const _ of s) v++; const up = v > answer; if (up) answer = v; return { i, s, v, up, best: answer }; });
    if (answer !== plain) throw new Error("recorded run differs from the pattern test");
    const n = A.length, b = A.findIndex((s, i) => loose[i] !== V[i]), wi = V.indexOf(answer);
    push(0, ["Mỗi chuỗi có một giá trị", "Every string has a value"], ["<b>Toàn chữ số</b> thì giá trị là số đó. Có <b>chữ cái</b> thì giá trị là độ dài. Tìm giá trị lớn nhất.", "<b>Digits only</b>: the value is that number. With any <b>letter</b>: the value is the length. Find the largest."], { k: 0 });
    push(0, [`Giá trị lớn nhất: ${num(answer)}`, `The largest value: ${numE(answer)}`], [`Đến từ chuỗi "${A[wi]}", ` + (D[wi] ? "vì nó toàn chữ số." : `có chữ cái và dài ${V[wi]}.`), `It comes from "${A[wi]}", ` + (D[wi] ? "which has digits only." : `which has a letter and length ${V[wi]}.`)], { k: n, win: wi });
    push(1, b < 0 ? ["Cứ thử đổi sang số?", "Just try to read a number?"] : [`Đổi "${A[b]}" thẳng sang số: ra ${num(loose[b])}`, `Read "${A[b]}" straight as a number: ${numE(loose[b])}`], b < 0 ? ["Có hàm đổi số đọc <b>\"12ab\"</b> thành 12, bỏ qua phần chữ. Ở ví dụ này không lộ ra.", "Some parsers read <b>\"12ab\"</b> as 12 and ignore the letters. It does not show in this example."] : [`Như <b>parseInt</b> của JavaScript, bỏ qua phần chữ. Đúng ra giá trị là độ dài ${V[b]}` + (lm !== answer ? `, còn đáp án sẽ thành ${num(lm)}: <b>sai</b>.` : "."), `Like <b>parseInt</b> in JavaScript, which ignores the letters. The value should be the length ${V[b]}` + (lm !== answer ? `, and the answer would become ${numE(lm)}: <b>wrong</b>.` : ".")], b < 0 ? { k: 0 } : { k: 0, bad: b, bv: loose[b] });
    push(1, ["Phân loại trước, tính sau", "Sort out the kind first, then compute"], ["Kiểm tra <b>mọi ký tự</b> có là chữ số không. Số 0 đứng đầu không sao: \"0007\" vẫn là 7.", "Check that <b>every character</b> is a digit. Leading zeros do no harm: \"0007\" is still 7."], { k: 0, kind: true });
    push(2, ["Lớn nhất bắt đầu từ 0", "The largest starts at 0"], ["Không giá trị nào nhỏ hơn 0, nên bắt đầu như vậy là an toàn.", "No value is below 0, so this is a safe start."], { k: 0, best: 0, lines: [0] });
    for (const q of S) push(2, D[q.i] ? [`"${q.s}" toàn chữ số: giá trị ${num(q.v)}`, `"${q.s}" has digits only: value ${numE(q.v)}`] : [`"${q.s}" có chữ cái: độ dài ${q.v}`, `"${q.s}" has a letter: length ${q.v}`], q.up ? [`Lớn nhất tới giờ: <b>${num(q.best)}</b>.`, `The largest so far: <b>${numE(q.best)}</b>.`] : [`Không lớn hơn ${num(q.best)}, giữ nguyên.`, `Not larger than ${numE(q.best)}, keep it.`], { k: q.i + 1, now: q.i, best: q.best, lines: [1, 2, 3] });
    end([`Giá trị lớn nhất là <b>${num(answer)}</b>.`, `The largest value is <b>${numE(answer)}</b>.`], ["Mỗi ký tự đọc vài lần: <b>O(tổng độ dài)</b> thời gian, O(1) bộ nhớ.", "Each character is read a few times: <b>O(total length)</b> time, O(1) memory."], ["Trước khi đổi chuỗi sang số, <b>kiểm tra cả chuỗi</b>. Đừng dựa vào hàm đổi số dễ dãi. Bài họ hàng: 8.", "Before turning a string into a number, <b>check all of it</b>. Do not trust a forgiving parser. Related: 8."], { k: n, win: wi, lines: [4] });
    return { answer, steps, A, V, D, num: num, numE: numE };
  },

  draw(st, g, { A, V, D, num: vn, numE: en, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const N = (v) => g.t([vn(v), en(v)]);
    y += 6; table("t", A.map((s, i) => [`"${s}"`, i < st.k || st.kind ? (D[i] ? g.t(["toàn số", "digits"]) : g.t(["có chữ", "letters"])) : "", i === st.bad ? N(st.bv) : i < st.k ? N(V[i]) : ""]), (v, i, j) => (i === st.win ? (j === 2 ? "g2#" : "g2") : i === st.bad ? (j === 1 ? "line-" : j === 2 ? "red#" : "red") : i === st.now ? (j === 2 ? "g1#" : "g1") : j === 0 ? "g0" : j === 1 && (i < st.k || st.kind) ? (D[i] ? "g4" : "g3") : i < st.k ? "g0" : "line-"), { top: [["chuỗi", "string"], ["loại", "kind"], ["giá trị", "value"]].map((v) => g.t(v)), max: 104, h: 38 });
    y += 4;
    if (st.best !== undefined) note("bs", [`lớn nhất tới giờ: ${vn(st.best)}`, `largest so far: ${en(st.best)}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(N(answer));
    g.text("floor", 0, y, "");
  },
};
