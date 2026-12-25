const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 71, Simplify Path. The path is cut at its slashes, and each piece moves a marker down or up a folder tree while a stack beside it holds the names from the root to where we stand. Viewers play, pause, step or scrub, switch language, change speed and try random paths.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["/home//user/./docs/../pics/"] },
    root: { name: ["Lên quá gốc", "Above the root"], input: ["/a/../../b/c/"] },
    dots: { name: ["Tên có ba chấm", "A name of three dots"], input: ["/.../a/../b"] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)];
    return ["/" + Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => pick(["a", "b", "tmp", "etc", ".", "..", "..", "", "..."])).join("/")];
  },
  code: [
    "stack = []",
    'for part in path.split("/"):',
    '    if part == "" or part == ".":',
    ["        continue  # đứng yên", "        continue  # stay here"],
    '    if part == "..":',
    "        if stack:",
    ["            stack.pop()  # lên một tầng", "            stack.pop()  # one level up"],
    "    else:",
    ["        stack.append(part)  # xuống một tầng", "        stack.append(part)  # one level down"],
    'return "/" + "/".join(stack)',
  ],

  record([path]) {
    const parts = path.split("/"), steps = [], stack = [], nodes = [""], at = () => stack.map((x) => "/" + x).join("");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stack: [...stack], here: at(), seen: nodes.length, ...extra });
    const names = parts.filter((x) => x && x !== "." && x !== "..").length, ups = parts.filter((x) => x === "..").length, idle = parts.length - names - ups;
    const s = (n) => n === 1 ? "" : "s";

    push(0, ["Viết gọn một đường dẫn", "Tidy up a path"], ["Đây là đường dẫn tới một thư mục, viết hơi lòng vòng. Hãy viết lại nó ở <b>dạng chuẩn</b>: ngắn nhất, vẫn tới đúng chỗ đó.", "This path leads to a folder, but it wanders. Rewrite it in its <b>canonical form</b>: the shortest one that leads to the same place."], { view: "ask" });
    push(0, ["Bốn loại mảnh giữa các dấu /", "Four kinds of pieces between slashes"], ["Chỉ <b>đúng hai chấm</b> mới có nghĩa là lên thư mục cha. Ba chấm trở lên vẫn là tên thư mục bình thường.", "Only <b>exactly two dots</b> mean the parent folder. Three dots or more are an ordinary folder name."], { view: "rules" });

    push(1, ["Xóa thẳng chữ “..” thì sao?", "Just delete the text “..”?"], ["Thử với <b>/.../a</b>. Tên “...” chứa hai chấm liền nhau, xóa đi là <b>hỏng tên thư mục</b>.", "Try <b>/.../a</b>. The name “...” contains two dots in a row, so deleting them <b>ruins a folder name</b>."], { view: "toy", rows: [["/.../a", [1, 2]], ["/./a", [1, 1]]], note: ["sai: thư mục “...” đã mất", "wrong: the folder “...” is gone"] });
    push(1, ["Xóa cặp “/tên/..” thì sao?", "Delete each “/name/..” pair?"], ["Với <b>/a/b/../../c</b>, xóa một lượt vẫn còn “..”, phải dò lại từ đầu. Đường dẫn 3000 ký tự có thể cần tới <b>600 lượt</b>.", "For <b>/a/b/../../c</b> one pass still leaves a “..”, so we must scan again. A path of 3000 characters can need <b>600 passes</b>."], { view: "toy", rows: [["/a/b/../../c", [2, 6]], ["/a/../c", [0, 4]], ["/c", null]], note: ["2 lượt cho một đường dẫn bé xíu", "2 passes for a tiny path"] });

    push(2, ["Hãy đi bộ theo đường dẫn", "Walk along the path"], ["Mỗi mảnh là một bước chân trong cây thư mục. Ngăn xếp <b>stack</b> ghi các thư mục từ gốc tới chỗ đang đứng.", "Each piece is one move in the folder tree. A <b>stack</b> records the folders from the root down to where we stand."], { lines: [0] });
    push(2, ["Cắt đường dẫn tại các dấu /", "Cut the path at every slash"], [`Được <b>${parts.length}</b> mảnh. Hai dấu / liền nhau, hoặc / ở đầu và cuối, sinh ra mảnh rỗng <b>""</b>.`, `That gives <b>${parts.length}</b> pieces. Two slashes in a row, or a slash at either end, make an empty piece <b>""</b>.`], { lines: [1], k: -1 });
    for (let k = 0; k < parts.length; k++) {
      const x = parts[k];
      if (x === "" || x === ".") {
        // Neighbouring pieces that do nothing go together.
        let e = k;
        while (e + 1 < parts.length && (parts[e + 1] === "" || parts[e + 1] === ".")) e++;
        const many = e > k;
        push(2, many ? ["Mấy mảnh này: đứng yên", "These pieces: stay here"] : x ? ["Một chấm: đứng yên", "One dot: stay here"] : ["Mảnh rỗng: đứng yên", "Empty piece: stay here"],
          many ? ["Mảnh rỗng và “.” đều không đưa ta đi đâu. Bỏ qua cả nhóm, stack giữ nguyên.", "Empty pieces and “.” take us nowhere. Skip the group, the stack stays the same."] : x ? ["“.” nghĩa là thư mục hiện tại. Bỏ qua, stack giữ nguyên.", "“.” means the current folder. Skip it, the stack stays the same."] : ["Giữa hai dấu / không có tên nào. Bỏ qua, stack giữ nguyên.", "There is no name here. Skip it, the stack stays the same."], { k, to: e, lines: [2, 3] });
        k = e;
      } else if (x === "..") {
        if (stack.length) {
          const out = stack.pop();
          push(2, [`Hai chấm: rời ${out}, đi lên`, `Two dots: leave ${out}, go up`], [`Thư mục cha chính là thứ nằm ngay dưới trong stack. Chỉ cần <b>lấy ${out} ra</b> khỏi đỉnh.`, `The parent is exactly what lies below in the stack. Just <b>take ${out} off</b> the top.`], { k, to: k, out, lines: [4, 5, 6] });
        } else push(2, ["Hai chấm ở gốc: không lên được", "Two dots at the root: stuck"], ["Stack rỗng nghĩa là ta đang ở gốc <b>/</b>. Trên gốc không còn gì, nên <b>đứng yên</b>.", "An empty stack means we are at the root <b>/</b>. Nothing lies above it, so we <b>stay</b>."], { k, to: k, stuck: true, lines: [4, 5] });
      } else {
        stack.push(x);
        const back = nodes.includes(at());
        if (!back) nodes.push(at());
        push(2, [`Tên ${x}: đi xuống`, `Name ${x}: go down`], [`Vào thư mục <b>${x}</b> và đặt nó lên đỉnh stack.${/^\.+$/.test(x) ? " Nhiều hơn hai chấm nên đây là tên thường." : back ? " Ta từng ở đây rồi, không sao cả." : ""}`, `Enter folder <b>${x}</b> and put it on top of the stack.${/^\.+$/.test(x) ? " More than two dots, so it is an ordinary name." : back ? " We have been here before, and that is fine." : ""}`], { k, to: k, fresh: true, lines: [7, 8] });
      }
    }
    const answer = "/" + stack.join("/");
    push(3, ["Đọc stack từ đáy lên đỉnh", "Read the stack from bottom to top"], stack.length ? [`Nối các tên bằng dấu /: <b>${answer}</b>. Đó đúng là đường từ gốc tới chỗ ta đứng.`, `Join the names with slashes: <b>${answer}</b>. It is exactly the way from the root to where we stand.`] : ["Stack rỗng, ta đang ở gốc. Kết quả là <b>/</b>.", "The stack is empty, so we stand at the root. The result is <b>/</b>."], { end: answer, lines: [9] });
    push(3, ["Chi phí", "Cost"], [`Mỗi mảnh được xét một lần: ${names} tên, ${ups} lần “..”, ${idle} mảnh bỏ qua. Thời gian và bộ nhớ đều <b>O(n)</b>, n là độ dài đường dẫn.`, `Each piece is handled once: ${names} name${s(names)}, ${ups} “..”, ${idle} skipped. Time and memory are both <b>O(n)</b> for a path of length n.`], { end: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi có thao tác “<b>hủy cái gần nhất</b>” như “..”, hãy nghĩ tới ngăn xếp: cái vào sau cùng ra trước tiên.", "When something <b>cancels the most recent thing</b>, as “..” does, think of a stack: last in, first out."], { end: answer });
    // Rows of the tree: every folder visited, parents before children, as in a file explorer.
    const order = [], add = (p) => { order.push(p); for (const q of nodes) if (q && q !== p && q.slice(0, q.lastIndexOf("/")) === p) add(q); };
    add("");
    return { path, parts, nodes, order, deep: Math.max(...nodes.map((x) => x.split("/").length - 1)), answer, steps };
  },

  draw(st, g, { path, parts, nodes, order, deep }) {
    const { W } = g, phone = W < 500, wide = (x, size = 16) => x.length * size * .62;
    const kind = (x) => x === "" || x === "." ? "g4" : x === ".." ? "g1" : "g0";
    if (st.view === "ask") {
      const size = Math.min(34, (W - 20) / path.length / .56);
      g.text("raw", W / 2, 46, path, { size, bold: true, c: "ink" });
      g.line("down", W / 2, 80, W / 2, 128, { arrow: true, w: 3 });
      g.text("canon", W / 2 + 18, 104, ["viết gọn", "tidy up"], { a: "start", size: 16 });
      g.box("res", W / 2, 162, Math.min(300, W - 60), 50, { t: "/ ?", c: "g2", fill: "tint", on: true, size: 26 });
      return;
    }
    if (st.view === "rules") {
      const rows = [['""', "", ["bỏ qua (do // sinh ra)", "skip (it comes from //)"]], [".", ".", ["thư mục hiện tại: đứng yên", "current folder: stay"]], ["..", "..", ["thư mục cha: lên một tầng", "parent folder: go up"]], ["abc, ...", "abc", ["một cái tên: xuống một tầng", "a name: go down"]]];
      const bw = phone ? 84 : 120, x0 = (W - Math.min(W, bw + (phone ? 235 : 300))) / 2 + 4;
      rows.forEach(([shown, x, words], i) => {
        const y = 28 + i * 54, n = parts.filter((p) => kind(p) === kind(x) && (kind(x) !== "g4" || p === x)).length;
        g.box("rule" + i, x0 + bw / 2, y, bw, 42, { t: shown, c: kind(x), fill: "tint", size: 20, bold: true });
        g.text("means" + i, x0 + bw + 14, y - 9, words, { a: "start", c: "ink", size: phone ? 15 : 17 });
        g.text("count" + i, x0 + bw + 14, y + 12, [`ở đây có ${n}`, `${n} here`], { a: "start", size: 14, c: kind(x), bold: true });
      });
      return;
    }
    if (st.view === "toy") {
      const c = Math.min(46, (W - 8) / 12);
      st.rows.forEach(([word, cut], r) => {
        const y = 30 + r * (c + 40), x0 = W / 2 - (word.length - 1) / 2 * c;
        [...word].forEach((ch, i) => {
          const hit = cut && i >= cut[0] && i <= cut[1];
          g.box(`t${r},${i}`, x0 + i * c, y, c - 3, c - 3, { t: ch, size: c * .56, c: hit ? "red" : "line", fill: hit ? "tint" : "pane", on: hit, bold: hit });
        });
        if (r) { g.line("ta" + r, W / 2, y - c / 2 - 34, W / 2, y - c / 2 - 8, { arrow: true }); g.text("tw" + r, W / 2 + 14, y - c / 2 - 21, st.rows.length > 2 ? [`xóa, lượt ${r}`, `delete, pass ${r}`] : ["xóa phần đỏ", "delete the red part"], { a: "start", size: 14 }); }
      });
      g.text("tn", W / 2, 30 + (st.rows.length - 1) * (c + 40) + c / 2 + 24, st.note, { c: "red", bold: true, size: 16 });
      return;
    }
    // The pieces of the path, in as many lines as needed.
    const ps = phone ? 16 : 19, ph = phone ? 30 : 38, gap = phone ? 5 : 10, lines = [[]];
    let used = 0;
    parts.forEach((x, i) => { const w = Math.max(ph, wide(x || '""', ps) + 14); if (used + w > W - 4) { lines.push([]); used = 0; } lines.at(-1).push([x, i, w]); used += w + gap; });
    let top = 0;
    lines.forEach((row, r) => {
      let x = (W - row.reduce((a, b) => a + b[2] + gap, -gap)) / 2;
      const y = 22 + r * (ph + 8);
      top = y + ph / 2;
      for (const [p, i, w] of row) {
        const hot = st.k !== undefined && i >= st.k && i <= st.to, gone = st.end !== undefined || st.k >= 0 && i < st.k, plain = st.k === undefined && !st.end;
        g.box("p" + i, x + w / 2, y, w, ph, { t: p || '""', size: ps, c: hot ? "red" : plain ? "line" : kind(p), fill: plain ? "pane" : "tint", on: hot, bold: hot, dim: gone && .4 });
        x += w + gap;
      }
    });
    // Left: the folder tree. Right: the stack.
    const y0 = top + 30, rh = phone ? 34 : 46, bh = phone ? 26 : 34, fs = phone ? 15 : 18, room = phone ? W * .62 : 460, sw = phone ? W - room - 14 : 190, left = phone ? 6 : (W - room - sw - 60) / 2 + 40;
    const ind = Math.min(phone ? 26 : 46, (room - 130) / Math.max(1, deep)), sx = phone ? W - sw / 2 - 3 : left + room + sw / 2 + 20;
    g.text("tt", left, y0, ["cây thư mục", "folder tree"], { a: "start", size: 15, bold: true, c: "ink" });
    g.text("ts", sx, y0, "stack", { size: 15, bold: true, c: "ink" });
    const ty = (i) => y0 + 16 + (i + .5) * rh, depth = (p) => p.split("/").length - 1, tx = (p) => left + 14 + depth(p) * ind;
    let mark = null;
    order.forEach((p, i) => {
      if (nodes.indexOf(p) >= st.seen) return;
      const name = p ? p.slice(p.lastIndexOf("/") + 1) : ["/ (gốc)", "/ (root)"], w = p ? Math.max(bh, wide(name, fs) + 18) : wide("/ (root)", fs) + 14, here = p === st.here, along = p === "" || st.here === p || st.here.startsWith(p + "/");
      if (p) {
        const q = p.slice(0, p.lastIndexOf("/")), qy = ty(order.indexOf(q));
        g.line("v" + p, tx(q), qy + bh / 2, tx(q), ty(i), { c: along ? "g0" : "line", w: along ? 3 : 2 });
        g.line("h" + p, tx(q), ty(i), tx(p) - 14, ty(i), { c: along ? "g0" : "line", w: along ? 3 : 2 });
      }
      g.box("n" + p, tx(p) - 14 + w / 2, ty(i), w, bh, { t: name, size: fs, c: here ? "red" : along ? "g0" : "line", fill: along ? "tint" : "pane", on: here, bold: here, dim: !along && .55 });
      if (here) mark = [tx(p) - 14 + w + 6, ty(i)];
    });
    if (mark) g.text("me", mark[0], mark[1], phone ? ["◀ ở đây", "◀ here"] : ["◀ đang ở đây", "◀ you are here"], { a: "start", c: "red", bold: true, size: phone ? 14 : 16 });
    const levels = Math.max(deep, order.length - 1, 2), sy = (k) => y0 + 16 + (levels - k + .5) * rh, floor = sy(0) - rh / 2 + 4;
    g.line("floorline", sx - sw / 2, floor, sx + sw / 2, floor, { c: "ink", w: 3 });
    g.text("bottom", sx, floor + 14, st.stack.length || st.out ? ["đáy", "bottom"] : ["rỗng", "empty"], { size: 14 });
    st.stack.forEach((x, k) => g.box("s" + k, sx, sy(k + 1), sw - 8, rh - 6, { t: x, size: fs, c: "g0", fill: "tint", on: st.fresh && k === st.stack.length - 1, bold: true, r: 4 }));
    if (st.out) g.box("s" + st.stack.length, sx, sy(st.stack.length + 1), sw - 8, rh - 6, { t: [`${st.out} ra`, `${st.out} out`], size: fs, c: "red", fill: "none", dash: true, on: true, r: 4 });
    const foot = y0 + 16 + (levels + 1) * rh + 16;
    if (st.end) g.box("ans", W / 2, foot + 14, Math.min(W - 8, Math.max(110, wide(st.end, 22) + 30)), 38, { t: st.end, size: Math.min(22, (W - 30) / st.end.length / .6), c: "g2", fill: "tint", on: true, bold: true });
  },
};
