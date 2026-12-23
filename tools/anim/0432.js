const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 432, All O`one Data Structure. Keys hop between the count buckets of a doubly linked list, buckets appear and are unlinked, and a hash map points at each key. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a linked list and hash map visualizer.",
  limit: 260,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["inc", "cat"], ["inc", "dog"], ["inc", "dog"], ["inc", "dog"], ["max"], ["inc", "cow"], ["inc", "cow"], ["dec", "dog"], ["min"], ["dec", "cat"], ["min"], ["max"]] },
    gap: { name: ["Số nhỏ nhất nhảy xa", "The minimum jumps"], input: [["inc", "a"], ["inc", "b"], ["inc", "b"], ["inc", "b"], ["inc", "b"], ["min"], ["dec", "a"], ["min"], ["dec", "b"], ["max"]] },
    empty: { name: ["Về lại rỗng", "Back to empty"], input: [["inc", "a"], ["inc", "a"], ["max"], ["dec", "a"], ["dec", "a"], ["max"], ["min"]] },
  },
  random() {
    const pick = (x) => x[Math.floor(Math.random() * x.length)], count = {}, ops = [];
    while (ops.length < 9 + Math.floor(Math.random() * 3)) {
      const keys = Object.keys(count), x = Math.random();
      if (keys.length && x < .22) ops.push([pick(["max", "min"])]);
      else if (keys.length && x < .42) { const k = pick(keys); if (!--count[k]) delete count[k]; ops.push(["dec", k]); }
      else { const k = pick(["a", "b", "b", "c", "d"]); count[k] = (count[k] || 0) + 1; ops.push(["inc", k]); }
    }
    ops.push(["max"], ["min"]);
    return ops;
  },
  input: ([ops, args]) => ops.slice(1).map((o, i) => o === "getMaxKey" ? ["max"] : o === "getMinKey" ? ["min"] : [o, args[i + 1][0]]),
  // A query may return any key with the extreme count, so whole sets of allowed keys are compared.
  expected: (c) => c.output.slice(1).filter((x) => x !== null).map((x) => x === "" ? [] : x.$oneOf ? [...x.$oneOf].sort() : [x]),
  code: [
    "def inc(key):",
    ["    cur = where.get(key, head)     # key mới: coi như đếm 0", "    cur = where.get(key, head)     # a new key counts as 0"],
    "    if cur.next.count != cur.count + 1:",
    "        insert_after(cur, cur.count + 1)",
    "    move(key, cur, cur.next)",
    "def dec(key):",
    "    cur = where[key]",
    "    if cur.count == 1: drop(key)",
    "    else:",
    "        if cur.prev.count != cur.count - 1:",
    "            insert_after(cur.prev, cur.count - 1)",
    "        move(key, cur, cur.prev)",
    ["# move và drop gỡ cur ra nếu nó rỗng", "# move and drop unlink cur once it is empty"],
    "def getMaxKey(): return any_key(tail.prev)",
    "def getMinKey(): return any_key(head.next)",
  ],

  record(ops) {
    const steps = [], keys = [...new Set(ops.filter((o) => o[1]).map((o) => o[1]))], count = {}, answer = [], said = [];
    let buckets = [], born = 0, at = -1, peak = [], shapes = [1, 1];
    const push = (part, title, text, extra = {}) => { steps.push({ part, title, text, at, said: [...said], buckets: buckets.map((b) => ({ ...b, keys: [...b.keys] })), ...extra }); shapes = [Math.max(shapes[0], buckets.length), Math.max(shapes[1], ...buckets.map((b) => b.keys.length))]; };
    // Counts after every operation, for the first two parts and as the check of the linked list.
    const plain = [{}];
    for (const [o, k] of ops) { const c = { ...plain.at(-1) }; if (o === "inc") c[k] = (c[k] || 0) + 1; if (o === "dec" && !--c[k]) delete c[k]; plain.push(c); }
    const end = plain.reduce((a, c) => Object.keys(c).length >= Object.keys(a).length ? c : a, {}), when = plain.lastIndexOf(end), rows = (c) => keys.filter((k) => c[k]).map((k) => [k, c[k]]);
    peak = rows(end); if (peak.length < 2) peak = [["a", 1], ["b", 4]];
    const own = rows(end).length >= 2, top = Math.max(...peak.map((x) => x[1])), low = Math.min(...peak.map((x) => x[1]));

    push(0, ["Đếm key, và hỏi ngay ai đứng đầu", "Count keys, and ask who leads"], ["<b>inc</b> cộng 1 cho một key, <b>dec</b> trừ 1. Key về 0 thì biến mất. Lúc nào cũng có thể hỏi <b>max</b> hoặc <b>min</b>: key nào có số đếm lớn nhất, nhỏ nhất?", "<b>inc</b> adds 1 to a key, <b>dec</b> takes 1 away. A key at 0 disappears. At any time we may ask <b>max</b> or <b>min</b>: which key has the largest or smallest count?"], { bars: rows(plain[0]) });
    push(0, own ? [`Sau ${when} thao tác`, `After ${when} operations`] : ["Một ví dụ nhỏ", "A small example"], [`${own ? "" : "Giả sử có hai key như hình. "}Số đếm lớn nhất là <b>${top}</b>, nhỏ nhất là <b>${low}</b>. Nhiều key bằng nhau thì trả về key nào cũng được.`, `${own ? "" : "Say there are two keys as shown. "}The largest count is <b>${top}</b>, the smallest is <b>${low}</b>. When keys tie, any of them may be returned.`], { bars: peak, ends: [top, low], at: own ? when - 1 : -1 });
    push(0, ["Yêu cầu khó: O(1)", "The hard part: O(1)"], ["Mỗi thao tác, kể cả max và min, phải xong trong thời gian <b>trung bình O(1)</b>, dù có bao nhiêu key đi nữa.", "Every operation, max and min included, must take <b>O(1) time on average</b>, no matter how many keys there are."], { bars: peak, ends: [top, low] });
    push(1, ["Chỉ một bảng đếm thì phải quét", "One table of counts must be scanned"], [`inc và dec rất nhanh. Nhưng muốn biết max thì phải <b>xem hết ${peak.length} key</b>. Với 25.000 key và 25.000 lần hỏi, đó là 625 triệu lần xem.`, `inc and dec are fast. But to find the max we must <b>look at all ${peak.length} keys</b>. With 25,000 keys and 25,000 questions that is 625 million looks.`], { bars: peak, scan: true });
    push(1, ["Nhớ sẵn min thì sao?", "Then just remember the min?"], ["Giả sử key đang có số đếm 1 là min, rồi bị trừ và <b>biến mất</b>. Min mới có thể là 2, là 5, là bất kỳ số nào. Lại phải quét từ đầu.", "Say the min is a key with count 1, and it is decremented and <b>disappears</b>. The new min may be 2, or 5, or anything. We are back to scanning."], { bars: [["x", 1], ["y", 5], ["z", 3]], gone: "x" });

    push(2, ["Ý chính: gom key theo số đếm", "Key idea: group keys by count"], ["Mỗi số đếm đang có là một <b>nhóm</b>. Các nhóm nối thành danh sách <b>tăng dần</b>, giữa hai lính canh head và tail. Số đếm chỉ đổi 1 mỗi lần, nên key chỉ nhảy sang <b>nhóm bên cạnh</b>.", "Each count in use is a <b>bucket</b>. Buckets are linked in <b>increasing</b> order between two sentinels, head and tail. Counts change by 1, so a key only hops to a <b>neighbouring bucket</b>."], { intro: true });
    const unlink = (cur, lines) => {
      if (cur.keys.length) return;
      push(2, [`Gỡ nhóm ×${cur.count} đã rỗng`, `Unlink the empty bucket ×${cur.count}`], ["Nối thẳng hai nhóm hai bên với nhau. Nhờ vậy nhóm đầu và nhóm cuối <b>luôn có key</b>.", "Join its two neighbours directly. That way the first and last buckets <b>always hold a key</b>."], { dying: cur.id, lines });
      buckets = buckets.filter((b) => b !== cur);
    };
    ops.forEach(([o, k], step) => {
      at = step;
      if (o === "inc" || o === "dec") {
        const d = o === "inc" ? 1 : -1, i = buckets.findIndex((b) => b.keys.includes(k)), cur = buckets[i], from = cur?.count || 0, to = from + d;
        count[k] = to;
        let near = buckets[d > 0 ? i + 1 : i - 1];
        if (to && near?.count !== to) {
          near = { id: "b" + born++, count: to, keys: [] };
          buckets.splice(d > 0 ? i + 1 : i, 0, near);
          push(2, [`${o} ${k}: tạo nhóm ×${to}`, `${o} ${k}: create bucket ×${to}`], from ? [`Bảng băm chỉ thẳng tới nhóm ×${from} của ${k}. Bên ${d > 0 ? "phải" : "trái"} nó chưa có nhóm ×${to}, nên <b>chèn vào ngay đó</b>.`, `The hash map leads straight to bucket ×${from} of ${k}. There is no ×${to} on its ${d > 0 ? "right" : "left"}, so <b>insert it right there</b>.`] : [`${k} là key mới, coi như đang đếm 0 ở head. Ngay sau head chưa có nhóm ×1, nên chèn vào.`, `${k} is new: treat it as count 0, sitting at head. There is no ×1 right after head, so insert it.`], { hot: k, fresh: near.id, lines: d > 0 ? [0, 1, 2, 3] : [5, 6, 9, 10] });
        }
        if (cur) cur.keys = cur.keys.filter((x) => x !== k);
        if (to) near.keys.push(k);
        if (!to) push(2, [`dec ${k}: về 0, biến mất`, `dec ${k}: it hits 0 and leaves`], [`${k} đang ở nhóm ×1, trừ 1 là hết. Xóa nó khỏi nhóm và khỏi bảng băm.`, `${k} was in bucket ×1, so one less is zero. Remove it from the bucket and from the hash map.`], { lines: [5, 6, 7] });
        else push(2, from ? [`${o} ${k}: từ ×${from} sang ×${to}`, `${o} ${k}: from ×${from} to ×${to}`] : [`inc ${k}: vào nhóm ×1`, `inc ${k}: into bucket ×1`], from ? [`Chuyển ${k} sang nhóm bên cạnh và cho bảng băm trỏ tới nhóm mới. Không phải tìm kiếm gì.`, `Move ${k} next door and point the hash map at its new bucket. Nothing had to be searched.`] : [`${k} giờ có số đếm 1, và bảng băm nhớ nhóm của nó.`, `${k} now has count 1, and the hash map remembers its bucket.`], { hot: k, lines: d > 0 ? [0, 1, 2, 4] : [5, 6, 9, 11] });
        if (cur) unlink(cur, [12]);
      } else {
        const b = o === "max" ? buckets.at(-1) : buckets[0], word = o === "max" ? ["cuối", "last"] : ["đầu", "first"], got = b ? b.keys[0] : "";
        answer.push(b ? [...b.keys].sort() : []); said[step] = got || '""';
        push(2, b ? [`${o}: trả về ${got}`, `${o}: return ${got}`] : [`${o}: chưa có key nào`, `${o}: there are no keys`], b ? [`Nhóm ${word[0]} danh sách có số đếm ${o === "max" ? "lớn" : "nhỏ"} nhất, là ×${b.count}. ${b.keys.length > 1 ? `Lấy key nào trong ${b.keys.length} key ở đó cũng được.` : "Lấy key duy nhất ở đó."} Không cần quét.`, `The ${word[1]} bucket has the ${o === "max" ? "largest" : "smallest"} count, ×${b.count}. ${b.keys.length > 1 ? `Any of its ${b.keys.length} keys will do.` : "Take its only key."} No scan needed.`] : ["head và tail đứng cạnh nhau, tức là danh sách rỗng. Trả về chuỗi rỗng.", "head and tail are neighbours, so the list is empty. Return the empty string."], { look: b?.id, side: o, hot: got, lines: [o === "max" ? 13 : 14] });
      }
      const now = plain[step + 1], list = buckets.flatMap((b) => b.keys.map((x) => [x, b.count]));
      if (list.length !== Object.keys(now).length || list.some(([x, c]) => now[x] !== c) || buckets.some((b, i) => !b.keys.length || i && buckets[i - 1].count >= b.count)) throw new Error("the linked buckets differ from plain counting");
    });
    push(3, ["Xong: không lần nào phải quét", "Done: never a scan"], buckets.length ? [`Sau ${ops.length} thao tác còn ${buckets.length} nhóm. min nằm ở nhóm đầu, max nằm ở nhóm cuối, <b>lúc nào cũng vậy</b>.`, `After ${ops.length} operations ${buckets.length} bucket${buckets.length > 1 ? "s remain" : " remains"}. The min is in the first bucket, the max in the last, <b>at all times</b>.`] : [`Sau ${ops.length} thao tác, danh sách lại rỗng: chỉ còn head và tail.`, `After ${ops.length} operations the list is empty again: only head and tail are left.`]);
    push(3, ["Chi phí", "Cost"], ["Mỗi thao tác chỉ tra bảng băm và sửa vài liên kết: trung bình <b>O(1)</b>. Bộ nhớ <b>O(số key)</b>, vì nhóm nào cũng chứa ít nhất một key.", "Each operation is one hash lookup and a few link changes: <b>O(1)</b> on average. Memory is <b>O(number of keys)</b>, as every bucket holds at least one key."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi giá trị chỉ đổi <b>từng bước 1</b>, không cần heap hay sắp xếp lại: thứ tự chỉ đổi giữa hai hàng xóm. Bảng băm để tìm, danh sách liên kết để giữ thứ tự.", "When values change <b>by 1 at a time</b>, no heap or re-sorting is needed: order changes only between neighbours. A hash map finds, a linked list keeps the order."]);
    return { ops, keys, shapes, answer, steps };
  },

  draw(st, g, { ops, keys, shapes: [most, deep] }) {
    const { W } = g, per = Math.min(ops.length, Math.floor(W / 84)), ow = Math.min(100, W / per), rows = Math.ceil(ops.length / per), color = (k) => "g" + Math.max(0, keys.indexOf(k)) % 5;
    ops.forEach(([o, k], i) => {
      const r = Math.floor(i / per), inRow = Math.min(per, ops.length - r * per), now = st.at === i && st.part < 3, past = i < st.at || st.part === 3;
      g.box("op" + i, W / 2 + (i % per - (inRow - 1) / 2) * ow, 16 + r * 32, ow - 6, 26, { t: k ? `${o} ${k}` : st.said[i] !== undefined ? `${o}: ${st.said[i]}` : `${o}?`, size: 14, c: now ? "red" : "line", on: now, fill: now ? "tint" : past ? "pane" : "none", dim: !now && !past && st.at >= 0 && .6, bold: now });
    });
    const top = rows * 32 + 30, bh = 38 + deep * 31, mapY = top + bh + 62, bottom = mapY + 40;
    if (st.bars) {
      const n = st.bars.length, cw = Math.min(90, W / Math.max(n, 1) - 8), high = Math.max(1, ...st.bars.map((b) => b[1])), base = bottom - 42, u = Math.min(34, (base - top - 26) / high);
      if (!n) g.text("none", W / 2, (top + base) / 2, ["Ban đầu chưa có key nào", "At first there are no keys"], { size: 16 });
      else g.line("base", W / 2 - n * (cw + 8) / 2, base + 1, W / 2 + n * (cw + 8) / 2, base + 1, { c: "ink" });
      st.bars.forEach(([k, c], i) => {
        const x = W / 2 + (i - (n - 1) / 2) * (cw + 8), off = st.gone === k, col = st.gone ? "g0" : color(k);
        for (let q = 0; q < c; q++) g.box(`u${k}-${q}`, x, base - (q + .5) * u, cw * .62, u - 3, { c: off ? "red" : col, fill: "tint", r: 3, dash: off, dim: off });
        g.text("bk" + k, x, base + 17, k, { size: 16, bold: true, c: off ? "red" : "ink" });
        const max = st.ends?.[0] === c, min = st.ends?.[1] === c, word = off ? ["biến mất", "gone"] : st.scan ? ["xem", "look"] : max && min ? "max, min" : max ? "max" : min ? "min" : st.gone ? ["min mới?", "new min?"] : `${c}`;
        g.text("bc" + k, x, base - c * u - 13, word, { size: 14, bold: max || min || st.scan || st.gone, c: max || min || st.scan || st.gone ? "red" : "soft" });
      });
      g.text("floor", 0, bottom, "");
      return;
    }
    const end = 44, gap = Math.min(46, Math.max(13, (W - 2 * end) / most * .22)), bw = Math.min(120, (W - 2 * end - 4 - gap * (most + 1)) / most), B = st.buckets, total = 2 * end + B.length * bw + gap * (B.length + 1), x0 = (W - total) / 2, cy = top + bh / 2;
    const X = (i) => x0 + end + gap + i * (bw + gap) + bw / 2, hx = x0 + end / 2, tx = x0 + total - end / 2, kh = 26;
    for (const [key, x, word] of [["head", hx, "head"], ["tail", tx, "tail"]]) g.box(key, x, cy, end, 40, { t: word, size: 14, c: "soft", dash: true });
    const right = [hx + end / 2, ...B.map((_, i) => X(i) + bw / 2)], left = [...B.map((_, i) => X(i) - bw / 2), tx - end / 2];
    right.forEach((a, i) => {
      const b = left[i], id = i ? B[i - 1].id : "head";
      g.line("f" + id, a + 1, cy - 5, b - 2, cy - 5, { arrow: true, c: "soft" });
      g.line("r" + id, b - 1, cy + 5, a + 2, cy + 5, { arrow: true, c: "soft" });
    });
    const cell = Math.min(70, (W - 10) / keys.length), mx = (k) => W / 2 + (keys.indexOf(k) - (keys.length - 1) / 2) * cell;
    B.forEach((b, i) => {
      const red = b.id === st.look || b.id === st.fresh || b.id === st.dying;
      g.box(b.id, X(i), cy, bw, bh, { c: red ? "red" : "ink", on: red, dash: b.id === st.dying, layer: 0 });
      g.text("n" + b.id, X(i), top + 17, `×${b.count}`, { size: 18, bold: true, c: red ? "red" : "ink" });
      b.keys.forEach((k, j) => {
        g.line("w" + k, mx(k), mapY - 14, X(i) + (mx(k) - X(i)) * .1, top + bh + 3, { arrow: true, c: color(k), w: st.hot === k ? 4 : 2, dim: !!st.hot && st.hot !== k });
        g.box("k" + k, X(i), top + 48 + j * 31, Math.min(bw - 8, 64), kh, { t: k, c: color(k), fill: "tint", size: 15, on: st.hot === k, pop: st.hot === k, r: 13 });
      });
    });
    if (st.side === "max" && st.look) g.text("ext", X(B.length - 1), top - 13, "max", { c: "red", bold: true, size: 14 });
    if (st.side === "min" && st.look) g.text("ext", X(0), top - 13, "min", { c: "red", bold: true, size: 14 });
    if (st.hot && !B.some((b) => b.keys.includes(st.hot))) g.line("w" + st.hot, mx(st.hot), mapY - 14, hx, cy + 23, { c: color(st.hot), dash: true });
    keys.forEach((k) => { const here = B.some((b) => b.keys.includes(k)); g.box("m" + k, mx(k), mapY, cell - 6, 26, { t: here || st.hot === k ? k : "", c: here || st.hot === k ? color(k) : "line", dash: !here, r: 3, size: 15, on: st.hot === k }); });
    g.text("mapname", W / 2, mapY + 28, ["bảng băm where: key → nhóm của nó", "hash map where: key → its bucket"], { size: 14 });
    g.text("floor", 0, bottom, "");
  },
};
