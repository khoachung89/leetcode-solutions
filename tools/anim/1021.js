const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1021, Remove Outermost Parentheses. The depth counter tells which brackets touch the ground, and those are dropped. Viewers play, pause, step or scrub, switch language, change speed and try random brackets. It reads like a bracket depth visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["(()())(())"] },
    deep: { name: ["Lồng sâu", "Deeply nested"], input: ["((()))"] },
    flat: { name: ["Mất hết", "All gone"], input: ["()()"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 4 + f(2); let s = "", open = 0, left = n; while (left || open) { if (left && (!open || f(2))) { s += "("; open++; left--; } else { s += ")"; open--; } } return [s]; },
  code: [
    "out, depth = [], 0",
    "for ch in s:",
    "    if ch == \"(\":",
    "        if depth > 0: out.append(ch)",
    "        depth += 1",
    "    else:",
    "        depth -= 1",
    "        if depth > 0: out.append(ch)",
    "return \"\".join(out)",
  ],

  record([s]) {
    const n = s.length, steps = [], keep = [], drop = [], show = (t) => t || "“”";
    // Reference answer: cut into primitive pieces and trim the ends of each.
    let plain = "", bal = 0, from = 0;
    [...s].forEach((c, i) => { bal += c === "(" ? 1 : -1; if (!bal) { plain += s.slice(from + 1, i); from = i + 1; } });
    const pieces = [...s].reduce((a, c) => { a[1] += c === "(" ? 1 : -1; if (!a[1]) a[0]++; return a; }, [0, 0])[0];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, keep: [...keep], drop: [...drop], ...extra }), outer = [], inner = [];
    let d = 0;
    [...s].forEach((c, i) => { if (c === ")") d--; (d === 0 ? outer : inner).push(i); if (c === "(") d++; });

    push(0, ["Bỏ lớp ngoặc ngoài cùng", "Strip the outermost brackets"], [`Chuỗi gồm <b>${pieces} khối</b> ghép lại. Ở mỗi khối, bỏ cặp ngoặc <b>bọc ngoài cùng</b>.`, `The string is made of <b>${pieces} block${pieces === 1 ? "" : "s"}</b>. From each one, drop the pair <b>wrapped around it</b>.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${show(plain)}</b>`, `<b>${show(plain)}</b>`], { keep: inner, drop: outer });
    push(1, ["Tìm từng khối rồi cắt hai đầu?", "Find each block and trim it?"], ["Đúng, nhưng phải <b>nhớ chỗ bắt đầu</b> của mỗi khối và cắt chuỗi nhiều lần.", "Right, but you must <b>remember where each begins</b> and slice again and again."]);
    push(1, ["Ngoặc ngoài cùng là ngoặc chạm đất", "Outer brackets touch the ground"], ["Đếm độ sâu. Ngoặc mở lúc độ sâu <b>đang là 0</b>, và ngoặc đóng làm độ sâu <b>về 0</b>, chính là lớp ngoài cùng.", "Count the depth. A bracket that opens <b>at depth 0</b>, or closes <b>back to 0</b>, is an outer one."]);

    push(2, ["Độ sâu bắt đầu từ 0", "The depth starts at 0"], ["Kết quả còn trống.", "The result is empty."], { depth: 0, lines: [0] });
    d = 0;
    [...s].forEach((c, i) => {
      const old = d, open = c === "(";
      d += open ? 1 : -1;
      const out = (open ? old : d) === 0;
      (out ? drop : keep).push(i);
      push(2, open ? [`Mở: ${old} lên ${d}`, `Open: ${old} up to ${d}`] : [`Đóng: ${old} xuống ${d}`, `Close: ${old} down to ${d}`], out ? open ? ["Mở từ mặt đất: lớp ngoài cùng, <b>bỏ</b>.", "It opens from the ground: an outer one, <b>drop it</b>."] : ["Trở về mặt đất: lớp ngoài cùng, <b>bỏ</b>.", "Back to the ground: an outer one, <b>drop it</b>."] : ["Nằm bên trong, <b>giữ lại</b>.", "It is inside, <b>keep it</b>."], { i, depth: d, lines: open ? out ? [1, 2, 4] : [1, 2, 3, 4] : out ? [1, 5, 6] : [1, 5, 6, 7] });
    });
    const answer = keep.map((i) => s[i]).join("");
    if (answer !== plain) throw new Error("recorded run differs from trimming the blocks");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Kết quả tốn O(n), còn lại chỉ một biến đếm.", "One pass: <b>O(n)</b> time. The result takes O(n); beyond that, one counter."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chỉ có <b>một loại ngoặc</b>, một biến đếm độ sâu thay được cả ngăn xếp. Bài 1614 hỏi độ sâu lớn nhất.", "With <b>one kind of bracket</b>, a depth counter replaces the whole stack. 1614 asks for the greatest depth."]);
    return { s, answer, steps };
  },

  draw(st, g, { s }) {
    const { W } = g, n = s.length, p = Math.min(52, (W - 12) / Math.max(n, 5)), c = p - Math.min(6, p * .14), X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    const lev = []; let d = 0; for (const x of s) { if (x === ")") d--; lev.push(d); if (x === "(") d++; }
    const most = Math.max(...lev), rise = Math.min(38, c * .9), base = 12 + c / 2 + most * rise, y2 = base + c / 2 + 62;
    g.line("ground", X(0) - p / 2, base + c / 2 + 6, X(n - 1) + p / 2, base + c / 2 + 6, { c: "soft", w: 2, layer: 0 });
    [...s].forEach((x, i) => { const out = st.drop.includes(i), kept = st.keep.includes(i), now = st.i === i; g.box("c" + i, X(i), base - lev[i] * rise, c, c, { t: x, size: c * .56, bold: true, c: out ? "red" : kept ? "g2" : "g0", fill: kept || now ? "tint" : "pane", dash: out, on: now, dim: out && !now && .5 }); });
    st.keep.forEach((i, k) => g.box("o" + i, W / 2 + (k - (st.keep.length - 1) / 2) * p, y2, c, c, { t: s[i], size: c * .56, bold: true, c: "g2", fill: "tint", on: st.i === i, from: [X(i), base - lev[i] * rise] }));
    if (st.depth !== undefined) g.text("dep", W / 2, base + c / 2 + 22, [`độ sâu ${st.depth}`, `depth ${st.depth}`], { size: 15, bold: true, c: "g3" });
    g.text("floor", 0, y2 + c / 2 + 8, "");
  },
};
