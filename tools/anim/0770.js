const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 770, Basic Calculator IV. Brackets shrink into named polynomials, products are filled in on a small table, like terms are merged, and the terms are put in the required order at the end. Viewers play, pause, step or scrub, switch language, change speed and try random expressions. It reads like a symbolic algebra visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(a + k) * (b - a) + a * b", ["k"], [3]] },
    gone: { name: ["Hạng tử triệt tiêu", "Terms that cancel"], input: ["(e + 8) * (e - 8)", [], []] },
    cube: { name: ["Lũy thừa ba", "A cube"], input: ["(x + y) * (x + y) * (x + y)", ["y"], [2]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), v = () => ["a", "b", "c"][R(3)], u = () => R(3) ? v() : R(2) ? "k" : String(1 + R(9)), s = () => "+-"[R(2)];
    const form = [() => `(${v()} ${s()} ${u()}) * (${v()} ${s()} ${u()})`, () => `(${v()} ${s()} ${u()}) * (${v()} ${s()} ${u()}) ${s()} ${v()} * ${u()}`, () => `${u()} * (${v()} ${s()} ${u()}) ${s()} ${v()}`][R(3)];
    return [form(), ["k"], [R(6) - 2]];
  },
  code: [
    "def factor(tok):",
    '    if tok == "(": p = expr(); skip(")"); return p',
    "    if tok.isdigit(): return {(): int(tok)}",
    ["    if tok in known: return {(): known[tok]}   # đã biết: là số", "    if tok in known: return {(): known[tok]}   # known: a number"],
    ["    return {(tok,): 1}                         # chưa biết: 1 * biến", "    return {(tok,): 1}                         # unknown: 1 * name"],
    "def term():",
    "    p = factor(next_token())",
    '    while peek() == "*": p = mul(p, factor(next_token()))',
    "    return p",
    "def expr():",
    "    p = term()",
    '    while peek() in "+-": p = add(p, term(), sign)',
    "    return p",
    ["sorted(nonzero_terms, key=lambda t: (-len(t), t))   # bậc cao trước", "sorted(nonzero_terms, key=lambda t: (-len(t), t))   # high degree first"],
  ],

  record([text, names, values]) {
    const T = text.match(/[a-z]+|\d+|[()+\-*]/g), known = Object.fromEntries(names.map((k, i) => [k, values[i]])), steps = [], run = [];
    const vars = (k) => k ? k.split("*") : [], less = (a, b) => { const x = vars(a), y = vars(b); if (x.length !== y.length) return y.length - x.length; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; };
    const terms = (p) => { const k = Object.keys(p).filter((x) => p[x]).sort(less); return k.length ? k.map((x) => [x, p[x]]) : [["", 0]]; };
    const show = POLYTERM, word = (p) => terms(p).map(([k, c], i) => i ? (c < 0 ? " - " : " + ") + show(k, Math.abs(c)) : show(k, c)).join("");
    const S = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
    const folded = [], swapped = new Set(), isName = (t) => /^[a-z]/.test(t), used = [...new Set(T.filter((t) => t in known))], free = [...new Set(T.filter((t) => isName(t) && !(t in known)))];
    let pos = 0, count = 0;
    const snap = (title, words, lines, extra = {}) => run.push({ part: 2, title, text: words, lines, folded: folded.map((f) => ({ ...f })), swapped: [...swapped], ...extra });
    // An operation covers tokens a..b; brackets right around it disappear with it.
    const fold = (a, b, p) => {
      while (T[a - 1] === "(" && T[b] === ")") { a--; b++; }
      for (let i = folded.length; i--;) if (folded[i].a >= a && folded[i].b <= b) folded.splice(i, 1);
      const name = "P" + ++count;
      folded.push({ a, b, name, words: word(p) });
      return name;
    };
    let raw = 0;
    const add = (x, y, sign) => {
      const res = { ...x.p };
      for (const k in y.p) res[k] = (res[k] || 0) + sign * y.p[k];
      const keys = [...new Set([...terms(x.p), ...terms(y.p)].map(([k]) => k))].sort(less), cols = keys.filter((k) => keys.length === 1 || x.p[k] || y.p[k]), alike = cols.filter((k) => x.p[k] && y.p[k]), zero = cols.filter((k) => !res[k]);
      const stage = { kind: "add", sign, cols, x: cols.map((k) => x.p[k] || null), y: cols.map((k) => y.p[k] ? sign * y.p[k] : null), sum: cols.map((k) => res[k] || 0) };
      const p = Object.fromEntries(Object.entries(res).filter(([, c]) => c)), op = sign > 0 ? ["Cộng", "Add"] : ["Trừ", "Subtract"], easy = terms(x.p).length + terms(y.p).length <= 2;
      if (!easy) snap([`${op[0]} hai đa thức`, `${op[1]} two polynomials`], [`Xếp các hạng tử <b>cùng phần biến</b> vào chung một cột.${sign < 0 ? " Phép trừ thì đổi dấu mọi hạng tử của đa thức sau." : ""}`, `Put terms with the <b>same variables</b> in one column.${sign < 0 ? " For a subtraction, flip every sign of the second one." : ""}`], [9, 10, 11], { stage });
      const name = fold(x.a, y.b, p);
      snap([`${name} = ${word(p)}`, `${name} = ${word(p)}`], alike.length ? [`Cộng hệ số trong từng cột: ${alike.length} cột có hai số.${zero.length ? " Cột nào ra 0 thì <b>biến mất</b>." : ""} Gọi kết quả là <b>${name}</b>.`, `Add the coefficients in each column: ${S(alike.length, "column")} ${alike.length === 1 ? "has" : "have"} two numbers.${zero.length ? " A column that adds up to 0 <b>disappears</b>." : ""} Call the result <b>${name}</b>.`] : [`Không có hạng tử nào cùng phần biến, nên chỉ đặt chúng cạnh nhau. Gọi kết quả là <b>${name}</b>.`, `No two terms have the same variables, so they just stand side by side. Call the result <b>${name}</b>.`], [9, 10, 11, 12], { stage: { ...stage, done: true } });
      return { a: x.a, b: y.b, p, raw: x.raw + y.raw };
    };
    const mul = (x, y) => {
      const L = terms(x.p), M = terms(y.p), res = {}, cells = L.map(([k, c]) => M.map(([q, d]) => { const key = [...vars(k), ...vars(q)].sort().join("*"); res[key] = (res[key] || 0) + c * d; return [key, c * d]; }));
      const all = cells.flat(), twins = [...new Set(all.map(([k]) => k))].filter((k) => all.filter(([q]) => q === k).length > 1), p = Object.fromEntries(Object.entries(res).filter(([, c]) => c)), n = all.length, stage = { kind: "mul", L, M, cells }, zero = twins.filter((k) => !res[k]);
      if (n > 1) snap([`Nhân: ${L.length} × ${M.length} = ${n} tích`, `Multiply: ${L.length} × ${M.length} = ${n} products`], ["Mỗi hạng tử bên trái phải nhân với <b>từng hạng tử</b> ở hàng trên. Lập bảng để không sót cặp nào.", "Each term on the left must meet <b>every term</b> along the top. A table makes sure no pair is forgotten."], [5, 6, 7], { stage: { ...stage, empty: true } });
      if (twins.length) snap(["Điền các tích", "Fill in the products"], [`Nhân hệ số, gộp biến rồi <b>xếp theo chữ cái</b>. Nhờ vậy nhận ra ngay các tích cùng phần biến (viền đỏ).`, "Multiply the coefficients, join the variables and <b>sort them by letter</b>. That way products with the same variables stand out (red edge)."], [7], { stage: { ...stage, twins } });
      const name = fold(x.a, y.b, p);
      snap([`${name} = ${word(p)}`, `${name} = ${word(p)}`], twins.length ? [`Gộp các tích cùng phần biến${zero.length ? ", cặp nào ra 0 thì <b>triệt tiêu</b>" : ""}. Còn lại ${terms(p).length} hạng tử, gọi là <b>${name}</b>.`, `Merge products with the same variables${zero.length ? "; a pair that adds up to 0 <b>cancels</b>" : ""}. What remains has ${S(terms(p).length, "term")}; call it <b>${name}</b>.`] : n > 1 ? [`Nhân hệ số, gộp biến và <b>xếp theo chữ cái</b>. Không có hai tích nào giống nhau. Gọi kết quả là <b>${name}</b>.`, `Multiply the coefficients, join the variables and <b>sort them by letter</b>. No two products are alike. Call the result <b>${name}</b>.`] : [`Phép * làm trước phép cộng, trừ. Nhân hệ số, gộp biến: chỉ có một tích. Gọi là <b>${name}</b>.`, `The * goes before plus and minus. Multiply the coefficients and join the variables: just one product. Call it <b>${name}</b>.`], [7, 8], { stage: { ...stage, twins, done: terms(p) } });
      return { a: x.a, b: y.b, p, raw: x.raw * y.raw };
    };
    const factor = () => {
      const a = pos, t = T[pos++];
      if (t === "(") { const e = expr(); pos++; return { ...e, a, b: pos }; }
      const p = /^\d/.test(t) ? { "": Number(t) } : t in known ? { "": known[t] } : { [t]: 1 };
      return { a, b: pos, p, raw: 1 };
    };
    const term = () => { let x = factor(); while (T[pos] === "*") { pos++; x = mul(x, factor()); } return x; };
    const expr = () => { let x = term(); while (T[pos] === "+" || T[pos] === "-") { const sign = T[pos++] === "+" ? 1 : -1; x = add(x, term(), sign); } return x; };
    if (used.length) {
      T.forEach((t, k) => { if (t in known) swapped.add(k); });
      snap([`${used.map((k) => `${k} = ${known[k]}`).join(", ")}: thay ngay khi đọc`, `${used.map((k) => `${k} = ${known[k]}`).join(", ")}: replace on reading`], ["Biến đã có giá trị thì đọc như <b>một con số</b>. Biến chưa biết thì là hạng tử 1 × chính nó.", "A variable with a given value is read as <b>a plain number</b>. An unknown one is the term 1 × itself."], [0, 2, 3, 4], { fresh: [...swapped] });
    }
    const top = expr(), end = terms(top.p).filter(([, c]) => c), answer = end.map(([k, c]) => [c, ...vars(k)].join("*")), push = (part, title, words, extra = {}) => steps.push({ part, title, text: words, folded: [], swapped: [], ...extra });
    const at = (f) => T.flatMap((t, k) => f(t) ? [k] : []);
    push(0, ["Máy tính biết giữ lại biến", "A calculator that keeps variables"], free.length ? [`Rút gọn biểu thức. ${used.length ? `Đã cho ${used.map((k) => `<b>${k} = ${known[k]}</b>`).join(", ")}. ` : ""}Còn <b>${free.join(", ")}</b> không có giá trị, nên phải <b>giữ nguyên</b> trong kết quả.`, `Simplify the expression. ${used.length ? `We are given ${used.map((k) => `<b>${k} = ${known[k]}</b>`).join(", ")}. ` : ""}<b>${free.join(", ")}</b> ${free.length === 1 ? "has" : "have"} no value and must <b>stay</b> in the result.`] : ["Rút gọn biểu thức. Biến nào không cho giá trị thì giữ nguyên. Ở đây mọi thứ đều là số.", "Simplify the expression. Variables without a value stay as they are. Here everything is a number."], { mark: at((t) => isName(t)) });
    push(0, ["Kết quả là danh sách hạng tử", "The result is a list of terms"], ["Mỗi hạng tử viết là <b>hệ số * biến * biến</b>, các biến theo thứ tự chữ cái. Nhiều biến đứng trước, cùng số biến thì theo chữ cái, hệ số 0 thì bỏ.", "Each term is written <b>coefficient * variable * variable</b>, variables in letter order. More variables come first, ties go by letter, zero coefficients are dropped."], { form: true });
    push(1, ["Tính như máy tính thường?", "Compute as usual?"], free.length ? [`Máy tính thường cần mỗi bước ra <b>một con số</b>. Gặp ${free[0]} là dừng: không biết nó bằng bao nhiêu.`, `A normal calculator needs <b>one number</b> after each step. At ${free[0]} it is stuck: the value is unknown.`] : ["Ở đây thì được, vì mọi thứ là số. Nhưng chỉ cần một biến không có giá trị là máy tính thường bó tay.", "Here that works, since all is numbers. But a single variable without a value stops a normal calculator."], { bad: at((t) => free.includes(t)), stuck: free[0] });
    push(1, ["Phá ngoặc rồi viết hết ra?", "Expand and write it all down?"], [top.raw === end.length ? `Phá hết ngoặc được ${top.raw} tích, đúng bằng số hạng tử cuối. Nhưng thường thì không vậy: x * y và y * x là một, phải nhận ra để <b>gộp</b>, rồi còn phải sắp thứ tự.` : `Phá hết ngoặc được <b>${top.raw}</b> tích, trong khi kết quả chỉ có <b>${end.length}</b> hạng tử. Chữ viết khác nhau như x * y và y * x là một, phải nhận ra để <b>gộp</b>.`, top.raw === end.length ? `Expanding gives ${S(top.raw, "product")}, the same as the final number of terms. That is not typical: x * y and y * x are one term, must be recognised and <b>merged</b>, and then sorted.` : `Expanding gives <b>${top.raw}</b> product${top.raw === 1 ? "" : "s"}, while the result has only <b>${end.length}</b> term${end.length === 1 ? "" : "s"}. Different spellings such as x * y and y * x are one term and must be <b>merged</b>.`], { counts: [top.raw, end.length] });
    push(2, ["Mọi mảnh đều là một đa thức", "Every piece is a polynomial"], ["Số, biến, ngoặc đều được giữ dưới cùng một dạng: bảng <b>nhóm biến → hệ số</b>. Nhóm biến xếp theo chữ cái, nên a * b và b * a là cùng một dòng.", "Numbers, variables and brackets all take the same form: a map from <b>variables → coefficient</b>. Variables are sorted, so a * b and b * a are the same entry."], { form: true, lines: [0, 2, 4] });
    push(2, ["Ba hàm lo thứ tự phép tính", "Three functions handle the order"], ["<b>expr</b> cộng trừ các term. <b>term</b> nhân các factor. <b>factor</b> là số, biến hoặc cả một ngoặc. Nhờ vậy * luôn làm trước, còn ngoặc làm trước nữa.", "<b>expr</b> adds and subtracts terms. <b>term</b> multiplies factors. A <b>factor</b> is a number, a variable or a whole bracket. So * goes first, and brackets even earlier."], { lines: [0, 1, 5, 9], tiers: true });
    steps.push(...run);
    const last = { final: end, swapped: [...swapped], result: answer };
    push(3, [`Kết quả: ${end.length} hạng tử`, `Result: ${S(end.length, "term")}`], end.length ? ["Bỏ hệ số 0, xếp nhiều biến lên trước, cùng bậc thì theo chữ cái, số đứng cuối. Hệ số luôn được viết ra, kể cả 1.", "Drop zero coefficients, put more variables first, order ties by letter, and the plain number last. The coefficient is always written, even a 1."] : ["Mọi hạng tử đã triệt tiêu, nên trả về <b>danh sách rỗng</b>, không phải 0.", "Every term cancelled out, so return an <b>empty list</b>, not a 0."], { ...last, lines: [13] });
    push(3, ["Chi phí", "Cost"], ["Đọc biểu thức một lượt. Tốn nhất là phép nhân: p hạng tử với q hạng tử cần <b>p × q</b> tích. Tổng cộng phụ thuộc vào độ lớn của các đa thức sinh ra.", "The expression is read once. Multiplying costs the most: p terms by q terms need <b>p × q</b> products. In total it depends on how large the polynomials get."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chọn đúng <b>kiểu dữ liệu cho mọi giá trị trung gian</b> thì bài khó thành máy tính quen thuộc: chỉ cần viết lại phép cộng và phép nhân cho đa thức.", "With the right <b>type for every intermediate value</b>, this becomes the familiar calculator: we only rewrite plus and times for polynomials."], last);
    const live = Math.max(0, ...run.map((s) => s.folded.length)), tableRows = Math.max(1, ...run.map((s) => s.stage?.kind === "mul" ? s.stage.L.length : 2));
    return { answer, steps, T, known, live, tableRows };
  },

  draw(st, g, { T, known, live, tableRows }) {
    const { W } = g, z = W > 640 ? 1.25 : 1, h = 30 * z, size = 17 * z, gap = 4;
    const plain = (w) => z * (w === "(" || w === ")" ? 13 : Math.max(24, w.length * 9.2 + 12));
    // Slightly too long for one row: squeeze it instead of wrapping one or two tokens.
    const total = T.reduce((sum, w) => sum + plain(w) + gap, 0), squeeze = total > W - 8 && total * .84 < W - 8 ? (W - 10) / total : 1, wide = (w) => plain(w) * squeeze - (squeeze < 1 ? gap * (1 - squeeze) : 0);
    const items = [];
    for (let k = 0; k < T.length; k++) {
      const f = st.folded.find((x) => x.a === k);
      if (f) { items.push({ w: f.name, k, f }); k = f.b - 1; } else items.push({ w: st.swapped.includes(k) ? String(known[T[k]]) : T[k], k });
    }
    const lay = (list) => { const rows = [[]]; let x = 0; for (const it of list) { const w = wide(it.w); if (x && x + w > W - 8) { rows.push([]); x = 0; } rows.at(-1).push({ ...it, x: x + w / 2, w2: w }); x += w + gap; } return rows; };
    const fullRows = lay(T.map((w, k) => ({ w, k }))).length;
    lay(items).forEach((row, r) => {
      const span = row.at(-1).x + row.at(-1).w2 / 2, x0 = (W - span) / 2, y = 20 * z + r * (h + 8);
      for (const it of row) {
        const paren = it.w === "(" || it.w === ")", bad = st.bad?.includes(it.k), mark = st.mark?.includes(it.k), fresh = st.fresh?.includes(it.k), sub = st.swapped.includes(it.k), given = mark && T[it.k] in known, c = it.f ? "g2" : bad ? "red" : fresh ? "red" : sub || given ? "g4" : mark ? "g3" : "line";
        g.box("t" + it.k, x0 + it.x, y, it.w2, h, { t: it.w, size: paren ? 20 * z : size, c, fill: c === "line" ? paren ? "none" : "pane" : "tint", edge: paren ? 0 : 1, on: fresh || bad, bold: !!it.f, r: 5 });
      }
    });
    let y = 20 * z + fullRows * (h + 8) + 2;
    // Names of the polynomials now standing in the expression.
    const recent = st.folded.length ? Math.max(...st.folded.map((f) => +f.name.slice(1))) : 0;
    [...st.folded].sort((a, b) => a.a - b.a).forEach((f, i) => { const now = +f.name.slice(1) === recent && st.stage?.done; g.text("d" + f.name, W / 2, y + i * 24, `${f.name} = ${f.words}`, { c: "g2", bold: !!now, size: Math.min(17, (W - 10) / (f.words.length + 5) / .5) }); });
    y += live * 24 + 14;
    const fitText = (w, s, max) => Math.min(max, w * 1.55 / Math.max(2, s.length)), s = st.stage, rh = 40 * Math.min(z, 1.15), bh = rh - 6, show = POLYTERM;
    if (s?.kind === "mul") {
      const n = s.M.length, head = Math.min(96, W / (n + 1.6)), cw = Math.min(side(W) ? 130 : 100, (W - head - 16) / n), x0 = (W - head - n * cw) / 2, X = (j) => x0 + head + (j + .5) * cw, Y = (i) => y + rh * (i + 1.5);
      g.text("times", x0 + head / 2, y + rh / 2, "×", { size: 22, c: "ink" });
      s.M.forEach(([k, c], j) => { const t = show(k, c); g.box("hm" + j, X(j), y + rh / 2, cw - 8, bh, { t, size: fitText(cw - 8, t, 18), c: "g1", fill: "tint" }); });
      s.L.forEach(([k, c], i) => { const t = show(k, c); g.box("hl" + i, x0 + head / 2, Y(i), head - 8, bh, { t, size: fitText(head - 8, t, 18), c: "g0", fill: "tint" }); });
      s.cells.forEach((row, i) => row.forEach(([k, c], j) => { const t = show(k, c), twin = s.twins?.includes(k); g.box(`c${i}_${j}`, X(j), Y(i), cw - 8, bh, { t: s.empty ? "?" : t, size: fitText(cw - 8, t, 18), c: twin ? "red" : "line", on: twin && !s.empty, ink: s.empty ? "soft" : undefined }); }));
      if (s.done) {
        const yr = Y(s.L.length) + 12, m = s.done.length, rw = Math.min(110, (W - 34) / m), xr = (W - m * rw - 24) / 2 + 24;
        g.text("eq", xr - 14, yr, "=", { size: 22, c: "ink" });
        s.done.forEach(([k, c], i) => { const t = show(k, c), src = s.cells.flatMap((row, a) => row.map(([q], b) => q === k ? [X(b), Y(a)] : null)).find(Boolean); g.box("r" + (k || "1"), xr + (i + .5) * rw, yr, rw - 8, bh, { t, size: fitText(rw - 8, t, 18), c: "g2", fill: "tint", bold: true, from: src }); });
      }
    } else if (s?.kind === "add") {
      const n = s.cols.length, cw = Math.min(110, (W - 34) / n), x0 = (W - n * cw - 24) / 2 + 24, X = (i) => x0 + (i + .5) * cw;
      g.text("sg", x0 - 13, y + rh * 1.5, "+", { size: 22, c: "ink" });
      [s.x, s.y].forEach((row, r) => row.forEach((c, i) => { if (c !== null) { const t = show(s.cols[i], c), two = s.x[i] !== null && s.y[i] !== null; g.box(`a${r}_${i}`, X(i), y + rh * (r + .5), cw - 8, bh, { t, size: fitText(cw - 8, t, 18), c: r ? "g1" : "g0", fill: "tint", on: two }); } }));
      if (s.done) {
        g.line("bar", x0 - 20, y + rh * 2 + 3, x0 + n * cw, y + rh * 2 + 3, { c: "ink", w: 2 });
        g.text("eq", x0 - 13, y + rh * 2.5 + 8, "=", { size: 22, c: "ink" });
        s.sum.forEach((c, i) => { const t = c ? show(s.cols[i], c) : "0"; g.box("r" + (s.cols[i] || "1"), X(i), y + rh * 2.5 + 8, cw - 8, bh, { t, size: fitText(cw - 8, t, 18), c: c ? "g2" : "line", fill: c ? "tint" : "pane", bold: !!c, dim: c ? 0 : .6, from: [X(i), y + rh * .5] }); if (!c) g.line("rx" + i, X(i) - 14, y + rh * 2.5 + 16, X(i) + 14, y + rh * 2.5, { c: "red", layer: 2 }); });
      }
    } else if (st.form) {
      const rows = [["-3*a*b", ["hệ số -3, biến a, b", "coefficient -3, variables a, b"]], ["1*c", ["hệ số 1, biến c", "coefficient 1, variable c"]], ["14", ["hệ số 14, không có biến", "coefficient 14, no variables"]]];
      g.text("ft", W / 2, y - 6, ["Ba hạng tử mẫu", "Three sample terms"], { bold: true, c: "ink" });
      rows.forEach(([a, b], i) => { const yy = y + 28 + i * 44; g.box("fo" + i, W / 2 - 108, yy, 92, 34, { t: a, size: 17, c: "g2", fill: "tint" }); g.text("fw" + i, W / 2 - 52, yy, b, { a: "start", c: "ink" }); });
    } else if (st.tiers) {
      [["expr", "P + P - P", "g2"], ["term", "P * P", "g1"], ["factor", ["số, biến, ( … )", "number, name, ( … )"], "g0"]].forEach(([a, b, c], i) => {
        const yy = y - 4 + i * 58, w = 290 - i * 16;
        g.box("ti" + i, W / 2, yy, w, 40, { c, fill: "tint" });
        g.text("tn" + i, W / 2 - w / 2 + 12, yy, a, { a: "start", bold: true, c, size: 17 });
        g.text("tw" + i, W / 2 + w / 2 - 12, yy, b, { a: "end", c: "ink", size: 15 });
        if (i) g.line("tl" + i, W / 2, yy - 38, W / 2, yy - 21, { arrow: true });
      });
    } else if (st.counts) {
      const yy = y + 24, box = (key, x, k, c, words) => { g.box(key, x, yy, 76, 52, { t: String(k), size: 26, c, fill: "tint", on: true, bold: true }); g.text(key + "t", x, yy + 44, words, { c: "ink" }); };
      box("raw", W / 2 - 84, st.counts[0], "red", ["tích thô", "raw products"]);
      box("fin", W / 2 + 84, st.counts[1], "g2", ["hạng tử cuối", "final terms"]);
      g.line("rf", W / 2 - 38, yy, W / 2 + 38, yy, { arrow: true });
      g.text("rw", W / 2, yy - 16, ["gộp", "merge"], { size: 14 });
    } else if (st.stuck) {
      g.box("st", W / 2 - 50, y + 24, 60, 48, { t: st.stuck, size: 24, c: "red", fill: "tint", on: true });
      g.text("sq", W / 2 + 26, y + 24, "= ?", { size: 26, c: "red", bold: true });
    } else if (st.final) {
      const m = st.final.length, cw = Math.min(side(W) ? 130 : 104, (W - 4) / Math.max(1, m)), x0 = (W - m * cw) / 2, yy = y - live * 24 + 40;
      if (!m) g.box("none", W / 2, yy, 90, 44, { t: "[ ]", size: 24, c: "g2", fill: "tint", on: true });
      let from = 0;
      st.final.forEach(([k], i) => {
        const deg = k ? k.split("*").length : 0, next = i + 1 < m && st.final[i + 1][0] ? st.final[i + 1][0].split("*").length : 0, t = st.result[i];
        g.box("r" + (k || "1"), x0 + (i + .5) * cw, yy, cw - 8, 42, { t, size: fitText(cw - 8, t, 19), c: "g2", fill: "tint", bold: true });
        if (i + 1 === m || next !== deg) {
          const a = x0 + from * cw + 6, b = x0 + (i + 1) * cw - 6;
          g.line("dg" + deg, a, yy + 32, b, yy + 32, { c: "g3", w: 3 });
          g.text("dt" + deg, (a + b) / 2, yy + 48, deg ? [`${deg} biến`, `${deg} var${deg === 1 ? "" : "s"}`] : ["số", "number"], { c: "g3", size: 14, bold: true });
          from = i + 1;
        }
      });
    }
    g.text("floor", 0, y + rh * (tableRows + 2) + 14, "");
  },
};
const side = (W) => W > 640;
function POLYTERM(key, c) { return key ? (c === 1 ? "" : c === -1 ? "-" : String(c)) + key.replace(/\*/g, "·") : String(c); }
