const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 706, Design HashMap. The remainder of a key picks a bucket of key and value pairs, so each call reads one short list. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a hash table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyHashMap", "put", "put", "get", "put", "get", "put", "get", "remove", "get"], [[], [1, 10], [2, 20], [3], [1010, 30], [1010], [2, 25], [2], [1], [1]]] },
    small: { name: ["Ngắn", "A short one"], input: [["MyHashMap", "put", "get", "remove", "get"], [[], [7, 70], [7], [7], [7]]] },
    none: { name: ["Bảng rỗng", "An empty map"], input: [["MyHashMap", "get", "remove", "get"], [[], [0], [0], [0]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), pool = [3, 1012, 2021, 5, 1014, 40], names = ["put", "put", "put", "get", "get", "remove"], ops = ["MyHashMap"], args = [[]]; for (let k = 5 + f(6); k--;) { const o = k > 6 ? "put" : names[f(6)], key = pool[f(6)]; ops.push(o); args.push(o === "put" ? [key, f(90)] : [key]); } return [ops, args]; },
  code: [
    "SIZE = 1009",
    "def __init__(self): self.buckets = [[] for _ in range(SIZE)]",
    "def put(self, key, value):",
    "    for pair in self.buckets[key % SIZE]:",
    "        if pair[0] == key: pair[1] = value; return",
    "    self.buckets[key % SIZE].append([key, value])",
    "def get(self, key):",
    "    for k, v in self.buckets[key % SIZE]:",
    "        if k == key: return v",
    "    return -1",
    "def remove(self, key):",
    "    bucket = self.buckets[key % SIZE]",
    "    for i, pair in enumerate(bucket):",
    "        if pair[0] == key: bucket[i] = bucket[-1]; bucket.pop(); return",
  ],

  record([ops, args]) {
    const SIZE = 1009, steps = [], B = {}, answer = [null], show = (v) => String(v).replace("-", "−");
    // Reference answer: the built-in map.
    const map = new Map(), plain = ops.map((o, i) => { const [k, v] = args[i]; if (o === "get") return map.has(k) ? map.get(k) : -1; if (o === "put") map.set(k, v); if (o === "remove") map.delete(k); return null; });
    const rows = [...new Set(args.slice(1).map(([k]) => k % SIZE))].sort((a, b) => a - b), copy = () => Object.fromEntries(rows.map((r) => [r, (B[r] ?? []).map((p) => [...p])]));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, B: copy(), ...extra }), got = plain.filter((v) => v !== null).map(show).join(", ") || "–";

    push(0, ["Tự làm một bảng tra", "Build a lookup table by hand"], ["<b>put</b> ghi giá trị cho khóa, <b>get</b> đọc lại (−1 nếu không có), <b>remove</b> xóa khóa. <b>Không được dùng</b> bảng băm có sẵn.", "<b>put</b> stores a value under a key, <b>get</b> reads it (−1 if missing), <b>remove</b> deletes it. Built-in hash tables are <b>not allowed</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Các lần get trả về: <b>${got}</b>.`, `The get calls return: <b>${got}</b>.`]);
    push(1, ["Một danh sách dài các cặp?", "One long list of pairs?"], ["Mỗi lần gọi phải <b>dò cả danh sách</b>: càng nhiều khóa càng chậm.", "Each call must <b>search the whole list</b>: more keys, slower calls."]);
    push(1, ["Chia cặp vào nhiều ngăn", "Spread the pairs over buckets"], [`Cặp nằm ở ngăn <b>khóa chia ${SIZE} lấy dư</b>. Phải lưu <b>cả khóa lẫn giá trị</b>, vì nhiều khóa có thể chung một ngăn.`, `A pair lives in bucket <b>key modulo ${SIZE}</b>. Store <b>both key and value</b>, since several keys may share a bucket.`]);

    push(2, [`Tạo ${SIZE} ngăn trống`, `Make ${SIZE.toLocaleString("en-US")} empty buckets`], [`Ở đây chỉ vẽ ${rows.length === 1 ? "ngăn" : `${rows.length} ngăn`} được dùng tới.`, `Only the ${rows.length === 1 ? "bucket" : `${rows.length} buckets`} in use ${rows.length === 1 ? "is" : "are"} drawn.`], { lines: [0, 1] });
    for (let i = 1; i < ops.length; i++) {
      const o = ops[i], [k, v] = args[i], r = k % SIZE, b = B[r] ??= [], at = b.findIndex((p) => p[0] === k), had = at >= 0, where = [`${k} chia ${SIZE} dư <b>${r}</b>.`, `${k} mod ${SIZE} is <b>${r}</b>.`];
      if (o === "get") { const x = had ? b[at][1] : -1; answer.push(x); push(2, [`get(${k}): ${show(x)}`, `get(${k}): ${show(x)}`], [`${where[0]} ${had ? "Tìm thấy khóa trong ngăn." : b.length ? "Ngăn có khóa khác, nhưng không có nó." : "Ngăn trống."}`, `${where[1]} ${had ? "The key is in the bucket." : b.length ? "The bucket holds others, but not this one." : "The bucket is empty."}`], { r, k, ask: had, lines: had ? [6, 7, 8] : [6, 7, 9] }); continue; }
      answer.push(null);
      if (o === "put") { const old = had ? b[at][1] : 0; if (had) b[at][1] = v; else b.push([k, v]); push(2, [`put(${k}, ${v})`, `put(${k}, ${v})`], [`${where[0]} ${had ? `Khóa đã có: <b>ghi đè</b> ${old} thành ${v}.` : b.length > 1 ? "<b>Đụng độ</b>: ngăn đã có khóa khác, thêm vào cạnh nó." : "Thêm cặp mới."}`, `${where[1]} ${had ? `The key exists: <b>overwrite</b> ${old} with ${v}.` : b.length > 1 ? "<b>A collision</b>: the bucket has another key, so add beside it." : "Add a new pair."}`], { r, k, lines: had ? [2, 3, 4] : [2, 3, 5] }); continue; }
      if (had) { b[at] = b[b.length - 1]; b.pop(); }
      push(2, [`remove(${k})`, `remove(${k})`], [`${where[0]} ${had ? "Lấy cặp đó ra." : "Không có, không làm gì."}`, `${where[1]} ${had ? "Take the pair out." : "Not there, nothing to do."}`], { r, lines: had ? [10, 11, 12, 13] : [10, 11, 12] });
    }
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from the built-in map");

    push(3, ["Xong", "Done"], [`Các lần get trả về <b>${got}</b>.`, `The get calls return <b>${got}</b>.`]);
    push(3, ["Chi phí", "Cost"], ["Với n khóa rải đều, mỗi ngăn có khoảng <b>n / 1009</b> cặp. Bộ nhớ <b>O(số ngăn + n)</b>.", "With n keys spread evenly, a bucket holds about <b>n / 1009</b> pairs. Memory is <b>O(buckets + n)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống bài 705, chỉ khác mỗi phần tử là <b>một cặp</b>, và put phải <b>tìm khóa cũ trước</b> để ghi đè.", "Just like 705, except each item is <b>a pair</b>, and put must <b>look for the old key first</b> to overwrite it."]);
    return { rows, wide: Math.max(1, ...steps.flatMap((s) => Object.values(s.B).map((b) => b.length))), answer, steps };
  },

  draw(st, g, { rows, wide }) {
    const { W } = g, n = rows.length, h = Math.min(50, 390 / n), p = h + 10, lab = 96, cw = Math.min(140, (W - lab - 24) / Math.max(wide, 2)), full = lab + Math.max(wide, 2) * cw + 14, x0 = W / 2 - full / 2, X = (k) => x0 + lab + 8 + (k + .5) * cw, Y = (q) => 30 + q * p;
    rows.forEach((r, q) => {
      const on = st.r === r;
      g.text("l" + r, x0 + lab / 2 - 6, Y(q), [`ngăn ${r}`, `bucket ${r}`], { size: r > 99 ? 14 : 16, bold: on, c: on ? "g1" : "soft" });
      g.box("b" + r, x0 + lab + 5 + Math.max(wide, 2) * cw / 2, Y(q), Math.max(wide, 2) * cw + 8, h, { t: "", c: on ? st.ask === false ? "red" : "g1" : "line", fill: "none", on, layer: 0, r: 9 });
      st.B[r].forEach(([k, v], i) => { const now = st.k === k, t = `${k} → ${v}`; g.box("k" + k, X(i), Y(q), cw - 8, h - 12, { t, size: Math.min(18, h * .42, (cw - 14) / t.length * 1.8), c: now ? "g2" : "g0", fill: "tint", on: now, layer: 2 }); });
    });
    g.text("floor", 0, Y(n - 1) + h / 2 + 14, "");
  },
};
