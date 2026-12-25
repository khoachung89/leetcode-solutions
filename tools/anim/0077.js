const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 77, Combinations. Numbers are picked in increasing order while a tree grows one leaf per combination, and branches that would run out of numbers are shown crossed off before they are entered. Viewers play, pause, step or scrub, switch language, change speed and try other n and k.",
  samples: {
    main: { name: ["Chọn 2 trong 4", "2 out of 4"], input: [4, 2] },
    three: { name: ["Chọn 3 trong 5", "3 out of 5"], input: [5, 3] },
    all: { name: ["Lấy hết", "Take them all"], input: [3, 3] },
  },
  random() {
    const n = 2 + Math.floor(Math.random() * 4);
    return [n, 1 + Math.floor(Math.random() * Math.min(3, n))];
  },
  code: [
    "result, path = [], []",
    "def backtrack(start):",
    "    if len(path) == k:",
    ["        result.append(path[:]); return  # chép lại", "        result.append(path[:]); return  # a copy"],
    "    last = n - (k - len(path)) + 1",
    "    for i in range(start, last + 1):",
    "        path.append(i)",
    "        backtrack(i + 1)",
    ["        path.pop()  # quay lui", "        path.pop()  # step back"],
    "backtrack(1)",
  ],

  record([n, k]) {
    const steps = [], result = [], visits = [], path = [], s = (x) => x === 1 ? "" : "s", num = (x, l) => x.toLocaleString(l ? "en" : "vi"), list = (a) => `[${a.join(", ")}]`;
    // The real algorithm, noting every node it enters.
    (function backtrack(start) {
      if (path.length === k) { result.push([...path]); return; }
      const last = n - (k - path.length) + 1;
      for (let i = start; i <= last; i++) { path.push(i); visits.push([...path]); backtrack(i + 1); path.pop(); }
    })(1);
    const total = result.length, C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
    if (total !== C(n, k) || new Set(result.map(String)).size !== total) throw new Error("wrong number of combinations");
    let seen = 0, found = 0, at = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: [...at], seen, found, tree: part > 1, calc: part === 2 ? [{ c: "g2", t: [`đã có <strong>${found}</strong> / ${num(total, 0)} tổ hợp`, `<strong>${found}</strong> of ${num(total, 1)} combination${s(total)}`] }] : undefined, ...extra });

    push(0, [`Chọn ${k} trong ${n} số`, `Choose ${k} out of ${n}`], [`Từ các số 1 đến ${n}, liệt kê <b>mọi cách chọn ${k} số khác nhau</b>.`, `From the numbers 1 to ${n}, list <b>every way to choose ${k} different number${s(k)}</b>.`]);
    push(0, [`Có ${num(total, 0)} cách chọn`, `There ${total === 1 ? "is" : "are"} ${num(total, 1)} way${s(total)}`], ["<b>Thứ tự không quan trọng</b>: 1 rồi 2 hay 2 rồi 1 cũng chỉ là một cách chọn. Mỗi cách phải xuất hiện đúng một lần.", "<b>Order does not matter</b>: 1 then 2 or 2 then 1 is the same choice. Each choice must appear exactly once."], { all: true });

    push(1, ["Chọn tùy ý thì bị trùng", "Free choice makes duplicates"], ["Với n = 4, k = 2, nếu mỗi vị trí lấy bất kỳ số nào chưa dùng, ta có 12 dãy nhưng <b>6 dãy là bản sao</b>. Với k = 10, mỗi cách bị lặp tới <b>3.628.800</b> lần.", "For n = 4, k = 2, letting each position take any unused number gives 12 lists, and <b>6 are repeats</b>. For k = 10, each choice shows up <b>3,628,800</b> times."], { pairs: true });
    // n = 20, k = 18: calls without and with the upper limit of the loop.
    const calls = (cut) => { let sum = 0; for (let d = 0; d <= 18; d++) sum += cut ? C(d + 2, d) : C(20, d); return sum; }, slow = calls(false), fast = calls(true);
    push(1, ["Đi vào ngõ cụt", "Walking into dead ends"], [`Chọn 18 trong 20 chỉ có 190 cách. Nhưng nếu cứ thử cả khi <b>không còn đủ số</b> để điền nốt, hàm bị gọi <b>${num(slow, 0)}</b> lần.`, `Choosing 18 out of 20 has only 190 answers. But if we keep trying when <b>too few numbers are left</b> to finish, the function is called <b>${num(slow, 1)}</b> times.`], { bars: [slow, fast] });

    push(2, ["Luôn chọn theo thứ tự tăng", "Always pick in increasing order"], ["Đã chọn số i thì số sau chỉ lấy <b>từ i + 1 trở đi</b>. Vậy mỗi tổ hợp chỉ có một cách tạo ra: không bao giờ trùng.", "After picking i, the next number comes only <b>from i + 1 on</b>. So each combination can be built in one way only: never a repeat."], { lines: [0, 1, 7, 9] });
    const last0 = n - k + 1;
    push(2, ["Và chừa đủ số cho phần sau", "And leave enough for the rest"], k > 1 ? [`Vị trí 1 còn cần ${k - 1} số nữa phía sau, nên chỉ thử tới <b>${last0}</b>. ${last0 < n ? `Từ ${last0 + 1} trở lên chắc chắn thiếu số: <b>cắt luôn</b>, không bước vào.` : ""}`, `After position 1 we still need ${k - 1} more, so try only up to <b>${last0}</b>. ${last0 < n ? `From ${last0 + 1} on there are surely too few left: <b>cut them</b> without entering.` : ""}`] : ["Ở đây chỉ chọn một số, không cần chừa số nào. Thử mọi số từ đầu đến cuối.", "Here we pick a single number, so nothing has to be left over. Try every number."], { start: true, lines: [4, 5] });
    let v = 0;
    for (; v < visits.length; v++) {
      if (steps.length > 40) {
        seen = visits.length; found = total; at = [];
        push(2, ["Tua nhanh", "Fast forward"], ["Phần còn lại lặp lại đúng ba việc: đặt vào, chép lại, lấy ra.", "The rest repeats the same three moves: put in, copy, take out."], { lines: [5, 6, 7, 8] });
        break;
      }
      const to = visits[v], d = to.length, i = to[d - 1], out = at.slice(d - 1), full = d === k;
      at = [...to]; seen = v + 1;
      if (full) found++;
      const back = out.length ? [`Lấy ${out.join(", ")} ra. `, `Take out ${out.join(", ")}. `] : ["", ""], lastNext = n - (k - d) + 1, only = lastNext === i + 1;
      push(2, full ? [`Được ${list(at)}`, `Found ${list(at)}`] : [out.length ? `Lùi lại: đặt ${i} ở vị trí ${d}` : `Đặt ${i} ở vị trí ${d}`, out.length ? `Step back: ${i} in position ${d}` : `Put ${i} in position ${d}`],
        full ? [`${back[0]}Đặt ${i} vào là đủ ${k} số: <b>chép lại</b> vào result.${found === 1 ? " Phải chép vì path còn thay đổi." : ""}`, `${back[1]}With ${i} in place we have ${k} number${s(k)}: <b>copy</b> it into result.${found === 1 ? " A copy, because path will change." : ""}`]
        : [`${back[0]}Còn thiếu ${k - d} số. Số tiếp theo ${only ? `chỉ có thể là <b>${i + 1}</b>` : `nằm từ <b>${i + 1} đến ${lastNext}</b>`}${lastNext < n ? `, vì lớn hơn thì không đủ số` : ""}.`, `${back[1]}${k - d} more to go. The next number ${only ? `can only be <b>${i + 1}</b>` : `is from <b>${i + 1} to ${lastNext}</b>`}${lastNext < n ? ", since anything larger leaves too few" : ""}.`],
        { fresh: true, lines: full ? out.length ? [8, 5, 6, 2, 3] : [6, 2, 3] : out.length ? [8, 5, 6, 7, 4] : [6, 7, 4] });
    }
    at = []; seen = visits.length;
    const end = { done: true };
    push(3, [`Xong: ${num(total, 0)} tổ hợp`, `Done: ${num(total, 1)} combination${s(total)}`], ["Mỗi <b>lá</b> ở tầng cuối là một tổ hợp, các số trên đường từ gốc xuống luôn tăng dần. Mọi nhánh đã vào đều <b>tới được một lá</b>.", "Each <b>leaf</b> on the last level is one combination, with numbers increasing on the way down. Every branch we entered <b>reached a leaf</b>."], end);
    push(3, ["Chi phí", "Cost"], ["Có C(n, k) đáp án, chép mỗi cái mất O(k): thời gian <b>O(k · C(n, k))</b>. Bộ nhớ O(k) cho path và đệ quy, chưa kể kết quả.", "There are C(n, k) answers and copying each takes O(k): <b>O(k · C(n, k))</b> time. Path and recursion take O(k) memory, besides the output."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thứ tự không quan trọng thì hãy <b>tự đặt ra một thứ tự</b>. Và trước khi đi vào một nhánh, hỏi: còn đủ để hoàn thành không?", "When order does not matter, <b>impose one</b>. And before entering a branch ask: is there still enough to finish?"], end);
    return { n, k, result, visits, answer: result, steps };
  },

  draw(st, g, { n, k, result, visits }) {
    const { W } = g, phone = W < 500, side = W >= 900, depth = st.at.length;
    // Tree on the right on a wide page, under the cards on a phone.
    const tw = side ? 620 : W - 4, tx = side ? W - tw - 6 : 2, left = side ? W - tw - 60 : W, c = Math.min(phone ? 34 : 50, (left - 40) / (n + k)), px = side ? left / 2 : Math.max(52, (c * n) / 2 + 4), qx = side ? left / 2 : W - (c * k) / 2 - 4;
    const NX = (i) => px + (i - (n + 1) / 2) * c, QX = (d) => qx + (d - (k - 1) / 2) * c, ny = side ? 56 : 50, qy = side ? 166 : ny, rs = side ? 248 : null;
    const lo = depth ? st.at[depth - 1] + 1 : 1, hi = n - (k - depth) + 1, asking = st.tree && depth < k && (st.start || st.fresh);
    g.text("nt", px, 14, [`các số 1..${n}`, `numbers 1..${n}`], { size: 15, bold: true, c: "ink" });
    g.text("qt", qx, side ? qy - 40 : 14, "path", { size: 15, bold: true, c: "ink" });
    for (let i = 1; i <= n; i++) {
      const used = st.at.includes(i), open = asking && i >= lo && i <= hi, late = asking && i > hi;
      g.box("slotn" + i, NX(i), ny, c - 5, c - 5, { t: used || !late ? String(i) : `${i}`, size: c * .46, c: used ? "g0" : open ? "g4" : late ? "red" : "line", fill: used || open ? "tint" : "pane", on: open, dash: late, bold: used || open, dim: asking && !used && !open && !late });
      if (late) g.text("lx" + i, NX(i), ny + c / 2 + 9, "✗", { c: "red", bold: true, size: 15 });
    }
    if (asking) g.text("ask", hi > lo ? (NX(lo) + NX(hi)) / 2 : NX(lo), ny + c / 2 + 10, hi > lo ? ["chọn được", "allowed"] : "✓", { c: "g4", bold: true, size: phone ? 13 : 15 });
    for (let d = 0; d < k; d++) {
      g.box("hole" + d, QX(d), qy, c - 3, c - 3, { dash: true, fill: "none", layer: 0, c: "g0" });
      if (d < depth) g.box("in" + d, QX(d), qy, c - 7, c - 7, { t: String(st.at[d]), size: c * .46, c: st.fresh && d === depth - 1 ? "red" : "g0", fill: "tint", on: st.fresh && d === depth - 1, bold: true, from: [NX(st.at[d]), ny] });
      g.text("pos" + d, QX(d), qy + c / 2 + 10, String(d + 1), { size: 13 });
    }
    const top = side ? 28 : ny + c / 2 + 44, mid = tx + tw / 2;
    if (st.all) result.forEach((a, i) => {
      const cols = result.length === 6 ? side ? 3 : 6 : 5, rows = Math.ceil(result.length / cols), row = Math.floor(i / cols), inRow = row === rows - 1 ? result.length - row * cols : cols, w = Math.min(120, tw / cols);
      g.box("al" + i, mid + (i % cols - (inRow - 1) / 2) * w, top + 40 + row * 54, w - 8, 42, { t: a.join(" "), size: 19, c: "g2", fill: "tint", bold: true });
    });
    if (st.pairs) {
      const w = Math.min(phone ? 84 : 110, tw / 4), all = [];
      for (let a = 1; a <= 4; a++) for (let b = 1; b <= 4; b++) if (a !== b) all.push([a, b]);
      all.forEach(([a, b], i) => g.box("pr" + i, mid + (Math.floor(i / 3) - 1.5) * w, top + 20 + (i % 3) * 50, w - 10, 38, { t: `${a} ${b}`, size: 19, c: a < b ? "g2" : "red", fill: a < b ? "tint" : "none", dash: a > b, on: a < b, bold: a < b }));
      g.text("prt", mid, top + 168, ["Nét đứt đỏ: đã có rồi, chỉ khác thứ tự", "Dashed red: seen already, in another order"], { size: phone ? 14 : 16 });
    }
    if (st.bars) {
      const full = tw * (phone ? .92 : .8), bx = mid - full / 2;
      [[["không cắt nhánh", "without cutting"], st.bars[0], "red"], [["có cắt nhánh", "with cutting"], st.bars[1], "g2"]].forEach(([name, v, col], i) => {
        const y = top + 16 + i * 74, w = Math.max(4, full * v / st.bars[0]);
        g.text("bn" + i, bx, y, name, { a: "start", size: 16, bold: true, c: col });
        g.text("bv" + i, bx + full, y, [`${v.toLocaleString("vi")} lần gọi`, `${v.toLocaleString("en")} calls`], { a: "end", size: 16, c: "ink", bold: true });
        g.box("bb" + i, bx + w / 2, y + 26, w, 22, { c: col, fill: "solid", r: 3 });
      });
      g.text("bt", mid, top + 156, "n = 20, k = 18", { size: 15 });
    }
    const lift = phone ? 52 : side ? k < 3 ? 96 : 80 : 62, foot = top + 12 + k * lift;
    if (st.tree) {
      // Lay the whole tree out once: every leaf and every cut branch gets one column.
      const nodes = [], order = new Map(visits.map((x, i) => [x.join(), i + 1]));
      let col = 0;
      const lay = (p, start) => {
        const node = { p, d: p.length, id: p.join() || "root", when: p.length ? order.get(p.join()) : 0 }, kids = [];
        nodes.push(node);
        if (p.length < k) for (let i = start; i <= n; i++) {
          if (i > n - (k - p.length) + 1) { const cut = { p: [...p, i], d: p.length + 1, id: "x" + [...p, i].join(), cut: true, when: node.when, x: col++, up: node }; nodes.push(cut); kids.push(cut); }
          else { const kid = lay([...p, i], i + 1); kid.up = node; kids.push(kid); }
        }
        node.x = kids.length ? (kids[0].x + kids.at(-1).x) / 2 : col++;
        return node;
      };
      lay([], 1);
      const w = Math.min(phone ? 56 : 84, tw / col), X = (o) => mid + (o.x - (col - 1) / 2) * w, Y = (o) => top + 12 + o.d * lift, r = Math.min(phone ? 32 : 40, w - 3), now = st.at.join();
      for (const o of nodes) {
        if (o.when > st.seen || st.part === 2 && !st.start && !st.fresh && !st.seen && o.d) continue;
        const along = st.tree && !st.done && depth && !o.cut && (!o.d || now === o.id || now.startsWith(o.id + ",")), on = along && now === o.id && st.fresh, leaf = o.d === k;
        if (o.up) g.line("e" + o.id, X(o.up), Y(o.up) + r / 2, X(o), Y(o) - r / 2, { c: o.cut ? "red" : along ? "g0" : "line", w: along ? 4 : 2, dash: o.cut, dim: o.cut });
        if (!o.d) g.box("n" + o.id, X(o), Y(o), phone ? 58 : 74, phone ? 28 : 34, { t: ["bắt đầu", "start"], size: 14, r: 14, c: along ? "g0" : "line", fill: along ? "tint" : "pane" });
        else g.box("n" + o.id, X(o), Y(o), r, r, { t: String(o.p.at(-1)), size: Math.max(13, r * .46), r: leaf || o.cut ? 6 : r / 2, c: o.cut || on ? "red" : leaf ? "g2" : along ? "g0" : "line", fill: o.cut ? "none" : leaf || along ? "tint" : "pane", on: on || along, dash: o.cut, bold: on, ink: o.cut ? "red" : "ink", dim: o.cut && .75 });
        if (o.cut) g.text("no" + o.id, X(o), Y(o) + r / 2 + 9, "✗", { c: "red", size: 14, bold: true });
      }
      // The answers collected so far.
      const cols = result.length === 6 ? side ? 3 : 6 : 5, cw = Math.min(side ? 84 : 66, (side ? left - 10 : W) / cols), rx = side ? left / 2 : W / 2, ry = side ? rs : foot + r / 2 + 14, rows = Math.ceil(result.length / cols);
      g.text("rt", rx, ry, st.found ? ["result", "result"] : ["result: còn trống", "result: empty"], { size: 15, bold: true, c: "ink" });
      result.slice(0, st.found).forEach((a, i) => { const row = Math.floor(i / cols), inRow = row === rows - 1 ? result.length - row * cols : cols; g.box("rs" + i, rx + (i % cols - (inRow - 1) / 2) * cw, ry + 30 + row * 36, cw - 6, 30, { t: a.join(" "), size: 16, c: "g2", fill: "tint", on: st.fresh && depth === k && i === st.found - 1, bold: true, from: [QX((k - 1) / 2), qy] }); });
      g.text("floor", 0, ry + 30 + (rows - 1) * 36 + 10, "");
    }
  },
};
