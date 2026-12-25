const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 914, X of a Kind in a Deck of Cards. The group size must divide every count, so take their greatest common divisor. Viewers play, pause, step or scrub, switch language, change speed and try random decks. It reads like a gcd and counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 1, 1, 2, 2, 2, 2, 2, 2]] },
    no: { name: ["Không chia được", "Cannot be split"], input: [[1, 1, 1, 2, 2, 2, 3, 3]] },
    three: { name: ["Nhóm ba lá", "Groups of three"], input: [[0, 0, 0, 1, 1, 1, 1, 1, 1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), x = 1 + f(3), a = Array.from({ length: 2 + f(2) }, (_, v) => Array(x * (1 + f(x === 1 ? 5 : 2))).fill(v + 1)).flat(); for (let i = a.length - 1; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return [a]; },
  code: [
    "g = 0",
    "for c in Counter(deck).values():",
    "    g = gcd(g, c)",
    "return g >= 2",
  ],

  record([deck]) {
    const steps = [], map = new Map(), gcd = (a, b) => b ? gcd(b, a % b) : a;
    deck.forEach((v) => map.set(v, (map.get(v) ?? 0) + 1));
    const rows = [...map], counts = rows.map((r) => r[1]), least = Math.min(...counts);
    // Reference answer: try every group size.
    let plain = 0;
    for (let x = 2; x <= least; x++) if (counts.every((c) => c % x === 0)) plain = x;
    let gr = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: 0, g: 0, ...extra }), list = counts.join(", ");

    push(0, ["Chia bài thành các nhóm bằng nhau", "Split the deck into equal groups"], ["Mỗi nhóm có <b>cùng số lá X ≥ 2</b>, và mọi lá trong nhóm mang <b>cùng một số</b>. Có chia được không?", "Every group has <b>the same size X ≥ 2</b>, and all its cards show <b>the same number</b>. Is it possible?"]);
    push(0, plain ? [`Được, mỗi nhóm ${plain} lá`, `Yes, in groups of ${plain}`] : ["Ở đây là không", "Here it is not"], plain ? ["Mỗi loại lá đều chia hết.", "Every kind divides evenly."] : ["Không có X nào hợp với mọi loại.", "No X suits every kind."], { rows: true, seen: plain ? rows.length : 0, g: plain });
    push(1, ["Lấy số lượng ít nhất làm X?", "Use the smallest count as X?"], ["Không đúng: với 4 lá và 6 lá, <b>X = 4 không chia hết 6</b>, nhưng X = 2 thì được.", "Wrong: with 4 cards and 6 cards, <b>4 does not divide 6</b>, yet X = 2 works."], { rows: true });
    push(1, ["X phải là ước của mọi số lượng", "X must divide every count"], ["Ước chung <b>lớn nhất</b> cho biết tất cả: nếu nó bằng 1 thì chịu, còn từ 2 trở lên là chia được.", "The <b>greatest</b> common divisor tells all: 1 means no, 2 or more means yes."], { rows: true });

    push(2, ["Đếm từng loại lá", "Count each kind"], [`Số lượng: <b>${list}</b>. Bắt đầu với g = 0.`, `The counts: <b>${list}</b>. Start with g = 0.`], { rows: true, lines: [0, 1] });
    rows.forEach(([v, c], i) => {
      const old = gr;
      gr = gcd(gr, c);
      push(2, [`gcd(${old}, ${c}) = ${gr}`, `gcd(${old}, ${c}) = ${gr}`], old === 0 ? [`Loại đầu tiên có ${c} lá, g nhận luôn <b>${c}</b>.`, `The first kind has ${c} card${c === 1 ? "" : "s"}, so g becomes <b>${c}</b>.`] : gr === old ? [`${old} chia hết ${c}, g giữ nguyên.`, `${old} divides ${c}, so g stays.`] : [`${old} không chia hết ${c}, nhóm phải <b>nhỏ lại</b>.`, `${old} does not divide ${c}; the groups must <b>shrink</b>.`], { rows: true, seen: i + 1, now: i, g: gr, lines: [1, 2] });
    });
    const answer = gr >= 2;
    if (answer !== plain >= 2 || answer && gr !== plain) throw new Error("recorded run differs from trying every size");

    push(3, ["Xong", "Done"], answer ? [`g = ${gr} ≥ 2. Trả về <b>true</b>.`, `g = ${gr} ≥ 2. Return <b>true</b>.`] : ["g = 1. Trả về <b>false</b>.", "g = 1. Return <b>false</b>."], { rows: true, seen: rows.length, g: gr, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Đếm hết <b>O(n)</b>, cộng vài phép gcd rất nhanh. Bộ nhớ <b>O(số loại lá)</b>.", "Counting is <b>O(n)</b>, plus a few very quick gcds. Memory <b>O(number of kinds)</b>."], { rows: true, seen: rows.length, g: gr });
    push(3, ["Điều nên nhớ", "What to remember"], ["“Chia hết cho tất cả” thì nghĩ tới <b>gcd</b>. Vì gcd(0, c) = c nên bắt đầu từ 0 là vừa đẹp.", "“Divides all of them” should make you think of <b>gcd</b>. As gcd(0, c) = c, starting at 0 is just right."], { rows: true, seen: rows.length, g: gr });
    return { deck, rows, answer, steps };
  },

  draw(st, g, { deck, rows }) {
    const { W } = g, n = deck.length, C = ["g0", "g1", "g2", "g3", "g4"], kind = (v) => C[rows.findIndex((r) => r[0] === v) % 5], most = Math.max(...rows.map((r) => r[1])), lab = 58, gap = 9, q = Math.min(42, (W - lab - 12 - most * gap) / most), len = lab + most * (q + gap), x0 = W / 2 - len / 2, rh = Math.min(54, q + 14), p = Math.min(48, (W - 8) / n), idx = {};
    deck.forEach((v, i) => {
      const j = idx[v] = (idx[v] ?? -1) + 1, r = rows.findIndex((x) => x[0] === v), on = r < st.seen, t = String(v), s = st.rows ? q - 4 : p - 5;
      const x = st.rows ? x0 + lab + (j + .5) * q + (on && st.g ? Math.floor(j / st.g) * gap : 0) : W / 2 + (i - (n - 1) / 2) * p, y = st.rows ? 24 + r * rh : 40;
      g.box("c" + i, x, y, s, s * (st.rows ? 1 : 1.25), { t, size: Math.min(20, s * .5, (s - 3) / t.length * 1.6), c: kind(v), fill: on ? "tint" : "pane", on: st.now === r, r: 5, dim: st.now !== undefined && r > st.now && .5 });
    });
    if (st.rows) rows.forEach(([v, c], r) => g.text("l" + r, x0 + lab / 2 - 6, 24 + r * rh, [`${c} lá`, `${c} ×`], { size: 16, bold: true, c: kind(v) }));
    const y = 24 + rows.length * rh;
    if (st.g) g.text("g", W / 2, y + 4, `g = ${st.g}`, { size: 20, bold: true, c: st.g > 1 ? "g2" : "red" });
    g.text("floor", 0, y + 22, "");
  },
};
