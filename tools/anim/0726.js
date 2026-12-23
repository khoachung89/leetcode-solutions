const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 726, Number of Atoms. A chemical formula is read from left to right while a stack of trays collects atoms; closing a parenthesis multiplies the top tray and pours it into the one below. Viewers play, pause, step or scrub, switch language, change speed and try random formulas. It reads like a stack parsing visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["K4(ON(SO3)2)2"] },
    one: { name: ["Một cặp ngoặc", "One pair"], input: ["Mg(OH)2"] },
    twins: { name: ["Thiếu số sau ngoặc", "No number after )"], input: ["((Ab)2Cd)3(H)"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], num = () => pick(["", "", "2", "3", "4"]);
    const part = (d) => d && Math.random() < .5 ? "(" + part(d - 1) + part(d - 1) + ")" + pick(["2", "3", "", "2"]) : pick(["H", "O", "N", "C", "S", "Ca", "Mg"]) + num();
    for (;;) { const f = part(0) + part(2) + part(1); if (f.length > 5 && f.length < 14 && f.includes("(")) return [f]; }
  },
  code: [
    "stack = [Counter()]",
    "while i < len(formula):",
    '    if formula[i] == "(":',
    "        stack.append(Counter()); i += 1",
    '    elif formula[i] == ")":',
    ["        mult, i = read_count(i + 1)      # thiếu số nghĩa là 1", "        mult, i = read_count(i + 1)      # no number means 1"],
    "        inner = stack.pop()",
    "        for atom, cnt in inner.items():",
    "            stack[-1][atom] += cnt * mult",
    "    else:",
    ["        atom, i = read_name(i)           # chữ hoa, rồi các chữ thường", "        atom, i = read_name(i)           # a capital, then small letters"],
    "        cnt, i = read_count(i); stack[-1][atom] += cnt",
    'return "".join(atom + (str(c) if c > 1 else "") for atom, c in sorted(stack[0].items()))',
  ],

  record([f]) {
    const steps = [], tokens = [], num = (x) => x === "" ? 1 : Number(x);
    for (const m of f.matchAll(/([A-Z][a-z]*)(\d*)|\(|\)(\d*)/g)) tokens.push({ at: m.index, len: m[0].length, text: m[0], atom: m[1], cnt: m[1] ? num(m[2]) : 1, mult: m[0][0] === ")" ? num(m[3]) : 0, bare: m[0][0] === ")" && !m[3] });
    // Independent answer: read from the right, keeping the product of all open multipliers.
    const real = {}, flat = {}, mul = [1];
    for (const t of [...tokens].reverse()) { if (t.mult) mul.push(mul[mul.length - 1] * t.mult); else if (t.atom) real[t.atom] = (real[t.atom] || 0) + t.cnt * mul[mul.length - 1]; else mul.pop(); }
    for (const t of tokens) if (t.atom) flat[t.atom] = (flat[t.atom] || 0) + t.cnt;
    const write = (c) => Object.keys(c).sort().map((a) => a + (c[a] > 1 ? c[a] : "")).join(""), answer = write(real), total = Object.values(real).reduce((a, b) => a + b, 0);

    const stack = [{ c: {}, id: 0, from: 0 }], groups = [];
    let id = 1;
    const snap = () => stack.map((s) => ({ id: s.id, c: { ...s.c } }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: null, tok: null, open: groups.map((x) => ({ ...x })), hot: {}, calc: [], ...extra });

    push(0, ["Đếm từng loại nguyên tử", "Count every kind of atom"], [`Cho công thức <b>${f}</b>. Mỗi nguyên tố là một chữ hoa, có thể kèm chữ thường. Số đứng sau là số lượng, không có số nghĩa là 1.`, `The formula is <b>${f}</b>. An element is a capital letter, maybe followed by small ones. The number after it is its count; no number means 1.`]);
    const group = tokens.findIndex((t) => t.mult);
    if (group >= 0) {
      let d = 0, o = group; do { if (tokens[o].mult) d++; else if (tokens[o].text === "(") d--; o--; } while (d); o++;
      const t = tokens[group], g = f.slice(tokens[o].at, t.at + t.len);
      push(0, ["Số sau ngoặc nhân cho cả nhóm", "A number after ) multiplies the group"], [`<b>${g}</b> nghĩa là cả nhóm trong ngoặc lấy <b>${t.mult} lần</b>. ${t.bare ? "Không có số thì hiểu là 1. " : ""}Ngoặc có thể lồng trong ngoặc.`, `<b>${g}</b> means the whole group in parentheses taken <b>${t.mult === 1 ? "once" : t.mult === 2 ? "twice" : t.mult + " times"}</b>. ${t.bare ? "No number counts as 1. " : ""}Parentheses can sit inside parentheses.`], { tok: [tokens[o].at, t.at + t.len] });
    }
    push(0, ["Kết quả viết theo thứ tự chữ cái", "Write the result in alphabetical order"], [`Tổng cộng: <b>${answer}</b>. Tên nguyên tố xếp theo bảng chữ cái, số lượng 1 thì không ghi.`, `In total: <b>${answer}</b>. Element names go in alphabetical order, and a count of 1 is not written.`], { stack: [{ id: 0, c: real }], sorted: true });

    const worst = Object.keys(real).find((a) => real[a] !== flat[a]);
    push(1, ["Cộng thẳng từ trái sang phải?", "Just add from left to right?"], worst ? [`Bỏ qua ngoặc thì ra <b>${write(flat)}</b>. Sai: ${worst} chỉ được ${flat[worst]}, đúng ra là <b>${real[worst]}</b>, vì số sau ngoặc bị bỏ quên.`, `Ignoring the parentheses gives <b>${write(flat)}</b>. Wrong: ${worst} gets only ${flat[worst]} instead of <b>${real[worst]}</b>, because the numbers after ) were forgotten.`] : ["Ở đây không có nhóm nào bị nhân nên vẫn đúng. Nhưng với Mg(OH)2 thì cách này đếm được 1 chữ O thay vì <b>2</b>.", "No group is multiplied here, so it works. But on Mg(OH)2 it would count 1 O instead of <b>2</b>."], { stack: [{ id: 0, c: flat }], wrong: worst, sorted: true });
    push(1, ["Mở ngoặc bằng cách chép ra?", "Write out every copy?"], [`Chép nhóm ra đủ số lần rồi đếm: ở đây thành ${total} nguyên tử. Nhưng (((H99)99)99) đã thành <b>970 299</b> chữ H. Phải nhân, không chép.`, `Copy each group as often as it says, then count: ${total} atom${total === 1 ? "" : "s"} here. But (((H99)99)99) already becomes <b>970,299</b> letters H. We must multiply, not copy.`]);

    push(2, ["Mỗi ngoặc mở có một khay riêng", "Each open parenthesis gets its own tray"], ["Khi gặp ngoặc mở, ta chưa biết nó sẽ được nhân mấy lần. Nên <b>để riêng</b> các nguyên tử bên trong vào khay mới, đặt chồng lên trên. Đó là một ngăn xếp.", "At an opening parenthesis we do not yet know its multiplier. So <b>keep the atoms inside apart</b>, in a new tray placed on top. That is a stack."], { stack: snap(), lines: [0] });
    let depth = 1;
    for (const t of tokens) {
      const tok = [t.at, t.at + t.len], top = stack[stack.length - 1];
      if (t.text === "(") {
        stack.push({ c: {}, id }); groups.push({ id, from: t.at, to: t.at + 1 }); id++;
        push(2, ["Gặp “(”: thêm một khay trống", "Meet “(”: add an empty tray"], [`Từ giờ mọi nguyên tử rơi vào <b>khay trên cùng</b>. Đang có ${stack.length} khay.`, `From now on every atom falls into the <b>top tray</b>. There are ${stack.length} trays.`], { stack: snap(), tok, fresh: stack.length - 1, lines: [2, 3] });
      } else if (t.atom) {
        const old = top.c[t.atom] || 0;
        top.c[t.atom] = old + t.cnt;
        groups.forEach((x) => { if (!x.shut) x.to = tok[1]; });
        push(2, [`Đọc ${t.text}: thêm ${t.cnt} ${t.atom}`, `Read ${t.text}: add ${t.cnt} ${t.atom}`], [`${t.text === t.atom ? "Không có số đi kèm nên là 1. " : ""}Khay trên cùng ${old ? `đã có ${old} ${t.atom}, giờ thành <b>${old + t.cnt}</b>` : `giờ có <b>${t.cnt} ${t.atom}</b>`}.`, `${t.text === t.atom ? "No number follows, so it is 1. " : ""}The top tray ${old ? `had ${old} ${t.atom}, now <b>${old + t.cnt}</b>` : `now has <b>${t.cnt} ${t.atom}</b>`}.`], { stack: snap(), tok, hot: { [stack.length - 1]: [t.atom] }, drop: [tok[0], stack.length - 1, t.atom], lines: [9, 10, 11] });
      } else {
        const names = Object.keys(top.c);
        groups.forEach((x) => { if (!x.shut) x.to = tok[1]; });
        push(2, [`Gặp “${t.text}”: nhân khay trên cùng với ${t.mult}`, `Meet “${t.text}”: multiply the top tray by ${t.mult}`], [`${t.bare ? "Sau ngoặc không có số nên nhân 1. " : ""}Nhóm này đã đóng, giờ mới biết phải nhân mấy. Nhân <b>mọi số trong khay</b> với ${t.mult}.`, `${t.bare ? "No number follows, so multiply by 1. " : ""}This group is closed, and only now do we know its multiplier. Multiply <b>every number in the tray</b> by ${t.mult}.`], { stack: snap(), tok, mult: t.mult, hot: { [stack.length - 1]: names }, lines: [4, 5, 6] });
        stack.pop(); groups[groups.map((x) => !x.shut).lastIndexOf(true)].shut = true;
        const below = stack[stack.length - 1], calc = names.map((a) => { const old = below.c[a] || 0, add = top.c[a] * t.mult; below.c[a] = old + add; return { c: "g0", t: old ? `${a}: ${old} + ${top.c[a]} × ${t.mult} = <strong>${old + add}</strong>` : `${a}: ${top.c[a]} × ${t.mult} = <strong>${add}</strong>` }; });
        push(2, ["Đổ vào khay bên dưới", "Pour it into the tray below"], [`Bỏ khay trên cùng ra khỏi chồng, <b>cộng</b> các số đã nhân vào khay ngay dưới. Nhóm này coi như xong.`, `Take the top tray off and <b>add</b> the multiplied numbers to the tray just below. This group is settled.`], { stack: snap(), tok, hot: { [stack.length - 1]: names }, poured: stack.length, calc: calc.slice(0, 6), lines: [7, 8] });
      }
      depth = Math.max(depth, stack.length);
    }
    const got = write(stack[0].c);
    if (got !== answer || stack.length !== 1) throw new Error("stack run differs from reading the formula backwards");
    push(2, ["Chỉ còn một khay: xếp theo tên", "One tray left: sort by name"], ["Đọc hết công thức, mọi ngoặc đã đóng. Khay dưới cùng giữ tổng cuối cùng. Xếp tên theo <b>bảng chữ cái</b>.", "The formula is finished and every parenthesis is closed. The bottom tray holds the totals. Sort the names <b>alphabetically</b>."], { stack: snap(), sorted: true, lines: [12] });

    const last = { stack: snap(), sorted: true };
    push(3, [`Đáp án: ${answer.length > 30 ? "xong" : answer}`, `The answer: ${answer.length > 30 ? "done" : answer}`], [`Ghép tên với số, bỏ số 1: <b>${answer}</b>.`, `Join names and counts, leaving out the 1s: <b>${answer}</b>.`], last);
    push(3, ["Chi phí", "Cost"], ["Đọc công thức một lượt. Mỗi ngoặc đóng phải đổ một khay có tối đa m nguyên tố, d là độ sâu lồng nhau: <b>O(n·d + m log m)</b>. Bộ nhớ O(n).", "One pass over the formula. Each ) pours a tray of at most m elements; d is the nesting depth: <b>O(n·d + m log m)</b>. O(n) memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Gặp cấu trúc <b>lồng nhau</b>, hãy dùng ngăn xếp: mở thì thêm một ngăn mới, đóng thì xử lý ngăn trên cùng rồi gộp xuống ngăn dưới.", "For anything <b>nested</b>, use a stack: opening adds a fresh level, closing settles the top level and folds it into the one below."], last);
    return { f, depth, kinds: Object.keys(real).length, most: Math.max(...steps.flatMap((s) => (s.stack || []).flatMap((x) => Object.values(x.c)))), answer, steps };
  },

  draw(st, g, { f, depth, kinds, most }) {
    const { W } = g, side = W >= 640, n = f.length, cw = Math.min(side ? 52 : 34, (W - 4) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + .5) * cw, y = 28, h = Math.min(46, cw * 1.35), col = (id) => "g" + (id % 4 + 1);
    [...f].forEach((ch, i) => { const on = st.tok && i >= st.tok[0] && i < st.tok[1]; g.box("f" + i, X(i), y, cw - 3, h, { t: ch, size: Math.min(25, cw * .72), r: 4, c: on ? "red" : "line", fill: on ? "tint" : "pane", on, dim: st.part === 2 && st.tok && i >= st.tok[1] && .5 }); });
    // A line under the formula for every group read so far, in the colour of its tray.
    const levels = [];
    st.open.forEach((x) => { let q = 0; while ((levels[q] || []).some((o) => o.from <= x.from && o.to >= x.to || !o.shut)) q++; (levels[q] ||= []).push(x); if (st.part === 2) g.box("u" + x.id, x0 + (x.from + x.to) / 2 * cw, y + h / 2 + 9 + q * 9, (x.to - x.from) * cw - 4, 5, { c: col(x.id), fill: "solid", r: 2, dim: x.shut && .4 }); });
    // The trays, the newest on top.
    const rh = side ? 58 : 50, wide = Math.min(W - 4, side ? 700 : 400), lab = side ? 128 : 56, base = y + h / 2 + 9 * (depth - 1) + 20 + depth * rh - rh / 2, long = String(most).length, pw = Math.min(side ? 110 : 84, (wide - lab - 14) / Math.max(kinds, 1)), left = (W - wide) / 2, slot = (k) => left + lab + 8 + (k + .5) * pw;
    (st.stack || []).forEach((s, d) => {
      const cy = base - d * rh, top = d === st.stack.length - 1, c = d ? col(s.id) : "g0", names = Object.keys(s.c);
      if (st.sorted) names.sort();
      g.box("tray" + s.id, W / 2, cy, wide, rh - 8, { c, fill: "none", on: top && st.part === 2, edge: 1.5, r: 9, from: st.fresh === d ? [W / 2, cy - 30] : undefined });
      g.text("tl" + s.id, left + 10, cy, st.part !== 2 ? ["tổng", "total"] : d ? top ? side ? ["khay trên cùng", "top tray"] : ["trên", "top"] : side ? ["khay giữa", "middle tray"] : ["giữa", "mid"] : side ? ["khay đáy", "bottom tray"] : ["đáy", "base"], { a: "start", size: 14, c, bold: true });
      names.forEach((a, k) => {
        const hot = (st.hot[d] || []).includes(a) || st.wrong === a, times = hot && st.mult && top, words = `${a} ${s.c[a]}${times ? "×" + st.mult : ""}`;
        const from = st.drop && st.drop[1] === d && st.drop[2] === a ? [X(st.drop[0]), y] : st.poured && hot ? [slot(k), base - st.poured * rh] : undefined;
        g.box(`a${s.id}-${a}`, slot(k), cy, pw - 6, 32, { t: words, size: Math.min(18, (pw - 10) / Math.max(4 + (times ? 2 : 0), words.length) * 1.62), c: hot ? "red" : c, fill: "tint", on: hot, from });
      });
      if (!names.length) g.text("em" + s.id, slot(0) + 6, cy, ["trống", "empty"], { size: 14 });
    });
    g.text("floor", 0, base + rh / 2 - 6, "");
  },
};
