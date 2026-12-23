const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 460, LFU Cache. Cached keys sit on shelves by use count, oldest on the left; each use lifts a key to the next shelf, and a marker shows the shelf to evict from. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a cache eviction visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, [["put", 1, 10], ["put", 2, 20], ["put", 3, 30], ["get", 1], ["get", 1], ["get", 2], ["put", 4, 40], ["get", 3], ["get", 4], ["put", 5, 50], ["get", 2], ["get", 1]]] },
    leet: { name: ["Đề bài, 2 chỗ", "From the problem, 2 slots"], input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3], ["put", 4, 4], ["get", 1], ["get", 3], ["get", 4]]] },
    update: { name: ["Ghi đè giá trị", "Overwriting a value"], input: [2, [["put", 1, 10], ["put", 2, 20], ["put", 1, 11], ["put", 3, 30], ["get", 2], ["get", 1], ["put", 3, 33], ["put", 4, 40]]] },
  },
  random() {
    const pick = (n) => 1 + Math.floor(Math.random() * n), cap = 1 + pick(2), uses = {}, ops = [];
    while (ops.length < 11) {
      const k = pick(cap + 2);
      if ((uses[k] || 0) > 3) continue;
      uses[k] = (uses[k] || 0) + 1;
      ops.push(ops.length < cap || Math.random() < .45 ? ["put", k, k * 10 + pick(9)] : ["get", k]);
    }
    return [cap, ops];
  },
  input: ([ops, args]) => [args[0][0], ops.slice(1).map((o, i) => [o, ...args[i + 1]])],
  expected: (c) => c.output.slice(1),
  code: [
    ["def touch(key):                 # một lần dùng", "def touch(key):                 # one use"],
    "    f = freq[key]; del groups[f][key]",
    "    if not groups[f] and min_freq == f: min_freq = f + 1",
    "    freq[key] = f + 1; groups[f + 1][key] = None",
    "def get(key):",
    "    if key not in values: return -1",
    "    touch(key); return values[key]",
    "def put(key, value):",
    "    if capacity == 0: return",
    "    if key in values: values[key] = value; return touch(key)",
    "    if len(values) == capacity:",
    ["        old, _ = groups[min_freq].popitem(last=False)  # cũ nhất", "        old, _ = groups[min_freq].popitem(last=False)  # oldest"],
    "        del values[old], freq[old]",
    "    values[key] = value; freq[key] = 1",
    "    groups[1][key] = None; min_freq = 1",
  ],

  record([cap, ops]) {
    const steps = [], keys = [...new Set(ops.map((o) => o[1]))], answer = [], said = [];
    // An independent, slow cache: scan every key for the smallest (count, last use).
    const slow = new Map(), odd = [];
    const plain = ops.map(([o, k, v], t) => {
      const e = slow.get(k);
      if (e) { e.f++; e.t = t; if (o === "put") e.v = v; return o === "put" ? null : e.v; }
      if (o === "get") return -1;
      if (!cap) return null;
      if (slow.size === cap) {
        const all = [...slow].map(([key, x]) => ({ k: key, f: x.f, t: x.t })), lfu = all.reduce((a, b) => b.f < a.f || b.f === a.f && b.t < a.t ? b : a), lru = all.reduce((a, b) => b.t < a.t ? b : a);
        if (lru.k !== lfu.k && !odd.length) odd.push({ all, lfu: lfu.k, lru: lru.k });
        slow.delete(lfu.k);
      }
      slow.set(k, { f: 1, t, v });
      return null;
    });
    const groups = new Map(), values = new Map(), freq = new Map();
    let min = 0, at = -1, high = 1, out = null;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at, said: [...said], min, out, shelves: [...groups].map(([f, s]) => [f, [...s].map((k) => [k, values.get(k)])]), ...extra });
    push(0, [`Bộ nhớ đệm chỉ có ${cap} chỗ`, `A cache with ${cap} slot${cap === 1 ? "" : "s"}`], ["<b>put</b> ghi một cặp key = giá trị, <b>get</b> đọc lại, trả về −1 nếu không có. Mỗi lần put hay get trúng một key đều tính là <b>một lần dùng</b>.", "<b>put</b> stores a key = value pair, <b>get</b> reads it back, or gives −1 if it is absent. Every put or get that hits a key counts as <b>one use</b>."]);
    push(0, ["Hết chỗ thì bỏ key nào?", "When full, which key goes?"], ["Bỏ key được dùng <b>ít lần nhất</b> (LFU). Nếu nhiều key bằng nhau, bỏ key có lần dùng cuối <b>lâu nhất</b> rồi. Mỗi thao tác phải mất trung bình O(1).", "Drop the key used the <b>fewest times</b> (LFU). If several tie, drop the one whose last use is <b>oldest</b>. Each operation must take O(1) on average."]);
    const own = odd[0], T = own || { all: [{ k: 1, f: 3, t: 3 }, { k: 2, f: 1, t: 4 }, { k: 3, f: 2, t: 5 }], lfu: 2, lru: 1 }, x = T.all.find((e) => e.k === T.lru), y = T.all.find((e) => e.k === T.lfu);
    push(1, ["Chỉ nhìn “lần dùng cuối” thì sai", "Looking only at the last use fails"], [`${own ? "Có lúc bộ nhớ như trong bảng." : "Giả sử bộ nhớ như trong bảng."} Kiểu LRU sẽ bỏ key <b>${T.lru}</b> vì lâu chưa dùng, dù đã dùng ${x.f} lần. LFU phải bỏ key <b>${T.lfu}</b>, mới dùng ${y.f} lần.`, `${own ? "At one moment the cache looks like this table." : "Say the cache looks like this table."} LRU would drop key <b>${T.lru}</b>, idle the longest, although it was used ${x.f} times. LFU must drop key <b>${T.lfu}</b>, used only ${y.f === 1 ? "once" : y.f + " times"}.`], { table: T });
    push(1, ["Quét cả bảng thì chậm", "Scanning the table is slow"], ["Mỗi lần hết chỗ lại dò mọi key để tìm số nhỏ nhất. Với 10.000 chỗ và 200.000 thao tác, có thể tới <b>2 tỉ</b> lần xem.", "Every time it is full, all keys are searched for the smallest count. With 10,000 slots and 200,000 operations that can be <b>2 billion</b> looks."], { table: T, scan: true });
    push(2, ["Ý chính: mỗi số lần dùng một kệ", "Key idea: one shelf per use count"], ["Kệ ×f chứa các key đã dùng f lần, xếp từ <b>cũ nhất bên trái</b> đến mới nhất bên phải. <b>minFreq</b> nhớ kệ thấp nhất đang có key. Cần bỏ key nào? Key đầu tiên của kệ đó.", "Shelf ×f holds the keys used f times, from <b>oldest on the left</b> to newest on the right. <b>minFreq</b> remembers the lowest shelf in use. Whom to drop? The first key on it."]);
    const shelf = (f) => { if (!groups.has(f)) groups.set(f, new Set()); high = Math.max(high, f); return groups.get(f); };
    const touch = (k, lead, lines) => {
      const f = freq.get(k), g = groups.get(f), gone = g.size === 1 && min === f;
      g.delete(k); freq.set(k, f + 1); shelf(f + 1).add(k);
      if (!g.size) groups.delete(f);
      push(2, lead[0], [`${lead[1][0]} Đây là lần dùng thứ ${f + 1}: chuyển sang <b>cuối kệ ×${f + 1}</b>, vì nó mới nhất ở đó.`, `${lead[1][1]} That is use number ${f + 1}: move it to the <b>end of shelf ×${f + 1}</b>, as the newest there.`], { hot: k, lines: [...lines, 0, 1, 3] });
      if (gone) {
        min = f + 1;
        push(2, [`Kệ ×${f} trống: minFreq = ${f + 1}`, `Shelf ×${f} is empty: minFreq = ${f + 1}`], [`Key vừa rời kệ thấp nhất chính là key cuối cùng ở đó, và nó chỉ lên <b>một kệ</b>. Nên minFreq chỉ cần cộng 1, không phải tìm.`, `The key that left was the last one on the lowest shelf, and it moved up <b>one shelf</b>. So minFreq just grows by 1; no search.`], { hot: k, minHot: true, lines: [...lines, 0, 2] });
      }
    };
    ops.forEach(([o, k, v], t) => {
      at = t; out = null;
      if (o === "get") {
        if (!values.has(k)) { said[t] = "−1"; answer.push(-1); push(2, [`get ${k}: không có`, `get ${k}: absent`], [`Key ${k} không nằm trên kệ nào. Trả về <b>−1</b>, không có gì thay đổi.`, `Key ${k} is on no shelf. Return <b>−1</b>; nothing changes.`], { lines: [4, 5] }); }
        else { said[t] = String(values.get(k)); answer.push(values.get(k)); touch(k, [[`get ${k}: trả về ${values.get(k)}`, `get ${k}: return ${values.get(k)}`], [`Key ${k} có giá trị ${values.get(k)}.`, `Key ${k} holds ${values.get(k)}.`]], [4, 6]); }
        return;
      }
      answer.push(null);
      if (!cap) return push(2, [`put ${k}: không có chỗ nào`, `put ${k}: no room at all`], ["Bộ nhớ có 0 chỗ, nên không lưu được gì.", "The cache has 0 slots, so nothing is stored."], { lines: [7, 8] });
      if (values.has(k)) { values.set(k, v); return touch(k, [[`put ${k} = ${v}: key đã có`, `put ${k} = ${v}: key exists`], [`Đổi giá trị thành ${v}, không cần thêm chỗ.`, `Change its value to ${v}; no extra slot is needed.`]], [7, 9]); }
      if (values.size === cap) {
        const g = groups.get(min), old = g.values().next().value, tie = g.size;
        out = [old, values.get(old)];
        g.delete(old); if (!g.size) groups.delete(min);
        values.delete(old); freq.delete(old);
        push(2, [`Hết chỗ: bỏ key ${old}`, `Full: drop key ${old}`], [`minFreq = ${min} chỉ thẳng vào kệ ×${min}. ${tie > 1 ? `Có ${tie} key cùng dùng ${min} lần, bỏ key <b>cũ nhất, bên trái</b>.` : `Trên đó chỉ có key ${old}.`} Không phải quét.`, `minFreq = ${min} points straight at shelf ×${min}. ${tie > 1 ? `${tie} keys tie there, so drop the <b>oldest, on the left</b>.` : `Only key ${old} is there.`} No scan.`], { minHot: true, lines: [7, 10, 11, 12] });
      }
      values.set(k, v); freq.set(k, 1); shelf(1).add(k); min = 1; out = null;
      push(2, [`put ${k} = ${v}: lên kệ ×1`, `put ${k} = ${v}: onto shelf ×1`], [`Key mới có đúng một lần dùng, nên nằm cuối kệ ×1. Vì vậy <b>minFreq = 1</b>.`, `A new key has exactly one use, so it goes to the end of shelf ×1. Hence <b>minFreq = 1</b>.`], { hot: k, minHot: true, lines: [7, 13, 14] });
    });
    if (JSON.stringify(plain) !== JSON.stringify(answer) || [...slow.keys()].sort().join() !== [...values.keys()].sort().join()) throw new Error("the shelves differ from the slow cache");
    out = null;
    const gets = ops.filter((o) => o[0] === "get").length, hits = answer.filter((r) => r !== null && r !== -1).length;
    push(3, ["Xong", "Done"], [`Sau ${ops.length} thao tác, bộ nhớ giữ ${values.size} key. Có ${gets} lần get, <b>trúng ${hits}</b>.`, `After ${ops.length} operation${ops.length === 1 ? "" : "s"} the cache holds ${values.size} key${values.size === 1 ? "" : "s"}. Of ${gets} get${gets === 1 ? "" : "s"}, <b>${hits} hit</b>.`]);
    push(3, ["Chi phí", "Cost"], ["Tra key bằng bảng băm, chuyển kệ và lấy key đầu kệ đều <b>O(1)</b> trung bình. Bộ nhớ <b>O(số chỗ)</b>.", "Finding a key by hash map, moving it between shelves and taking the first one are all <b>O(1)</b> on average. Memory is <b>O(capacity)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["LFU là <b>nhiều hàng LRU xếp chồng</b>, mỗi số lần dùng một hàng. Và minFreq luôn dễ giữ: key mới thì về 1, kệ thấp nhất trống thì cộng 1.", "LFU is <b>a stack of LRU queues</b>, one per use count. And minFreq stays easy: a new key sets it to 1, an emptied lowest shelf adds 1."]);
    return { cap, ops, keys, high, answer, steps };
  },

  draw(st, g, { cap, ops, keys, high }) {
    const { W } = g, per = Math.min(Math.max(ops.length, 1), Math.floor(W / 85)), ow = Math.min(100, W / per), rows = Math.ceil(ops.length / per), color = (k) => "g" + Math.max(0, keys.indexOf(k)) % 5;
    ops.forEach(([o, k, v], i) => {
      const r = Math.floor(i / per), inRow = Math.min(per, ops.length - r * per), now = st.at === i && st.part < 3, past = i < st.at || st.part === 3;
      g.box("op" + i, W / 2 + (i % per - (inRow - 1) / 2) * ow, 16 + r * 32, ow - 6, 26, { t: o === "put" ? `put ${k}=${v}` : st.said[i] !== undefined ? `get ${k}: ${st.said[i]}` : `get ${k}?`, size: 14, c: now ? "red" : "line", on: now, fill: now ? "tint" : past ? "pane" : "none", dim: !now && !past && st.at >= 0 && .6, bold: now });
    });
    const lab = 78, slot = Math.min(130, (Math.min(W - 4, 620) - lab - 8) / Math.max(cap, 1)), w = st.table ? Math.min(W - 4, 620) : lab + slot * cap + 6, x0 = (W - w) / 2, top = rows * 32 + 38, rh = 46, low = top + high * rh, end = low + 34;
    if (st.table) {
      const all = st.table.all, col = w / 3, th = Math.min(40, (end - top - 26) / (all.length + 1));
      [["key", "key"], ["số lần dùng", "uses"], ["lần cuối", "last use"]].forEach((t, c) => g.text("h" + c, x0 + col * (c + .5), top, t, { size: 14 }));
      all.forEach((e, i) => {
        const y = top + 32 + i * th, lfu = !st.scan && e.k === st.table.lfu, lru = !st.scan && e.k === st.table.lru;
        g.box("row" + i, W / 2, y, w, th - 6, { c: lfu ? "g2" : lru ? "red" : "line", on: lfu || lru || st.scan, dash: lru, fill: lfu || lru ? "tint" : "pane", layer: 0 });
        g.text("a" + i, x0 + col * .5, y, String(e.k), { size: 16, bold: true, c: "ink" });
        g.text("b" + i, x0 + col * 1.5, y, `×${e.f}${lfu ? "  LFU" : ""}`, { size: 16, bold: lfu, c: lfu ? "g2" : "ink" });
        g.text("c" + i, x0 + col * 2.5, y, [`thao tác ${e.t + 1}${lru ? "  LRU" : ""}`, `step ${e.t + 1}${lru ? "  LRU" : ""}`], { size: 15, bold: lru, c: lru ? "red" : "ink" });
      });
      g.text("floor", 0, end, "");
      return;
    }
    g.text("old", x0 + lab + 6, top - 12, ["cũ nhất", "oldest"], { a: "start", size: 14 });
    if (cap > 1) g.line("dir", x0 + lab + 66, top - 12, x0 + lab + slot * cap - 70, top - 12, { arrow: true, c: "soft" });
    if (cap > 1) g.text("new", x0 + lab + slot * cap - 4, top - 12, ["mới nhất", "newest"], { a: "end", size: 14 });
    for (let f = 1; f <= high; f++) {
      const y = top + (f - .5) * rh, here = st.shelves.find((s) => s[0] === f), min = st.min === f && (here || st.minHot);
      g.box("shelf" + f, x0 + lab + slot * cap / 2, y, slot * cap + 4, rh - 6, { layer: 0, dash: !here, c: min ? "red" : "line", on: min && st.minHot });
      g.text("sl" + f, x0 + lab - 12, y - (min ? 9 : 0), `×${f}`, { a: "end", size: 18, bold: true, c: here ? "ink" : "soft", dim: !here && .5 });
      if (min) g.text("sm", x0 + lab - 10, y + 11, "minFreq", { a: "end", size: 14, bold: true, c: "red" });
      here?.[1].forEach(([k, v], i) => g.box("k" + k, x0 + lab + slot * (i + .5), y, slot - 10, 30, { t: `${k} = ${v}`, size: 16, c: color(k), fill: "tint", on: st.hot === k, pop: st.hot === k, r: 15 }));
    }
    if (st.out) {
      g.text("ol", x0 + lab - 10, low + 16, ["bỏ đi", "dropped"], { a: "end", size: 14, bold: true, c: "red" });
      g.box("k" + st.out[0], x0 + lab + slot * .5, low + 17, slot - 10, 30, { t: `${st.out[0]} = ${st.out[1]}`, size: 16, c: "red", dash: true, r: 15, on: true });
    }
    g.text("floor", 0, end, "");
  },
};
