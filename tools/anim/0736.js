const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 736, Parse Lisp Expression. The expression is read from left to right, every finished bracket collapses into its value, and a stack of scopes shows which let owns each variable. Viewers play, pause, step or scrub, switch language, change speed and try random expressions. It reads like a small interpreter visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(let x 2 y 5 (add (let x 3 (mult x y)) x))"] },
    deep: { name: ["Ba let lồng nhau", "Nested lets"], input: ["(let x 2 (add (let x 3 (let x 4 x)) x))"] },
    order: { name: ["Gán lần lượt", "One after another"], input: ["(let x 1 y 2 x (add x y) (add x y))"] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), pick = (x) => x[R(x.length)];
    const leaf = (vars) => vars.length && R(3) ? pick(vars) : String(R(10) - 2);
    const expr = (d, vars) => {
      if (!d || d < 3 && !R(3)) return leaf(vars);
      if (d === 3 || !R(2)) {
        const names = [], n = 1 + R(2);
        let out = "(let";
        for (let k = 0; k < n; k++) { const v = pick(["x", "y", "z"]); out += ` ${v} ${R(4) ? leaf([...vars, ...names]) : expr(1, [...vars, ...names])}`; names.push(v); }
        return `${out} ${expr(d - 1, [...vars, ...names])})`;
      }
      return `(${pick(["add", "mult"])} ${expr(d - 1, vars)} ${expr(d - 1, vars)})`;
    };
    let s;
    do s = expr(3, []); while (s.length < 22 || s.length > 46);
    return [s];
  },
  code: [
    "def parse():",
    '    if s[pos] != "(":',
    "        token = read_token()",
    ["        return int(token) if is_number(token) else lookup(token)  # tìm từ tầng trên cùng", "        return int(token) if is_number(token) else lookup(token)  # search from the top scope"],
    "    op = read_token()",
    '    if op in ("add", "mult"):',
    "        a = parse(); b = parse()",
    '        return a + b if op == "add" else a * b',
    ["    scopes.append({})                  # let: thêm một tầng mới", "    scopes.append({})                  # let: a new scope on top"],
    ["    while next_is_name_with_value():   # tên đứng ngay trước ) không phải phép gán", "    while next_is_name_with_value():   # a name right before ) is no assignment"],
    "        name = read_token()",
    "        scopes[-1][name] = parse()",
    "    value = parse()",
    "    scopes.pop(); return value",
  ],

  record([s]) {
    const T = s.match(/[()]|[^\s()]+/g), steps = [], isName = (w) => /^[a-z]/.test(w), sign = { add: "+", mult: "×" };
    // One dictionary for everything, to show where that goes wrong.
    const flat = (src) => {
      const t = src.match(/[()]|[^\s()]+/g), all = {}, log = {};
      let p = 0;
      const go = () => {
        if (t[p] !== "(") { const w = t[p++]; return isName(w) ? all[w] : Number(w); }
        const op = t[p + 1]; p += 2;
        if (op !== "let") { const a = go(), b = go(); p++; return op === "add" ? a + b : a * b; }
        while (isName(t[p]) && t[p + 1] !== ")") { const w = t[p++]; all[w] = go(); (log[w] ||= []).push(all[w]); }
        const v = go(); p++; return v;
      };
      return [go(), log];
    };
    let pos = 0, deepest = 1, widest = 1;
    const scopes = [], frames = [], folded = [], owner = {}, run = [];
    const snap = (title, text, lines, extra = {}) => {
      deepest = Math.max(deepest, frames.length); widest = Math.max(widest, scopes.length);
      run.push({ part: 2, title, text, lines, pos, scopes: scopes.map((x) => ({ ...x })), frames: frames.map((f) => ({ ...f, args: [...f.args] })), folded: folded.map((f) => [...f]), owner: { ...owner }, live: true, ...extra });
    };
    const ord = (k) => [`tầng ${k + 1}`, `scope ${k + 1}`];
    const parse = (quiet) => {
      const at = pos;
      if (T[at] !== "(") {
        pos++;
        const f = frames[frames.length - 1], w = T[at];
        if (!isName(w)) {
          const v = Number(w);
          if (f && f.op !== "let") f.args.push(v); else if (f && !quiet) f.args = [v];
          if (!quiet) snap([`Đọc số ${v}`, `Read the number ${v}`], f?.op === "let" ? ["Đây là biểu thức cuối của let, nên giá trị của let chính là nó.", "This is the last expression of the let, so it is the value of the let."] : f ? [f.args.length === 1 ? `Số thứ nhất của ${f.op} là ${v}. Còn chờ số thứ hai.` : `Số thứ hai của ${f.op} là ${v}. Đủ hai số rồi.`, f.args.length === 1 ? `The first number of ${f.op} is ${v}. The second one is still to come.` : `The second number of ${f.op} is ${v}. Both are here now.`] : ["Cả biểu thức chỉ là một số.", "The whole expression is one number."], [1, 2, 3], { hot: [at] });
          return v;
        }
        let k = scopes.length - 1;
        const miss = [];
        while (!(w in scopes[k])) miss.push(k--);
        const v = scopes[k][w];
        owner[at] = k;
        if (f.op !== "let") f.args.push(v); else if (!f.name) f.args = [v];
        const top = !miss.length;
        const last = f.op === "let" && !f.name ? ["Tên này đứng ngay trước dấu ) nên là biểu thức cuối, không phải phép gán. ", "This name sits right before the ), so it is the last expression, not an assignment. "] : ["", ""];
        snap([`Tra ${w}: được ${v}`, `Look up ${w}: it is ${v}`], [last[0] + (top ? `Tìm từ tầng <b>trên cùng</b>: ${w} có ngay ở đó.` : `Tầng trên cùng không có ${w}, nên tìm <b>xuống dưới</b> và gặp ở ${ord(k)[0]}.`), last[1] + (top ? `Search from the <b>top</b> scope: ${w} is right there.` : `The top scope has no ${w}, so search <b>downwards</b> and find it in ${ord(k)[1]}.`)], [1, 2, 3], { hot: [at], found: k, miss, calc: [{ t: `${w} = <strong>${v}</strong>`, c: SHADE[k % 4] }] });
        return v;
      }
      const op = T[pos + 1];
      pos += 2;
      const f = { op, args: [], name: null };
      frames.push(f);
      if (op !== "let") {
        snap([`Mở phép ${op}`, `Open ${op}`], [`Chưa tính được: ${op} cần <b>hai số</b>. Để nó chờ, đi tính từng số.`, `It cannot be worked out yet: ${op} needs <b>two numbers</b>. Let it wait and find them.`], [4, 5, 6], { hot: [at, at + 1] });
        const a = parse(), b = parse(), v = op === "add" ? a + b : a * b;
        pos++;
        frames.pop();
        const up = frames[frames.length - 1];
        if (up && up.op !== "let") up.args.push(v); else if (up && !up.name) up.args = [v];
        folded.push([at, pos, v]);
        snap([`Đóng ${op}: ${a} ${sign[op]} ${b < 0 ? `(${b})` : b} = ${v}`, `Close ${op}: ${a} ${sign[op]} ${b < 0 ? `(${b})` : b} = ${v}`], [`Đủ hai số rồi. Cả cụm ngoặc rút lại thành <b>${v}</b>.${up ? ` Phép ${up.op} bên ngoài dùng tiếp số này.` : ""}`, `Both numbers are known. The whole bracket shrinks to <b>${v}</b>.${up ? ` The ${up.op} outside takes it from here.` : ""}`], [6, 7], { chip: at });
        return v;
      }
      scopes.push({});
      const mine = scopes.length - 1;
      snap(["Mở let: thêm một tầng", "Open let: add a scope"], [mine ? "Đặt một tầng trống <b>lên trên</b>. Biến gán trong let này nằm ở đây, tầng dưới vẫn nguyên vẹn." : "Đặt một tầng trống. Biến gán trong let này sẽ nằm ở đây.", mine ? "Put an empty scope <b>on top</b>. Variables of this let go here, and the scopes below stay untouched." : "Put down an empty scope. Variables of this let will go here."], [4, 8], { hot: [at, at + 1] });
      while (isName(T[pos]) && T[pos + 1] !== ")") {
        const n = pos++, w = T[n], simple = T[pos] !== "(" && !isName(T[pos]);
        owner[n] = mine;
        f.name = w;
        if (!simple) snap([`Sắp gán ${w}`, `About to set ${w}`], [`Phải tính vế sau trước đã, rồi mới ghi vào ${w}.`, `Work out what follows first, then store it in ${w}.`], [9, 10], { hot: [n] });
        const had = scopes[mine][w], below = scopes.slice(0, mine).some((x) => w in x), v = parse(true);
        f.name = null;
        scopes[mine][w] = v;
        snap([`Gán ${w} = ${v}`, `Set ${w} = ${v}`], had !== undefined ? [`${w} đã có ở tầng này (${had}), nên giá trị mới <b>ghi đè</b> lên.`, `${w} is already in this scope (${had}), so the new value <b>replaces</b> it.`] : below ? [`Ghi vào tầng trên cùng. ${w} ở tầng dưới <b>bị che</b>, nhưng không mất.`, `Write it in the top scope. The ${w} below is <b>hidden</b>, not lost.`] : [`Ghi ${w} vào tầng trên cùng. Từ đây trở đi trong let này, ai cũng dùng được ${w}.`, `Write ${w} in the top scope. The rest of this let can use ${w} from now on.`], [9, 10, 11], { hot: simple ? [n, n + 1] : [n], found: mine });
      }
      const v = parse();
      pos++;
      scopes.pop();
      frames.pop();
      const up = frames[frames.length - 1];
      if (up && up.op !== "let") up.args.push(v); else if (up && !up.name) up.args = [v];
      folded.push([at, pos, v]);
      snap([`Đóng let: được ${v}`, `Close let: it is ${v}`], mine ? [`Lấy giá trị cuối, rồi <b>bỏ tầng trên cùng</b>. Các biến bị che lại hiện ra như cũ.`, `Keep the last value, then <b>remove the top scope</b>. Hidden variables show again as they were.`] : ["Lấy giá trị cuối, rồi bỏ tầng của let này. Không còn tầng nào.", "Keep the last value, then remove the scope of this let. No scope is left."], [12, 13], { chip: at });
      return v;
    };
    const answer = parse(), [wrong, table] = flat(s), lets = T.filter((w) => w === "let").length;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pos: 0, folded: [], owner: {}, scopes: [], frames: [], ...extra });
    const idx = (w) => T.flatMap((x, k) => x === w ? [k] : []);

    push(0, ["Tính một biểu thức trong ngoặc", "Work out a bracketed expression"], [`Ngôn ngữ nhỏ này viết phép tính <b>đằng trước</b>: (add 1 2) là 1 + 2, (mult 3 4) là 3 × 4. Cụm này bằng mấy?`, `This small language puts the operation <b>first</b>: (add 1 2) is 1 + 2, (mult 3 4) is 3 × 4. What is this one worth?`], { mark: [...idx("add"), ...idx("mult")], forms: [0, 1] });
    if (lets) {
      push(0, ["let đặt tên cho giá trị", "let gives names to values"], ["(let x 2 … cuối): gán các cặp <b>tên, giá trị</b> theo thứ tự, rồi trả về biểu thức <b>cuối cùng</b>.", "(let x 2 … last): set the <b>name, value</b> pairs in order, then return the <b>last</b> expression."], { mark: idx("let"), forms: [2] });
      push(0, ["Mỗi let là một vùng riêng", "Every let is its own area"], ["Biến gán trong let chỉ sống tới dấu ) của nó. Trùng tên thì tính theo let <b>gần nhất bên trong</b>. Hai chữ x giống nhau có thể mang giá trị khác nhau.", "A variable lives only until the ) of its let. When names clash, the <b>innermost</b> let wins. So two equal x's may hold different values."], { mark: T.flatMap((w, k) => isName(w) && !["let", "add", "mult"].includes(w) ? [k] : []), forms: [2] });
    } else push(0, ["Ngoặc có thể lồng nhau", "Brackets can be nested"], ["Mỗi chỗ của số đều có thể là một ngoặc khác. Ngoài ra còn có let để đặt tên biến.", "Any number can be another bracket instead. There is also let, which names variables."], { mark: idx("("), forms: [2] });

    const shut = T.indexOf(")"), open = T.lastIndexOf("(", shut), inner = T.slice(open, shut + 1).join(" ").replace("( ", "(").replace(" )", ")"), span = [...Array(shut - open + 1).keys()].map((k) => k + open);
    const lone = T.slice(open + 2, shut).filter((w, k, a) => isName(w) && T[open + 1] !== "let");
    push(1, ["Tính ngoặc trong cùng trước?", "Innermost bracket first?"], lone.length ? [`Ngoặc đóng sớm nhất là <b>${inner}</b>. Nhìn riêng nó thì ${lone[0]} bằng mấy? <b>Không biết</b>: giá trị nằm ở let bên ngoài.`, `The first bracket to close is <b>${inner}</b>. On its own, what is ${lone[0]}? <b>No idea</b>: the value sits in a let outside.`] : [`Ngoặc đóng sớm nhất là <b>${inner}</b>. Cái này tính riêng được, nhưng chỉ cần bên trong có biến của let ngoài, như (add x 1), là bó tay.`, `The first bracket to close is <b>${inner}</b>. This one works alone, but with a variable of an outer let inside, like (add x 1), we are stuck.`], { bad: span });
    if (wrong !== answer) push(1, ["Một bảng biến chung cho tất cả?", "One shared table of variables?"], [`let bên trong ghi đè biến cùng tên, ra ngoài rồi vẫn còn giá trị mới. Cách này cho <b>${wrong}</b>, đáp án đúng là ${answer}.`, `An inner let overwrites the variable of the same name, and the new value stays after it closes. This way gives <b>${wrong}</b>; the right answer is ${answer}.`], { table, mark: T.flatMap((w, k) => isName(w) && !["let", "add", "mult"].includes(w) ? [k] : []), calc: [{ t: [`Chung một bảng: <strong>${wrong}</strong>`, `One shared table: <strong>${wrong}</strong>`], c: "red" }, { t: [`Đúng: <strong>${answer}</strong>`, `Right: <strong>${answer}</strong>`], c: "g2" }] });
    else push(1, ["Một bảng biến chung cho tất cả?", "One shared table of variables?"], [`Ở đây may mắn vẫn ra ${wrong}. Nhưng (let x 2 (add (let x 3 x) x)) sẽ ra <b>6</b> thay vì 5: let trong ghi đè x, ra ngoài x vẫn là 3.`, `Here it happens to give ${wrong}. But (let x 2 (add (let x 3 x) x)) would give <b>6</b>, not 5: the inner let overwrites x, and x stays 3 outside.`], { table: { x: [2, 3] }, toy: true, calc: [{ t: [`2 thành 3: <strong>3 + 3 = 6</strong>`, `2 became 3: <strong>3 + 3 = 6</strong>`], c: "red" }, { t: [`Đúng: <strong>3 + 2 = 5</strong>`, `Right: <strong>3 + 2 = 5</strong>`], c: "g2" }] });

    push(2, ["Đọc một lượt, giữ hai chồng", "Read once, keep two stacks"], ["Chồng <b>phép đang chờ</b>: ngoặc mở mà chưa đủ số. Chồng <b>tầng biến</b>: mỗi let một tầng. Tra biến từ tầng trên cùng xuống.", "One stack of <b>waiting calls</b>: brackets still missing numbers. One stack of <b>scopes</b>: one per let. Look variables up from the top scope down."], { live: true, lines: [0] });
    steps.push(...run);
    const whole = { owner: { ...owner }, end: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], lets ? ["Mỗi biến được tô theo tầng đã cho nó giá trị. <b>Cùng tên nhưng khác màu</b> là khác biến.", "Each variable wears the colour of the scope that gave its value. <b>Same name, other colour</b> means another variable."] : ["Không có let nào, nên không cần tầng biến. Mọi ngoặc đã rút lại thành một số.", "There is no let, so no scope was needed. All brackets shrank to one number."], whole);
    push(3, ["Chi phí", "Cost"], [`Đọc ${s.length} ký tự một lượt. Mỗi lần tra biến có thể đi qua mọi tầng: thời gian <b>O(n · d)</b>, d là độ sâu lồng nhau. Bộ nhớ <b>O(n)</b>.`, `One pass over ${s.length} characters. A lookup may walk through every scope: <b>O(n · d)</b> time, d being the nesting depth. <b>O(n)</b> memory.`], whole);
    push(3, ["Điều nên nhớ", "What to remember"], ["Ngữ pháp lồng nhau thì hàm đọc cũng <b>gọi lại chính nó</b>. Vùng của biến thì là một <b>chồng</b>: vào thì thêm, ra thì bỏ.", "When the grammar nests, the reader <b>calls itself</b>. When variables have areas, keep a <b>stack</b>: add on the way in, remove on the way out."], whole);
    return { answer, steps, T, deepest, widest };
  },

  draw(st, g, { T, deepest, widest, answer }) {
    const { W } = g, z = W > 640 ? 1.35 : 1, h = 32 * z, size = 17 * z, line = 40 * z;
    const wide = (w) => z * (w === "(" || w === ")" ? 13 : Math.max(24, String(w).length * 9.4 + 12));
    // Place words row by row; the full expression fixes the height, folded parts make later words glide in.
    const lay = (items) => {
      const rows = [[]];
      let x = 0;
      const limit = Math.min(W - 8, 900);
      items.forEach((it, k) => {
        const w = wide(it.w), gap = !k || items[k - 1].w === "(" || it.w === ")" ? 1 : 5;
        const tail = items.slice(k + 1).findIndex((n) => n.w !== ")"), need = w + (tail < 0 ? items.length - k - 1 : tail) * 14 * z + (it.w === "(" ? 44 * z : 0);
        if (x && x + gap + need > limit) { rows.push([]); x = 0; } else x += rows.at(-1).length ? gap : 0;
        rows.at(-1).push({ ...it, x: x + w / 2, width: w });
        x += w;
      });
      return rows;
    };
    const full = lay(T.map((w, k) => ({ w, k }))), span = Math.max(...full.map((r) => r.at(-1).x + r.at(-1).width / 2)), x0 = full.length > 1 ? 4 + Math.max(0, W - 908) / 2 : (W - span) / 2;
    const items = [];
    for (let k = 0; k < T.length; k++) {
      const f = st.folded.filter(([a]) => a === k).sort((a, b) => b[1] - a[1])[0];
      if (f) { items.push({ w: String(f[2]), k, chip: true }); k = f[1] - 1; } else items.push({ w: T[k], k });
    }
    const rows = st.folded.length ? lay(items) : full, y0 = 24 * z;
    rows.forEach((r, a) => r.forEach((it) => {
      const x = x0 + it.x, y = y0 + a * line, paren = it.w === "(" || it.w === ")";
      if (it.chip) { g.box("v" + it.k, x, y, it.width, h, { t: it.w, size, c: "g2", fill: "tint", on: st.chip === it.k, pop: st.chip === it.k, bold: true }); return; }
      const hot = st.hot?.includes(it.k), bad = st.bad?.includes(it.k), mark = st.mark?.includes(it.k), own = st.owner[it.k], c = hot || bad ? "red" : own !== undefined ? SHADE[own % 4] : mark ? "g3" : "line";
      const soft = st.live && it.k < st.pos && !hot && own === undefined;
      g.box("t" + it.k, x, y, it.width, h, { t: it.w, size: paren ? 21 * z : size, c, ink: paren && hot ? "red" : undefined, bold: paren && hot, fill: paren && !bad ? "none" : c === "line" ? "pane" : "tint", edge: paren ? 0 : 1, on: hot && !paren, dim: soft ? .5 : 0, r: 5 });
    }));
    let y = y0 + full.length * line + 4;
    if (st.forms) FORMS.forEach(([a, b], k) => {
      const on = st.forms.includes(k), yy = y + 24 + k * 44 * z;
      g.box("form" + k, W / 2 - 80 * z, yy, 150 * z, 34 * z, { t: a, size: 15 * z, c: on ? "g3" : "line", fill: on ? "tint" : "pane" });
      g.line("fl" + k, W / 2 - 1 * z, yy, W / 2 + 22 * z, yy, { arrow: true, c: on ? "g3" : "soft" });
      g.text("ft" + k, W / 2 + 30 * z, yy, b, { a: "start", size: 15 * z, c: on ? "ink" : "soft" });
    });
    if (st.table) {
      const names = Object.keys(st.table).slice(0, 3);
      g.text("tl", W / 2, y + 12, st.toy ? ["Bảng chung của (let x 2 (add (let x 3 x) x))", "Shared table of (let x 2 (add (let x 3 x) x))"] : ["Bảng chung sau khi chạy", "The shared table after the run"], { bold: true, c: "ink" });
      names.forEach((n, k) => {
        const yy = y + 48 + k * 44, v = st.table[n].slice(-4), all = [n, "=", ...v];
        all.forEach((w, i) => {
          const x = W / 2 + (i - (all.length - 1) / 2) * 46, old = i > 1 && i < all.length - 1;
          if (i < 2) g.text(`tn${k}_${i}`, x, yy, String(w), { size: 18, c: "ink", bold: true });
          else g.box(`tv${k}_${i}`, x, yy, 38, 32, { t: String(w), size: 16, c: old ? "line" : v.length > 1 ? "red" : "g2", fill: old ? "pane" : "tint", dim: old ? .6 : 0 });
          if (old) g.line(`tx${k}_${i}`, x - 14, yy + 9, x + 14, yy - 9, { c: "red", layer: 2 });
        });
      });
    }
    if (st.end) {
      const n = Object.values(st.owner).length;
      g.text("eq", W / 2 - 34, y + 22, "=", { size: 24, c: "ink" });
      g.box("ans", W / 2 + 14, y + 22, Math.max(56, String(answer).length * 13 + 24), 42, { t: String(answer), size: 24, c: "g2", fill: "tint", on: true, bold: true });
      if (n) [...new Set(Object.values(st.owner))].sort().slice(0, 4).forEach((k, i, a) => {
        const x = W / 2 + (i - (a.length - 1) / 2) * 82;
        g.box("leg" + k, x, y + 72, 74, 26, { t: [`tầng ${k + 1}`, `scope ${k + 1}`], size: 14, c: SHADE[k % 4], fill: "tint" });
      });
    }
    const col = Math.min(360, W / 2 - 8), xa = W / 2 - col / 2 - 6, xb = W / 2 + col / 2 + 6, tall = Math.max(deepest, widest), at = (k) => y + 38 + (tall - 1 - k) * 38 * Math.min(z, 1.15), floor = at(0) + 20;
    if (!st.live) { g.text("floor", 0, floor - 6, ""); return; }
    g.text("la", xa, y + 4, ["Phép đang chờ", "Waiting calls"], { bold: true, c: "ink", size: 15 });
    g.text("lb", xb, y + 4, ["Tầng biến", "Scopes"], { bold: true, c: "ink", size: 15 });
    g.line("fa", xa - col / 2, floor, xa + col / 2, floor, { c: "line" });
    g.line("fb", xb - col / 2, floor, xb + col / 2, floor, { c: "line" });
    st.frames.forEach((f, k) => {
      const [a, b] = f.args, sign = f.op === "add" ? "+" : "×";
      const words = f.op === "let" ? f.name ? `let  ${f.name} = ?` : a === undefined ? "let  …" : `let  = ${a}` : `${f.op}  ${a ?? "?"} ${sign} ${b ?? "?"}`;
      g.box("f" + k, xa, at(k), col - 8, 32, { t: words, size: 15, c: f.op === "let" ? "line" : "ink", edge: 1, on: k === st.frames.length - 1 });
    });
    st.scopes.forEach((o, k) => {
      const c = SHADE[k % 4], miss = st.miss?.includes(k), words = Object.entries(o).map(([a, b]) => `${a} = ${b}`).join(",  ") || ["(trống)", "(empty)"];
      g.box("s" + k, xb + 9, at(k), col - 26, 32, { t: words, size: 14, c, fill: "tint", on: st.found === k, dim: miss ? .45 : 0 });
      g.text("sn" + k, xb - col / 2 + 6, at(k), String(k + 1), { c, bold: true, size: 14 });
    });
    if (!st.frames.length) g.text("ea", xa, at(0), ["chưa có", "none"], { size: 14 });
    if (!st.scopes.length) g.text("eb", xb, at(0), ["chưa có", "none"], { size: 14 });
  },
};
const SHADE = ["g0", "g1", "g3", "g4"];
const FORMS = [["(add 1 2)", "1 + 2 = 3"], ["(mult 3 4)", "3 × 4 = 12"], ["(let x 2 y 5 x)", ["x = 2, y = 5, trả x", "x = 2, y = 5, give x"]]];
