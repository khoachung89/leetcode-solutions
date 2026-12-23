const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 68, Text Justification. Words slide onto a page of fixed width, line by line, and the leftover spaces are dealt into the gaps from the left. Viewers play, pause, step or scrub, switch language, change speed and try random texts. It reads like a text layout visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["This", "is", "an", "example", "of", "text", "justification."], 16] },
    single: { name: ["Dòng một từ", "A one-word line"], input: [["What", "must", "be", "acknowledgment", "shall", "be"], 16] },
    uneven: { name: ["Chia không đều", "Uneven gaps"], input: [["a", "sea", "of", "tiny", "words", "we", "all", "go", "on"], 13] },
  },
  random() {
    const bag = ["a", "to", "we", "go", "sun", "cat", "the", "sky", "tree", "blue", "moon", "river", "green"], M = 10 + Math.floor(Math.random() * 6);
    return [Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => bag[Math.floor(Math.random() * bag.length)]), M];
  },
  code: [
    "while i < n:",
    ["    # lấy nhiều từ nhất có thể, cách nhau một ô", "    # take as many words as fit, one space apart"],
    "    j, width = i + 1, len(words[i])",
    "    while j < n and width + 1 + len(words[j]) <= maxWidth:",
    "        width += 1 + len(words[j]); j += 1",
    "    gaps = j - i - 1",
    "    if j == n or gaps == 0:",
    '        line = " ".join(words[i:j]).ljust(maxWidth)',
    "    else:",
    "        base, extra = divmod(maxWidth - letters, gaps)",
    ["        # base ô cho mỗi khe, extra khe đầu thêm một ô", "        # base spaces per gap, one more in the first extra gaps"],
    "        line = spread(words[i:j], base, extra)",
    "    result.append(line); i = j",
  ],

  record([words, M]) {
    const steps = [], n = words.length, rows = [], len = (i) => words[i].length;
    for (let i = 0; i < n;) {
      let j = i + 1, width = len(i);
      while (j < n && width + 1 + len(j) <= M) { width += 1 + len(j); j++; }
      const gaps = j - i - 1, letters = width - gaps, left = j === n || !gaps;
      rows.push({ i, j, gaps, letters, width, left, spaces: M - letters, base: left ? 1 : Math.floor((M - letters) / gaps), extra: left ? 0 : (M - letters) % gaps });
      i = j;
    }
    const answer = rows.map((r) => {
      let line = "";
      for (let k = r.i; k < r.j; k++) line += words[k] + (k < r.j - 1 ? " ".repeat(r.base + (k - r.i < r.extra ? 1 : 0)) : "");
      return line.padEnd(M);
    });
    if (answer.some((x) => x.length !== M)) throw new Error("a line has the wrong width");

    const all = (mode) => rows.map((r) => ({ i: r.i, j: r.j, mode: typeof mode === "string" ? mode : mode(r) }));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, lines_: [], ...extra });
    const s = (x) => x === 1 ? "" : "s", L = rows.length, final = (r) => r.left ? "left" : "full";
    push(0, [`Xếp chữ vào dòng rộng ${M} ô`, `Fill lines that are ${M} cells wide`], [`Có ${n} từ, giữ nguyên thứ tự. Mỗi dòng phải dài <b>đúng ${M}</b> ký tự và chứa nhiều từ nhất có thể.`, `There ${n === 1 ? "is 1 word" : `are ${n} words`}, kept in order. Every line must be <b>exactly ${M}</b> characters long and hold as many words as fit.`]);
    push(0, ["Kết quả cần có", "The result we want"], rows.some((r) => !r.left) ? ["Các dòng đều sát <b>cả hai mép</b>. Chỗ thừa thành dấu cách, chia đều các khe, khe bên trái được ưu tiên. Riêng dòng cuối thì dồn trái.", "Lines touch <b>both edges</b>. Leftover room becomes spaces, shared evenly, with the left gaps served first. The last line is pushed left."] : [`Dòng cuối, và dòng chỉ có một từ, thì <b>dồn sang trái</b> rồi thêm dấu cách cho đủ ${M} ô.`, `The last line, and any line with a single word, is <b>pushed left</b> and padded to ${M} cells.`], { lines_: all(final) });

    const bad = rows.findIndex((r) => !r.left && r.extra), open = rows.map((r) => M - r.width).reduce((a, b) => a + b, 0);
    push(1, ["Cách dễ nghĩ: cách nhau một ô", "The obvious way: single spaces"], [`Nối các từ bằng một dấu cách thì mép phải lởm chởm: ${L === 1 ? "dòng này" : `cả ${L} dòng`} còn thừa <b>${open}</b> ô. Phải đưa chỗ thừa vào đúng khe.`, `Join words with one space and the right edge is ragged: ${L === 1 ? "this line leaves" : `the ${L} lines leave`} <b>${open}</b> empty cell${s(open)}. That room must go into the right gaps.`], { lines_: all("single") });
    if (bad >= 0) { const r = rows[bad]; push(1, ["Chia đều thì không hết", "An even split does not fit"], [`Dòng ${bad + 1} có ${r.spaces} ô trống cho ${r.gaps} khe. Mỗi khe ${r.base} ô thì <b>thiếu ${r.extra}</b> ô mới tới mép, mỗi khe ${r.base + 1} ô thì tràn.`, `Line ${bad + 1} has ${r.spaces} spaces for ${r.gaps} gaps. With ${r.base} each it ends <b>${r.extra} short</b> of the edge, with ${r.base + 1} each it runs over.`], { lines_: all((x) => x === r ? "base" : "single"), row: bad }); }
    else push(1, ["Chia đều không phải lúc nào cũng hết", "An even split does not always fit"], ["Ví dụ 3 ô trống cho 2 khe: mỗi khe 1 ô thì <b>thiếu 1</b>, mỗi khe 2 ô thì tràn. Phải có quy tắc cho phần dư.", "Take 3 spaces for 2 gaps: 1 each ends <b>1 short</b>, 2 each runs over. The remainder needs a rule."], { lines_: all("single") });
    push(1, ["Còn hai trường hợp riêng", "And two special cases"], ["Dòng chỉ có <b>một từ</b> thì không có khe nào, chia cho 0 là lỗi. <b>Dòng cuối</b> thì không được giãn. Cả hai chung một cách xử lý: dồn trái.", "A line with <b>one word</b> has no gap, and dividing by 0 fails. The <b>last line</b> must not be stretched. One rule covers both: push left."], { lines_: all((r) => r.left ? "left" : "single"), marks: rows.map((r, k) => r.left ? k : -1).filter((k) => k >= 0) });

    push(2, ["Hai việc: nhặt từ, rồi chia ô trống", "Two jobs: pack, then share"], ["Không cần tìm kiếm gì cả, luật đã quyết định hết. Với mỗi dòng: <b>nhặt từ</b> cho tới khi không vừa, rồi <b>chia ô trống</b>.", "Nothing to search for, the rules decide everything. For each line: <b>pack words</b> until one does not fit, then <b>share the spaces</b>."], { lines: [0] });
    const done = [];
    rows.forEach((r, l) => {
      const now = (mode, j = r.j) => [...done, { i: r.i, j, mode }], list = words.slice(r.i, r.j), chips = (...x) => x.map(([c, a, b, v]) => ({ c, t: [`${a} <strong>${v}</strong>`, `${b} <strong>${v}</strong>`] }));
      const next = r.j < n ? words[r.j] : null, need = next === null ? 0 : r.width + 1 + next.length;
      let width = len(r.i);
      if (l === 0) {
        push(2, [`Dòng 1: đặt “${words[r.i]}”`, `Line 1: place “${words[r.i]}”`], [`Từ đầu tiên luôn vào được. Đã dùng <b>${width}</b> trong ${M} ô.`, `The first word always fits. <b>${width}</b> of ${M} cells used.`], { lines_: now("single", r.i + 1), row: l, lines: [1, 2], calc: chips(["g0", "đã dùng", "used", `${width}/${M}`]) });
        const cut = r.j - r.i > 5 ? r.i + 3 : r.j;
        for (let k = r.i + 1; k < cut; k++) {
          const before = width;
          width += 1 + len(k);
          push(2, [`“${words[k]}” có vừa không?`, `Does “${words[k]}” fit?`], [`Cần thêm một dấu cách: ${before} + 1 + ${len(k)} = <b>${width}</b>, không quá ${M}. Vừa, nhận luôn.`, `It needs one space first: ${before} + 1 + ${len(k)} = <b>${width}</b>, at most ${M}. It fits, take it.`], { lines_: now("single", k + 1), row: l, fresh: k, lines: [3, 4], calc: chips(["g0", "đã dùng", "used", `${width}/${M}`]) });
        }
        if (cut < r.j) push(2, [`Nhận tiếp ${r.j - cut} từ`, `Take ${r.j - cut} more words`], [`Cứ thế cho tới “${words[r.j - 1]}”: đã dùng <b>${r.width}</b> trong ${M} ô.`, `Keep going up to “${words[r.j - 1]}”: <b>${r.width}</b> of ${M} cells used.`], { lines_: now("single"), row: l, lines: [3, 4], calc: chips(["g0", "đã dùng", "used", `${r.width}/${M}`]) });
        if (next !== null) push(2, [`“${next}” không vừa`, `“${next}” does not fit`], [`${r.width} + 1 + ${next.length} = <b>${need}</b>, vượt quá ${M}. Dòng 1 dừng ở đây, “${next}” mở đầu dòng sau.`, `${r.width} + 1 + ${next.length} = <b>${need}</b>, more than ${M}. Line 1 stops here and “${next}” opens the next line.`], { lines_: now("single"), row: l, reject: r.j, lines: [3], calc: chips(["g0", "đã dùng", "used", `${r.width}/${M}`], ["g3", "cần", "needed", need]) });
      } else push(2, [`Dòng ${l + 1}: nhặt ${list.length} từ`, `Line ${l + 1}: pack ${list.length} word${s(list.length)}`], next === null ? [`${list.length > 1 ? `“${list.join(" ")}”` : `“${list[0]}”`} dài ${r.width} ô. <b>Hết từ</b>, vậy đây là dòng cuối.`, `“${list.join(" ")}” takes ${r.width} cells. <b>No words are left</b>, so this is the last line.`] : [`“${list.join(" ")}” dài ${r.width} ô. Thêm “${next}” thì thành <b>${need}</b> > ${M}, nên dừng.`, `“${list.join(" ")}” takes ${r.width} cells. With “${next}” it would be <b>${need}</b> > ${M}, so stop.`], { lines_: now("single"), row: l, reject: next === null ? undefined : r.j, lines: [1, 2, 3, 4], calc: chips(["g0", "đã dùng", "used", `${r.width}/${M}`]) });
      if (r.left) {
        const last = r.j === n;
        push(2, last ? ["Dòng cuối: dồn trái", "Last line: push left"] : ["Chỉ một từ: dồn trái", "One word: push left"], [`${last ? "Giữ một dấu cách giữa các từ" : "Không có khe nào để chia"}, rồi thêm <b>${M - r.width}</b> dấu cách ở cuối cho đủ ${M} ô.`, `${last ? "Keep single spaces between words" : "There is no gap to fill"}, then add <b>${M - r.width}</b> space${s(M - r.width)} at the end to reach ${M} cells.`], { lines_: now("left"), row: l, lines: [5, 6, 7, 12] });
      } else {
        push(2, [`${r.spaces} ô trống cho ${r.gaps} khe`, `${r.spaces} space${s(r.spaces)} for ${r.gaps} gap${s(r.gaps)}`], [`Các từ chiếm ${r.letters} ô, còn ${M} − ${r.letters} = ${r.spaces} ô. Lấy ${r.spaces} chia ${r.gaps} được <b>${r.base}</b>, dư <b>${r.extra}</b>.`, `The words take ${r.letters} cells, leaving ${M} − ${r.letters} = ${r.spaces}. Then ${r.spaces} ÷ ${r.gaps} = <b>${r.base}</b>, remainder <b>${r.extra}</b>.`], { lines_: now("tight"), row: l, lines: [5, 8, 9], calc: chips(["g1", "mỗi khe", "per gap", r.base], ["g3", "dư", "extra", r.extra]) });
        push(2, r.extra ? [`Chia ${r.base} ô mỗi khe, dư cho bên trái`, `${r.base} per gap, extras go left`] : [`Mỗi khe đúng ${r.base} ô`, `Exactly ${r.base} per gap`], r.extra ? [`Khe nào cũng nhận ${r.base} ô. ${r.extra} ô dư (viền đậm) vào ${r.extra === 1 ? "khe đầu tiên" : `${r.extra} khe đầu`}. Dòng vừa khít <b>${M}</b> ô.`, `Every gap gets ${r.base}. The ${r.extra === 1 ? "extra one (thick edge) goes to the first gap" : `${r.extra} extras (thick edge) go to the first ${r.extra} gaps`}. The line is exactly <b>${M}</b> wide.`]
          : [`Chia vừa hết, không dư ô nào. Từ đầu sát mép trái, từ cuối sát mép phải, dòng dài đúng <b>${M}</b>.`, `It divides evenly with nothing left. The first word touches the left edge, the last one the right edge: exactly <b>${M}</b>.`], { lines_: now("full"), row: l, lines: [10, 11, 12], calc: chips(["g1", "mỗi khe", "per gap", r.base], ["g3", "dư", "extra", r.extra]) });
      }
      done.push({ i: r.i, j: r.j, mode: final(r) });
    });
    const look = { lines_: all(final) };
    push(3, [`Xong: ${L} dòng`, `Done: ${L} line${s(L)}`], [`Mỗi dòng dài đúng ${M} ký tự. Mỗi từ được xếp <b>một lần</b>, không phải quay lại sửa.`, `Each line is exactly ${M} characters. Every word was placed <b>once</b>, with no going back.`], look);
    push(3, ["Chi phí", "Cost"], ["Mỗi từ và mỗi ô chỉ được viết một lần: thời gian và bộ nhớ tỉ lệ với <b>tổng độ dài các dòng</b> trả về.", "Each word and each cell is written once: time and memory grow with the <b>total length of the lines</b> returned."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Chia N vật cho K chỗ mà phần dư ưu tiên bên trái: thương là phần chung, <b>số dư là số chỗ được thêm 1</b>. Rồi tách riêng các trường hợp đặc biệt.", "To share N things among K places with extras on the left: everyone gets the quotient, and the <b>remainder counts the places that get one more</b>. Then treat special cases apart."], look);
    return { words, M, rows, answer, steps };
  },

  draw(st, g, { words, M, rows }) {
    const { W } = g, L = rows.length, cw = Math.min(42, (W - 8) / M), h = Math.max(24, Math.min(38, cw * 1.15, 180 / L - 12)), row = h + 12, B = cw * M;
    const x0 = (W - B) / 2, y0 = 44, qx = x0, qy = y0 + L * row + 40, size = Math.min(22, cw * .8, h * .7);
    // Page and its width.
    g.box("page", x0 + B / 2, y0 + L * row / 2, B + 6, L * row + 4, { c: "ink", fill: "none", r: 2, layer: 0 });
    g.line("mw1", x0 + B / 2 - 64, 18, x0, 18, { arrow: true, c: "soft" });
    g.line("mw2", x0 + B / 2 + 64, 18, x0 + B, 18, { arrow: true, c: "soft" });
    g.text("mw", x0 + B / 2, 18, `maxWidth = ${M}`, { size: 15, c: "ink" });
    if (st.row !== undefined) g.box("cur", x0 + B / 2, y0 + (st.row + .5) * row, B + 2, row - 3, { c: "red", fill: "none", on: true, r: 3, layer: 0 });
    const cell = (x) => x0 + (x + .5) * cw;
    const placed = Array(words.length).fill(null), space = (key, l, x, o) => g.box(key, cell(x), y0 + (l + .5) * row, cw - 3, h - 6, { t: "·", size: 18, c: "g1", fill: "tint", r: 3, ...o });
    st.lines_.forEach(({ i, j, mode }, l) => {
      const r = rows[l];
      let x = 0, k = 0;
      for (let w = i; w < j; w++) {
        placed[w] = [x, l];
        x += words[w].length;
        if (w === j - 1) break;
        const gap = mode === "tight" ? 0 : mode === "full" ? r.base + (w - i < r.extra ? 1 : 0) : mode === "base" ? r.base : 1;
        for (let q = 0; q < gap; q++, x++) space(`s${l}-${k++}`, l, x, mode === "full" && q >= r.base ? { c: "g3", on: true } : {});
      }
      if (mode === "tight") for (; x < M; x++, k++) space(`s${l}-${k}`, l, x, {});
      if (mode === "left") for (; x < M; x++, k++) space(`s${l}-${k}`, l, x, { c: "soft", fill: "none" });
      if (mode === "base") for (; x < M; x++) space(`miss${l}-${x}`, l, x, { t: "?", size: 15, c: "red", dash: true, fill: "none", on: true });
      if (mode === "single" && st.part === 1) for (; x < M; x++) space(`miss${l}-${x}`, l, x, { t: "", c: "line", dash: true, fill: "none" });
      if (st.marks?.includes(l)) g.box("mk" + l, x0 + B / 2, y0 + (l + .5) * row, B + 2, row - 3, { c: "red", fill: "none", on: true, r: 3, layer: 0 });
    });
    // Words still waiting keep the place they have in the queue.
    const up = Math.max(0, rows.findIndex((r) => placed.slice(r.i, r.j).includes(null)));
    let left = 0;
    rows.forEach((r, l) => {
      let x = 0;
      for (let w = r.i; w < r.j; w++) {
        const at = placed[w], n = words[w].length, bad = st.reject === w, fresh = st.fresh === w;
        const X = at ? x0 + at[0] * cw : qx + x * cw, Y = at ? y0 + (at[1] + .5) * row : qy + (l - up + .5) * row - 2;
        g.box("w" + w, X + n * cw / 2, Y, n * cw - 3, h, { c: bad ? "red" : at ? "g0" : "line", fill: at || bad ? "tint" : "pane", on: bad || fresh, r: 4 });
        [...words[w]].forEach((ch, k) => g.text(`c${w}-${k}`, X + (k + .5) * cw, Y, ch, { size, c: "ink" }));
        x += n + 1;
        if (!at) left++;
      }
    });
    if (left) g.text("q", qx, qy - 14, [`Từ còn chờ: ${left}`, `Words waiting: ${left}`], { a: "start", size: 15, bold: true });
    g.text("floor", 0, qy + L * row - 4, "");
  },
};
