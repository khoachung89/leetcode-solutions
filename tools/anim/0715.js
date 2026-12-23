const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 715, Range Module. Tracked ranges lie as bars on a number line; adding a range melts a block of bars together, removing one cuts it, and a query looks at a single bar. Viewers play, pause, step or scrub, switch language, change speed and try random calls. It reads like an interval merging visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["add", 2, 6], ["add", 8, 12], ["add", 14, 18], ["add", 5, 9], ["remove", 4, 15], ["query", 2, 4], ["query", 3, 16]] },
    book: { name: ["Ví dụ của đề", "LeetCode example"], input: [["add", 10, 20], ["remove", 14, 16], ["query", 10, 14], ["query", 13, 15], ["query", 16, 17]] },
    touch: { name: ["Hai đoạn chạm nhau", "Touching ranges"], input: [["add", 1, 5], ["add", 5, 10], ["query", 1, 10], ["remove", 5, 6], ["query", 4, 6]] },
  },
  random() {
    const pick = (n) => Math.floor(Math.random() * n), kinds = ["add", "add", "add", ["add", "remove"][pick(2)], "remove", "query", "query"];
    return kinds.map((k) => { const l = 1 + pick(14); return [k, l, Math.min(17, l + 1 + pick(5))]; });
  },
  input([ops, args]) { return ops.slice(1).map((op, i) => [op.replace("Range", ""), ...args[i + 1]]); },
  expected({ output }) { return output.slice(1); },
  code: [
    "def addRange(self, left, right):",
    ["    i = bisect_left(self.ends, left)       # đoạn đầu có end >= left", "    i = bisect_left(self.ends, left)       # first with end >= left"],
    ["    j = bisect_right(self.starts, right)   # đoạn đầu có start > right", "    j = bisect_right(self.starts, right)   # first with start > right"],
    "    if i < j: left = min(left, starts[i]); right = max(right, ends[j-1])",
    "    starts[i:j] = [left]; ends[i:j] = [right]",
    "def removeRange(self, left, right):",
    "    i = bisect_right(self.ends, left); j = bisect_left(self.starts, right)",
    ["    # giữ phần thò ra bên trái và bên phải", "    # keep what sticks out on the left and on the right"],
    "    replace block i..j-1 by [starts[i], left) and [right, ends[j-1])",
    "def queryRange(self, left, right):",
    ["    i = bisect_right(self.starts, left) - 1   # đoạn cuối có start <= left", "    i = bisect_right(self.starts, left) - 1   # last with start <= left"],
    "    return i >= 0 and self.ends[i] >= right",
  ],

  record(calls) {
    const steps = [], out = [], adds = calls.filter((c) => c[0] === "add"), R = (l, r) => `[${l}, ${r})`;
    let list = [], id = 0, most = 1;                       // [start, end, id], sorted, never touching
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, list: list.map((x) => [...x]), op: null, hot: [], done: 0, results: [...out], calc: [], ...extra });
    // Independent check: one yes/no per elementary piece of the line.
    const pts = [...new Set(calls.flatMap((c) => [c[1], c[2]]))].sort((a, b) => a - b), on = Array(pts.length).fill(false);
    const truth = calls.map(([k, l, r]) => { const a = pts.indexOf(l), b = pts.indexOf(r); if (k === "query") return on.slice(a, b).every(Boolean); on.fill(k === "add", a, b); return null; });

    push(0, ["Theo dõi các khoảng số", "Keep track of ranges of numbers"], ["Có ba lệnh: <b>add</b> bắt đầu theo dõi một khoảng, <b>remove</b> thôi theo dõi, <b>query</b> hỏi xem cả khoảng có đang được theo dõi hết không.", "There are three commands: <b>add</b> starts tracking a range, <b>remove</b> stops tracking it, <b>query</b> asks whether the whole range is tracked right now."], { menu: true });
    push(0, ["Khoảng nửa mở [left, right)", "Half-open ranges [left, right)"], [`${R(calls[0][1], calls[0][2])} gồm ${calls[0][1]} và mọi số thực tới sát ${calls[0][2]}, nhưng <b>không gồm ${calls[0][2]}</b>. Chấm đặc là “có”, chấm rỗng là “không”.`, `${R(calls[0][1], calls[0][2])} holds ${calls[0][1]} and every real number up to ${calls[0][2]}, but <b>not ${calls[0][2]} itself</b>. A solid dot means “in”, a hollow dot “out”.`], { op: calls[0], half: true });
    const asks = calls.map((c, i) => [c, truth[i]]).filter(([c]) => c[0] === "query").slice(0, 4);
    push(0, ["Các câu hỏi cần trả lời", "The questions to answer"], asks.length ? [`${asks.map(([c, v]) => `${R(c[1], c[2])}: <b>${v ? "có" : "không"}</b>`).join(", ")}. Chỉ cần thiếu một số bất kỳ thì câu trả lời là không.`, `${asks.map(([c, v]) => `${R(c[1], c[2])}: <b>${v ? "yes" : "no"}</b>`).join(", ")}. If even one number is missing, the answer is no.`] : ["Ở đây không có câu hỏi nào, nhưng cấu trúc vẫn phải sẵn sàng trả lời bất cứ lúc nào.", "There is no question here, but the structure must be ready to answer at any time."], { menu: true, answers: truth });

    push(1, ["Đánh dấu từng số một?", "Mark every single number?"], ["Các số ở đây là số thực, không đếm hết được. Dù chỉ xét số nguyên thì toạ độ tới <b>1 tỉ</b>: một lần add có thể phải tô cả tỉ ô.", "These are real numbers, so they cannot be listed. Even with whole numbers, positions reach <b>1 billion</b>: one add could mean painting a billion cells."], { raw: adds.slice(0, 5) });
    push(1, ["Cứ chép mọi khoảng vào danh sách?", "Just append every range to a list?"], [adds.length > 1 ? `${adds.length} khoảng add nằm <b>lộn xộn, có thể đè lên nhau</b>. Mỗi query phải ghép nhiều khoảng, mỗi remove phải cắt từng khoảng. Với 10 000 lệnh là cỡ 100 triệu lượt.` : "Nhiều khoảng add sẽ <b>nằm lộn xộn, đè lên nhau</b>. Mỗi query phải ghép nhiều khoảng, mỗi remove phải cắt từng khoảng. Với 10 000 lệnh là cỡ 100 triệu lượt.", adds.length > 1 ? `The ${adds.length} added ranges lie in <b>a mess and may overlap</b>. Each query must piece ranges together, each remove must cut them all. With 10,000 calls that is about 100 million visits.` : "Many added ranges would lie in <b>a mess and may overlap</b>. Each query must piece ranges together, each remove must cut them all. With 10,000 calls that is about 100 million visits."], { raw: adds.slice(0, 5) });

    push(2, ["Luôn giữ danh sách thật gọn", "Always keep the list tidy"], ["Lưu các đoạn <b>xếp theo thứ tự, không đè, không chạm nhau</b>. Hễ chạm nhau thì nhập làm một. Hai hàng starts và ends vì thế đều tăng dần, tìm bằng <b>tìm nhị phân</b> được.", "Store pieces <b>in order, never overlapping, never touching</b>. If two touch, melt them into one. Then starts and ends both increase, so <b>binary search</b> works on them."]);
    calls.forEach(([k, l, r], q) => {
      const op = [k, l, r], base = { op, done: q, now: q }, last = { op, done: q + 1, now: q }, name = `${k}Range(${l}, ${r})`;
      const count = (n) => [n === 1 ? "một đoạn" : `${n} đoạn liền nhau`, n === 1 ? "one piece" : `${n} pieces in a row`];
      if (k === "add") {
        let i = 0, j = 0;
        while (i < list.length && list[i][1] < l) i++;
        while (j < list.length && list[j][0] <= r) j++;
        const calc = [{ c: "red", t: `i = <strong>${i}</strong>` }, { c: "red", t: `j = <strong>${j}</strong>` }], hot = list.slice(i, j).map((x) => x[2]), a = i < j ? Math.min(l, list[i][0]) : l, b = i < j ? Math.max(r, list[j - 1][1]) : r;
        if (i < j) push(2, [`${name}: nó chạm vào đâu?`, `${name}: what does it touch?`], [`Tìm các đoạn có <b>end ≥ ${l}</b> và <b>start ≤ ${r}</b>: đè lên hoặc chỉ chạm cũng tính. Được ${count(j - i)[0]}, vị trí ${i}${j - i > 1 ? ` đến ${j - 1}` : ""}.`, `Look for pieces with <b>end ≥ ${l}</b> and <b>start ≤ ${r}</b>: overlapping or just touching both count. That gives ${count(j - i)[1]}, at position${j - i > 1 ? "s" : ""} ${i}${j - i > 1 ? ` to ${j - 1}` : ""}.`], { ...base, hot, calc, lines: [0, 1, 2] });
        const old = list.slice(i, j), keep = i < j ? list[i][2] : id++;
        list.splice(i, j - i, [a, b, keep]);
        push(2, i < j ? [`Nhập thành ${R(a, b)}`, `Melt into ${R(a, b)}`] : [`${name}: thêm đoạn mới`, `${name}: a new piece`], i < j
          ? old.length === 1 && old[0][0] === a && old[0][1] === b ? [`Khoảng mới nằm gọn trong đoạn đã có, nên danh sách <b>không đổi</b>.`, `The new range lies inside an existing piece, so the list <b>stays the same</b>.`] : [`Lấy đầu nhỏ nhất và cuối lớn nhất: min = ${a}, max = ${b}. ${old.length > 1 ? `${old.length} đoạn cũ biến thành <b>một đoạn</b>.` : "Đoạn cũ <b>dài ra</b>."}`, `Take the smallest start and the largest end: min = ${a}, max = ${b}. ${old.length > 1 ? `${old.length} old pieces become <b>one</b>.` : "The old piece <b>grows</b>."}`]
          : [`Nó không đè, không chạm đoạn nào, nên chèn thẳng vào <b>vị trí ${i}</b> để danh sách vẫn đúng thứ tự.`, `It neither overlaps nor touches any piece, so insert it at <b>position ${i}</b> to keep the order.`], { ...last, hot: [keep], calc: i < j ? [] : calc, lines: i < j ? [3, 4] : [0, 1, 2, 4] });
        out.push(null);
      } else if (k === "remove") {
        let i = 0, j = 0;
        while (i < list.length && list[i][1] <= l) i++;
        while (j < list.length && list[j][0] < r) j++;
        const calc = [{ c: "red", t: `i = <strong>${i}</strong>` }, { c: "red", t: `j = <strong>${j}</strong>` }];
        out.push(null);
        if (i >= j) push(2, [`${name}: không trúng gì`, `${name}: nothing to cut`], ["Không đoạn nào thật sự đè lên khoảng này, nên danh sách giữ nguyên.", "No piece really overlaps this range, so the list stays as it is."], { ...last, calc, lines: [5, 6] });
        else {
          push(2, [`${name}: đè lên đoạn nào?`, `${name}: what does it overlap?`], [`Lần này cần <b>đè thật sự</b>: end > ${l} và start &lt; ${r}. Được ${count(j - i)[0]}, vị trí ${i}${j - i > 1 ? ` đến ${j - 1}` : ""}.`, `This time it must <b>really overlap</b>: end > ${l} and start &lt; ${r}. That gives ${count(j - i)[1]}, at position${j - i > 1 ? "s" : ""} ${i}${j - i > 1 ? ` to ${j - 1}` : ""}.`], { ...base, hot: list.slice(i, j).map((x) => x[2]), calc, lines: [5, 6] });
          const A = list[i], B = list[j - 1], rest = [];
          if (A[0] < l) rest.push([A[0], l, A[2]]);
          if (B[1] > r) rest.push([r, B[1], A[2] === B[2] && rest.length ? id++ : B[2]]);
          list.splice(i, j - i, ...rest);
          push(2, [rest.length ? `Còn lại ${rest.map((x) => R(x[0], x[1])).join(" và ")}` : "Không còn phần thừa nào", rest.length ? `Left over: ${rest.map((x) => R(x[0], x[1])).join(" and ")}` : "Nothing is left over"], rest.length === 2 ? ["Đoạn đầu thò ra bên trái, đoạn cuối thò ra bên phải. Khối cũ được thay bằng <b>hai mẩu</b> này, không bao giờ nhiều hơn.", "The first one sticks out on the left, the last one on the right. The block is replaced by these <b>two leftovers</b>, never more."] : rest.length ? [`Chỉ có phần thò ra <b>bên ${rest[0][1] === l && A[0] < l ? "trái" : "phải"}</b> được giữ lại.`, `Only the part that sticks out on the <b>${rest[0][1] === l && A[0] < l ? "left" : "right"}</b> stays.`] : ["Khoảng bị xoá phủ hết các đoạn này, nên chúng biến mất.", "The removed range covers these pieces completely, so they disappear."], { ...last, hot: rest.map((x) => x[2]), lines: [7, 8] });
        }
      } else {
        let i = -1;
        while (i + 1 < list.length && list[i + 1][0] <= l) i++;
        const c = list[i], ok = i >= 0 && c[1] >= r;
        out.push(ok);
        push(2, [`${name}: ${ok ? "có" : "không"}`, `${name}: ${ok ? "yes" : "no"}`], i < 0 ? [`Không đoạn nào bắt đầu ở ${l} hoặc trước đó, nên số ${l} đã không được theo dõi: <b>không</b>.`, `No piece starts at or before ${l}, so ${l} itself is not tracked: <b>no</b>.`]
          : [`Chỉ cần xem <b>một đoạn</b>: đoạn cuối cùng có start ≤ ${l}, là ${R(c[0], c[1])}. Nó ${ok ? `kéo tới ${c[1]} ≥ ${r}, phủ hết: <b>có</b>.` : `dừng ở ${c[1]} &lt; ${r}: <b>không</b>.`}`, `Only <b>one piece</b> matters: the last with start ≤ ${l}, which is ${R(c[0], c[1])}. It ${ok ? `reaches ${c[1]} ≥ ${r} and covers it all: <b>yes</b>.` : `stops at ${c[1]} &lt; ${r}: <b>no</b>.`}`], { ...last, hot: c ? [c[2]] : [], calc: [{ c: "red", t: `i = <strong>${i}</strong>` }], verdict: ok, lines: [9, 10, 11] });
      }
      most = Math.max(most, list.length);
    });
    if (JSON.stringify(out) !== JSON.stringify(truth)) throw new Error("recorded run differs from marking every piece of the line");
    const n = calls.length;
    push(3, ["Xong mọi lệnh", "All calls done"], [`Còn lại ${list.length ? `${list.length} đoạn: <b>${list.slice(0, 6).map((x) => R(x[0], x[1])).join(", ")}</b>` : "danh sách rỗng"}. ${asks.length ? `Trả lời: ${asks.map((x) => x[1] ? "có" : "không").join(", ")}.` : ""}`, `What remains: ${list.length ? `${list.length} piece${list.length === 1 ? "" : "s"}, <b>${list.slice(0, 6).map((x) => R(x[0], x[1])).join(", ")}</b>` : "an empty list"}. ${asks.length ? `The answers: ${asks.map((x) => x[1] ? "yes" : "no").join(", ")}.` : ""}`], { done: n });
    push(3, ["Chi phí", "Cost"], ["Tìm khối bằng tìm nhị phân: <b>O(log n)</b>. Query chỉ có vậy. Add và remove còn phải dời mảng, xấu nhất <b>O(n)</b>. Bộ nhớ O(n).", "Finding the block is a binary search: <b>O(log n)</b>. A query needs no more. Add and remove also shift the arrays, <b>O(n)</b> at worst. Memory O(n)."], { done: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Giữ các đoạn <b>luôn rời nhau và có thứ tự</b> thì lệnh nào cũng chỉ đụng tới một khối liền nhau, và mỗi câu hỏi chỉ cần xem đúng một đoạn.", "Keep the pieces <b>apart and in order</b>: every command then touches just one block in a row, and every question looks at just one piece."], { done: n });
    return { calls, lo: pts[0] - 1, hi: pts[pts.length - 1] + 1, most, raws: Math.min(5, adds.length), answer: out, steps };
  },

  draw(st, g, { calls, lo, hi, most }) {
    const { W } = g, side = W >= 640, n = calls.length, color = { add: "g0", remove: "g1", query: "g3" }, sign = { add: ["thêm", "add"], remove: ["xoá", "remove"], query: ["hỏi", "query"] };
    // The list of calls.
    const per = Math.min(n, side ? 7 : 3), cw = Math.min(150, W / per), rows = Math.ceil(n / per);
    calls.forEach(([k, l, r], q) => {
      const inRow = Math.min(per, n - Math.floor(q / per) * per), x = W / 2 + (q % per - (inRow - 1) / 2) * cw, y = 16 + Math.floor(q / per) * 33, now = st.now === q, res = st.answers ? st.answers[q] : st.results[q];
      const mark = k === "query" && typeof res === "boolean" ? res ? " ✓" : " ✗" : "";
      g.box("q" + q, x, y, cw - 6, 27, { t: [0, 1].map((e) => `${sign[k][e]} ${l}, ${r}${mark}`), size: side ? 15 : 14, c: color[k], fill: st.menu || q < st.done || st.part === 3 ? "tint" : "none", on: now, dim: !st.menu && !now && q >= st.done && st.part !== 3 && .55 });
    });
    // The number line.
    const unit = (W - 26) / (hi - lo), X = (v) => 13 + (v - lo) * unit, top = 16 + rows * 33 + 12, yo = top + 28, yb = yo + 40, ya = yb + 26;
    g.line("axis", 4, ya, W - 4, ya, { c: "soft", w: 1.5 });
    const gapped = [1, 2, 5, 10, 20, 50, 100].find((s) => unit * s >= 17) || Math.ceil(17 / unit);
    for (let v = lo + 1; v < hi; v++) if (v % gapped === 0) { const end = st.op && (st.op[1] === v || st.op[2] === v); g.line("k" + v, X(v), ya - 4, X(v), ya + 4, { c: "soft", w: 1.5 }); g.text("n" + v, X(v), ya + 16, String(v), { size: 13, c: end ? color[st.op[0]] : "soft", bold: !!end }); }
    const bar = (key, l, r, y, h, o) => {
      g.box(key, (X(l) + X(r)) / 2, y, (r - l) * unit, h, { r: 4, fill: "tint", ...o });
      g.box(key + "a", X(l), y, 11, 11, { r: 6, c: o.c, fill: "solid", dim: o.dim, layer: 2 });
      g.box(key + "z", X(r), y, 11, 11, { r: 6, c: o.c, fill: "pane", edge: 2.5, dim: o.dim, layer: 2 });
    };
    if (st.raw) st.raw.forEach(([, l, r], i) => bar("raw" + i, l, r, yb + 4 - i * 21, 13, { c: "g0", edge: 1.5 }));
    if (st.op) {
      const [k, l, r] = st.op, c = color[k];
      if (st.half) bar("op", l, r, yb, 22, { c, on: true });
      else {
        bar("op", l, r, yo, 12, { c, on: true });
        g.line("el", X(l), yo + 8, X(l), ya, { c, w: 1.5, dash: true });
        g.line("er", X(r), yo + 8, X(r), ya, { c, w: 1.5, dash: true });
        const words = st.verdict === undefined ? sign[k] : [`hỏi: ${st.verdict ? "có" : "không"}`, `query: ${st.verdict ? "yes" : "no"}`], half = g.t(words).length * 4.2;
        g.text("on", Math.max(half, Math.min(W - half, (X(l) + X(r)) / 2)), yo - 20, words, { size: 14, c, bold: true });
      }
    }
    for (const [l, r, id] of st.list) { const hot = st.hot.includes(id); bar("i" + id, l, r, yb, 22, { c: hot ? "red" : "g2", on: hot }); }
    // The two sorted lists.
    const yt = ya + 68, lab = 62, bw = Math.min(side ? 72 : 54, (W - lab) / most), x0 = (W - lab - most * bw) / 2 + lab;
    if (st.part >= 2) {
      g.text("ti", x0 - 10, yt - 22, ["vị trí", "index"], { size: 13, a: "end" });
      g.text("ts", x0 - 10, yt + 2, "starts", { size: 15, a: "end", c: "ink", bold: true });
      g.text("te", x0 - 10, yt + 36, "ends", { size: 15, a: "end", c: "ink", bold: true });
      for (let k = 0; k < Math.max(most, 1); k++) g.text("x" + k, x0 + (k + .5) * bw, yt - 22, String(k), { size: 13, dim: k >= st.list.length });
      st.list.forEach(([l, r, id], k) => {
        const hot = st.hot.includes(id), o = { size: 17, c: hot ? "red" : "g2", fill: "tint", on: hot };
        g.box("s" + id, x0 + (k + .5) * bw, yt + 2, bw - 6, 28, { ...o, t: String(l) });
        g.box("e" + id, x0 + (k + .5) * bw, yt + 36, bw - 6, 28, { ...o, t: String(r) });
      });
      if (!st.list.length) g.text("none", x0 + most * bw / 2, yt + 19, ["rỗng", "empty"], { size: 15 });
    }
    g.text("floor", 0, yt + 44, "");
  },
};
