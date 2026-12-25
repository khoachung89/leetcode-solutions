const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 832, Flipping an Image. Two pointers mirror each row and invert it in the same sweep. Viewers play, pause, step or scrub, switch language, change speed and try random images. It reads like a matrix two-pointer visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 1, 0], [1, 0, 1], [0, 0, 0]]] },
    four: { name: ["Bốn hàng", "Four rows"], input: [[[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0]]] },
    one: { name: ["Một ô", "One cell"], input: [[[0]]] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 3); return [Array.from({ length: n }, () => Array.from({ length: n }, () => Math.random() < .5 ? 1 : 0))]; },
  code: [
    "for row in image:",
    "    lo, hi = 0, len(row) - 1",
    "    while lo <= hi:",
    "        row[lo], row[hi] = row[hi] ^ 1, row[lo] ^ 1",
    "        lo += 1; hi -= 1",
    "return image",
  ],

  record([image]) {
    const n = image.length, m = image[0].length, plain = image.map((r) => [...r].reverse().map((v) => 1 - v)), steps = [];
    // Each cell keeps its own identity while it moves: [first column, value].
    const G = image.map((r) => r.map((v, c) => [c, v]));
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, G: G.map((r) => r.map((x) => [...x])), done, ...extra });

    push(0, ["Lật ngang rồi đảo màu", "Mirror each row, then invert"], ["Mỗi hàng bị <b>lật ngược trái phải</b>, sau đó 0 thành 1 và 1 thành 0.", "Each row is <b>mirrored left to right</b>, then 0 becomes 1 and 1 becomes 0."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`Hàng đầu: [${image[0].join(", ")}] thành <b>[${plain[0].join(", ")}]</b>.`, `First row: [${image[0].join(", ")}] becomes <b>[${plain[0].join(", ")}]</b>.`], { G: plain.map((r) => r.map((v, c) => [m - 1 - c, v])), done: n });
    push(1, ["Làm hai lượt riêng?", "Two separate passes?"], ["Lật cả bảng rồi mới đảo: đúng, nhưng <b>mỗi ô bị đụng hai lần</b>.", "Mirror all, then invert all: right, but <b>each cell is touched twice</b>."]);
    push(1, ["Đổi chỗ và đảo cùng lúc", "Swap and invert together"], ["Hai con trỏ đi từ hai đầu vào. Đổi chỗ hai ô đối xứng, <b>tiện tay đảo luôn cả hai</b>. Ô chính giữa chỉ bị đảo.", "Two pointers walk in from the ends. Swap the mirrored cells and <b>invert both on the way</b>. A middle cell is only inverted."]);

    push(2, ["Bắt đầu từ hàng 0", "Start with row 0"], ["lo ở đầu trái, hi ở đầu phải.", "lo at the left end, hi at the right."], { r: 0, lo: 0, hi: m - 1, lines: [0, 1] });
    for (let r = 0; r < n; r++) {
      const flip = (lo, hi) => { const a = G[r][lo], b = G[r][hi]; if (lo === hi) { a[1] ^= 1; return; } G[r][lo] = [b[0], b[1] ^ 1]; G[r][hi] = [a[0], a[1] ^ 1]; };
      if (r === 0) for (let lo = 0, hi = m - 1; lo <= hi; lo++, hi--) {
        const a = G[r][lo][1], b = G[r][hi][1];
        flip(lo, hi);
        if (lo + 1 > hi - 1) done = 1;
        push(2, lo === hi ? [`Ô giữa: ${a} thành ${a ^ 1}`, `Middle cell: ${a} becomes ${a ^ 1}`] : [`Cặp (${lo}, ${hi}): ${a} ${b} thành ${b ^ 1} ${a ^ 1}`, `Pair (${lo}, ${hi}): ${a} ${b} becomes ${b ^ 1} ${a ^ 1}`], lo === hi ? ["Không có gì để đổi chỗ, chỉ <b>đảo</b>.", "Nothing to swap, just <b>invert</b>."] : a === b ? ["Hai số giống nhau: đổi chỗ không thấy gì, nhưng <b>đảo thì cả hai đổi</b>.", "Equal values: the swap shows nothing, but <b>inverting changes both</b>."] : ["Hai số khác nhau: đổi chỗ rồi đảo lại <b>ra đúng như cũ</b>.", "Different values: swapping and inverting <b>gives the same again</b>."], { r, lo, hi, lines: [2, 3, 4] });
      }
      else {
        const old = G[r].map((x) => x[1]).join(" ");
        for (let lo = 0, hi = m - 1; lo <= hi; lo++, hi--) flip(lo, hi);
        done = r + 1;
        if (n <= 12 || r === n - 1) push(2, [`Hàng ${r}`, `Row ${r}`], [`${old} thành <b>${G[r].map((x) => x[1]).join(" ")}</b>.`, `${old} becomes <b>${G[r].map((x) => x[1]).join(" ")}</b>.`], { r, all: true, lines: [0, 1, 2, 3, 4] });
      }
    }
    const answer = G.map((r) => r.map((x) => x[1]));
    if (JSON.stringify(answer) !== JSON.stringify(plain)) throw new Error("recorded run differs from two passes");

    push(3, ["Xong", "Done"], ["Trả về <b>bức ảnh</b>.", "Return <b>the image</b>."], { lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô một lần: thời gian <b>O(n²)</b>. Sửa ngay trong bảng: bộ nhớ <b>O(1)</b>.", "Each cell once: <b>O(n²)</b> time. Changed in place: <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dùng <b>lo &lt;= hi</b> chứ không phải lo &lt; hi, nếu không ô giữa sẽ <b>bị bỏ quên</b>. Đảo bit viết gọn là <b>x ^ 1</b>.", "Use <b>lo &lt;= hi</b>, not lo &lt; hi, or the middle cell is <b>forgotten</b>. Inverting a bit is just <b>x ^ 1</b>."]);
    return { n, m, answer, steps };
  },

  draw(st, g, { n, m }) {
    const { W } = g, p = Math.min(76, (W - 16) / Math.max(m, 3), 350 / Math.max(n, 3)), s = p - Math.min(8, p * .12), X = (c) => W / 2 + (c - (m - 1) / 2) * p, top = 42, Y = (r) => top + (r + .5) * p;
    st.G.forEach((row, r) => row.forEach(([id, v], c) => { const now = st.r === r && (st.all || c === st.lo || c === st.hi), out = st.r !== undefined && st.r !== r; g.box(`c${r}_${id}`, X(c), Y(r), s, s, { t: String(v), size: s * .46, c: v ? "g1" : "g0", fill: v ? "tint" : "pane", on: now, dim: out && r >= st.done && .5, layer: now ? 2 : 1 }); }));
    if (st.lo !== undefined) { const y = Y(st.r) - s / 2 - 4; if (st.lo === st.hi) g.tag("lo", X(st.lo), y, 12, "lo = hi", "g3"); else { g.tag("lo", X(st.lo), y, 12, "lo", "g3"); g.tag("hi", X(st.hi), y, 12, "hi", "g3"); } }
    for (let r = 0; r < st.done; r++) g.text("ok" + r, X(m - 1) + p / 2 + 12, Y(r), W > 500 || X(m - 1) + p / 2 + 22 < W ? "✓" : "", { size: 18, bold: true, c: "g2" });
    g.text("floor", 0, top + n * p + 8, "");
  },
};
