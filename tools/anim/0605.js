const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 605, Can Place Flowers. Walking from the left, a flower is planted at the first plot whose neighbours are both empty. Viewers play, pause, step or scrub, switch language, change speed and try random flowerbeds. It reads like a greedy placement visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 1, 0, 0, 0, 1, 0, 0], 3] },
    no: { name: ["Không đủ chỗ", "Not enough room"], input: [[1, 0, 0, 0, 1], 2] },
    open: { name: ["Luống trống", "An empty bed"], input: [[0, 0, 0, 0, 0], 3] },
  },
  random() { const bed = []; for (let i = 0, k = 4 + Math.floor(Math.random() * 7); i < k; i++) bed.push(bed[i - 1] !== 1 && Math.random() < .28 ? 1 : 0); return [bed, 1 + Math.floor(Math.random() * 3)]; },
  code: [
    "prev_planted, i = False, 0",
    "while i < m and n > 0:",
    "    if flowerbed[i] == 1: prev_planted = True",
    "    else:",
    "        next_empty = i + 1 == m or flowerbed[i + 1] == 0",
    "        if not prev_planted and next_empty:",
    "            n -= 1; prev_planted = True",
    "        else: prev_planted = False",
    "    i += 1",
    "return n <= 0",
  ],

  record([bed, n]) {
    const m = bed.length, steps = [], planted = [];
    // Reference answer: with an empty plot added at each end, a gap of L plots takes (L - 1) // 2 flowers.
    const room = [0, ...bed, 0].join("").split("1").reduce((a, gap) => a + Math.max(0, Math.floor((gap.length - 1) / 2)), 0), plain = room >= n;
    let left = n, prev = false;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, planted: [...planted], ...extra }), bar = () => [{ c: "g2", t: [`còn phải trồng <strong>${left}</strong>`, `still to plant <strong>${left}</strong>`] }], fl = (k) => `${k} flower${k === 1 ? "" : "s"}`;

    push(0, [`Trồng thêm ${n} cây hoa được không?`, `Can ${fl(n)} more be planted?`], ["Hai cây hoa <b>không được nằm cạnh nhau</b>. Màu cam là hoa đã có sẵn.", "Two flowers <b>may not be neighbours</b>. Orange ones are already there."]);
    push(0, plain ? ["Ở đây là được", "Here the answer is yes"] : ["Ở đây là không", "Here the answer is no"], [`Chỗ trống chứa được nhiều nhất <b>${room}</b> cây.`, `The bed has room for at most <b>${room}</b>.`]);
    push(1, ["Thử mọi cách chọn ô?", "Try every choice of plots?"], ["Số cách <b>tăng theo lũy thừa</b>, mà luống có thể dài 20.000 ô.", "The choices <b>grow exponentially</b>, and a bed may have 20,000 plots."]);
    push(1, ["Trồng ngay khi trồng được", "Plant as soon as you can"], ["Đi từ trái sang. Trồng ở ô sớm nhất có thể <b>chừa lại nhiều chỗ nhất</b> cho bên phải, nên không bao giờ thiệt.", "Go from the left. Planting at the earliest plot <b>leaves the most room</b> on the right, so it never hurts."]);

    push(2, ["Bắt đầu từ ô đầu tiên", "Start at the first plot"], n ? ["Ngoài hai đầu luống coi như trống.", "Beyond both ends counts as empty."] : ["Không cần trồng cây nào, <b>xong ngay</b>.", "Nothing to plant, <b>done at once</b>."], { calc: bar(), lines: n ? [0] : [0, 1] });
    for (let i = 0; i < m && left > 0; i++) {
      if (bed[i]) { prev = true; push(2, [`Ô ${i}: đã có hoa`, `Plot ${i}: already a flower`], ["Ô kế tiếp sẽ không trồng được.", "The next plot cannot be used."], { i, calc: bar(), lines: [1, 2, 8] }); continue; }
      const next = i + 1 === m || !bed[i + 1];
      if (!prev && next) { left--; planted.push(i); prev = true; push(2, [`Ô ${i}: trồng!`, `Plot ${i}: plant!`], left ? ["Hai bên đều trống.", "Both sides are empty."] : ["Hai bên đều trống. <b>Đủ số cây</b>, dừng.", "Both sides are empty. <b>That is enough</b>, stop."], { i, calc: bar(), lines: [1, 3, 4, 5, 6, 8] }); }
      else { const why = prev ? i - 1 : i + 1; push(2, [`Ô ${i}: không được`, `Plot ${i}: not allowed`], prev ? next ? ["Bên trái có hoa.", "There is a flower on the left."] : ["Cả hai bên đều có hoa.", "There are flowers on both sides."] : ["Bên phải có hoa.", "There is a flower on the right."], { i, bad: true, why: prev && !next ? [i - 1, i + 1] : [why], calc: bar(), lines: [1, 3, 4, 5, 7, 8] }); prev = false; }
    }
    const answer = left <= 0;
    if (answer !== plain) throw new Error("recorded run differs from counting gaps");

    push(3, ["Xong", "Done"], answer ? ["Trả về <b>true</b>.", "Return <b>true</b>."] : [`Còn thiếu ${left} cây. Trả về <b>false</b>.`, `${fl(left)} found no place. Return <b>false</b>.`], { lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(m)</b>, bộ nhớ <b>O(1)</b>. Không cần sửa luống hoa gốc.", "One pass: <b>O(m)</b> time, <b>O(1)</b> memory. The bed itself is left untouched."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam đúng khi chọn sớm <b>không bao giờ làm xấu phần còn lại</b>. Và đừng quên <b>hai đầu mảng</b>.", "Greed works when choosing early <b>never spoils what is left</b>. And do not forget <b>both ends</b>."]);
    return { bed, answer, steps };
  },

  draw(st, g, { bed }) {
    const { W } = g, m = bed.length, cols = Math.min(m, W < 500 ? 11 : 20), p = Math.min(64, (W - 14) / Math.max(cols, 4)), s = p - Math.min(6, p * .14), rh = p + 34, X = (i) => W / 2 + (i % cols - (cols - 1) / 2) * p, Y = (i) => 46 + Math.floor(i / cols) * rh;
    bed.forEach((v, i) => {
      const now = st.i === i, mine = st.planted.includes(i), why = st.why?.includes(i);
      g.box("p" + i, X(i), Y(i), s, s, { t: "", c: why ? "red" : now ? st.bad ? "red" : "g0" : "line", fill: "pane", on: now, dim: st.i < i - 1 && .55 });
      if (v || mine) g.box("f" + i, X(i), Y(i), s * .56, s * .56, { t: "", r: s * .28, c: v ? "g1" : "g2", fill: "solid", layer: 2, on: now && mine });
      else if (now && st.bad) g.text("x" + i, X(i), Y(i), "✗", { size: s * .5, bold: true, c: "red", layer: 2 });
      g.text("i" + i, X(i), Y(i) + s / 2 + 13, String(i), { size: Math.min(14, p * .4), c: now ? "ink" : "soft", bold: now });
    });
    const y = 46 + (Math.ceil(m / cols) - 1) * rh + p / 2 + 44;
    g.text("key", W / 2, y, st.planted.length ? ["cam: có sẵn · xanh: mới trồng", "orange: already there · teal: new"] : "", { size: 15, c: "soft" });
    g.text("floor", 0, y + 14, "");
  },
};
