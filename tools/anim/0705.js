const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 705, Design HashSet. The remainder of a key picks its bucket, and only that short list is searched. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a hash table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["MyHashSet", "add", "add", "contains", "add", "contains", "add", "remove", "contains", "contains"], [[], [1], [2], [1], [1010], [2019], [2], [1], [1], [1010]]] },
    small: { name: ["Ngắn", "A short one"], input: [["MyHashSet", "add", "contains", "remove", "contains"], [[], [7], [7], [7], [7]]] },
    none: { name: ["Tập rỗng", "An empty set"], input: [["MyHashSet", "contains", "remove", "contains"], [[], [0], [0], [0]]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), pool = [3, 1012, 2021, 5, 1014, 40], names = ["add", "add", "add", "contains", "contains", "remove"], ops = ["MyHashSet"], args = [[]]; for (let k = 5 + f(6); k--;) { ops.push(k > 6 ? "add" : names[f(6)]); args.push([pool[f(6)]]); } return [ops, args]; },
  code: [
    "SIZE = 1009",
    "def __init__(self): self.buckets = [[] for _ in range(SIZE)]",
    "def add(self, key):",
    "    bucket = self.buckets[key % SIZE]",
    "    if key not in bucket: bucket.append(key)",
    "def remove(self, key):",
    "    bucket = self.buckets[key % SIZE]",
    "    if key in bucket: bucket.remove(key)",
    "def contains(self, key):",
    "    return key in self.buckets[key % SIZE]",
  ],

  record([ops, args]) {
    const SIZE = 1009, steps = [], B = {}, answer = [null];
    // Reference answer: the built-in set.
    const set = new Set(), plain = ops.map((o, i) => { const [k] = args[i]; if (o === "contains") return set.has(k); if (o === "add") set.add(k); if (o === "remove") set.delete(k); return null; });
    const rows = [...new Set(args.slice(1).map(([k]) => k % SIZE))].sort((a, b) => a - b), copy = () => Object.fromEntries(rows.map((r) => [r, [...(B[r] ?? [])]]));
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, B: copy(), ...extra });

    push(0, ["Tự làm một tập hợp", "Build a set by hand"], ["Ba việc: <b>add</b> thêm khóa, <b>remove</b> bỏ khóa, <b>contains</b> hỏi có hay không. <b>Không được dùng</b> tập hợp có sẵn.", "Three jobs: <b>add</b> a key, <b>remove</b> a key, and ask whether the set <b>contains</b> it. Built-in sets are <b>not allowed</b>."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Các câu hỏi contains trả lời: <b>${plain.filter((v) => v !== null).join(", ") || "–"}</b>.`, `The contains calls answer: <b>${plain.filter((v) => v !== null).join(", ") || "–"}</b>.`]);
    push(1, ["Một danh sách dài chứa mọi khóa?", "One long list of all keys?"], ["Mỗi câu hỏi phải <b>dò cả danh sách</b>. Còn mảng một triệu ô thì nhanh nhưng <b>tốn chỗ</b>.", "Each question must <b>search the whole list</b>. An array of a million cells is fast but <b>wastes room</b>."]);
    push(1, ["Chia khóa vào nhiều ngăn", "Spread the keys over buckets"], [`Khóa vào ngăn số <b>khóa chia ${SIZE} lấy dư</b>. Muốn tìm khóa nào chỉ cần mở <b>đúng một ngăn ngắn</b>.`, `A key goes to bucket <b>key modulo ${SIZE}</b>. To find it, open <b>just one short bucket</b>.`]);

    push(2, [`Tạo ${SIZE} ngăn trống`, `Make ${SIZE.toLocaleString("en-US")} empty buckets`], [`Ở đây chỉ vẽ ${rows.length === 1 ? "ngăn" : `${rows.length} ngăn`} được dùng tới.`, `Only the ${rows.length === 1 ? "bucket" : `${rows.length} buckets`} in use ${rows.length === 1 ? "is" : "are"} drawn.`], { lines: [0, 1] });
    for (let i = 1; i < ops.length; i++) {
      const o = ops[i], [k] = args[i], r = k % SIZE, b = B[r] ??= [], had = b.includes(k), where = [`${k} chia ${SIZE} dư <b>${r}</b>.`, `${k} mod ${SIZE} is <b>${r}</b>.`];
      if (o === "contains") { answer.push(had); push(2, [`contains(${k}): ${had}`, `contains(${k}): ${had}`], [`${where[0]} ${had ? "Có trong ngăn." : b.length ? "Ngăn có khóa khác, nhưng không có nó." : "Ngăn trống."}`, `${where[1]} ${had ? "It is in the bucket." : b.length ? "The bucket holds others, but not this one." : "The bucket is empty."}`], { r, k, ask: had, lines: [8, 9] }); continue; }
      answer.push(null);
      if (o === "add") { if (!had) b.push(k); push(2, [`add(${k})`, `add(${k})`], [`${where[0]} ${had ? "Đã có rồi, <b>không thêm lần nữa</b>." : b.length > 1 ? "<b>Đụng độ</b>: ngăn đã có khóa khác, cứ đứng cạnh nhau." : "Bỏ vào ngăn."}`, `${where[1]} ${had ? "Already there, <b>not added twice</b>." : b.length > 1 ? "<b>A collision</b>: the bucket has another key, so they share it." : "Put it in the bucket."}`], { r, k, lines: [2, 3, 4] }); continue; }
      if (had) b.splice(b.indexOf(k), 1);
      push(2, [`remove(${k})`, `remove(${k})`], [`${where[0]} ${had ? "Lấy ra khỏi ngăn." : "Không có, không làm gì."}`, `${where[1]} ${had ? "Take it out." : "Not there, nothing to do."}`], { r, gone: had, lines: [5, 6, 7] });
    }
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from the built-in set");

    push(3, ["Xong", "Done"], ["Mọi câu hỏi đều <b>trả lời đúng</b>.", "Every question is <b>answered correctly</b>."]);
    push(3, ["Chi phí", "Cost"], ["Với n khóa rải đều, mỗi ngăn có khoảng <b>n / 1009</b> khóa. Bộ nhớ <b>O(số ngăn + n)</b>.", "With n keys spread evenly, a bucket holds about <b>n / 1009</b>. Memory is <b>O(buckets + n)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bảng băm = <b>hàm chọn ngăn + cách xử lý đụng độ</b>. Số ngăn là <b>số nguyên tố</b> thì khóa rải đều hơn.", "A hash table is <b>a rule that picks a bucket + a way to handle collisions</b>. A <b>prime</b> number of buckets spreads keys better."]);
    return { rows, wide: Math.max(1, ...steps.flatMap((s) => Object.values(s.B).map((b) => b.length))), answer, steps };
  },

  draw(st, g, { rows, wide }) {
    const { W } = g, n = rows.length, h = Math.min(48, 380 / n), p = h + 10, lab = 96, cw = Math.min(100, (W - lab - 24) / Math.max(wide, 2)), full = lab + Math.max(wide, 2) * cw + 14, x0 = W / 2 - full / 2, X = (k) => x0 + lab + 8 + (k + .5) * cw, Y = (q) => 30 + q * p;
    rows.forEach((r, q) => {
      const on = st.r === r;
      g.text("l" + r, x0 + lab / 2 - 6, Y(q), [`ngăn ${r}`, `bucket ${r}`], { size: r > 99 ? 14 : 16, bold: on, c: on ? "g1" : "soft" });
      g.box("b" + r, x0 + lab + 5 + Math.max(wide, 2) * cw / 2, Y(q), Math.max(wide, 2) * cw + 8, h, { t: "", c: on ? st.ask === false ? "red" : "g1" : "line", fill: "none", on, layer: 0, r: 9 });
      st.B[r].forEach((k, i) => { const now = st.k === k, t = String(k); g.box("k" + k, X(i), Y(q), cw - 8, h - 12, { t, size: Math.min(18, h * .42, (cw - 14) / t.length * 1.7), c: now ? "g2" : "g0", fill: "tint", on: now, layer: 2 }); });
    });
    g.text("floor", 0, Y(n - 1) + h / 2 + 14, "");
  },
};
