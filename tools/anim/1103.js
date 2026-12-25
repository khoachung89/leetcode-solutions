const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1103, Distribute Candies to People. Hand out one more candy each time, going round the row until none are left. Viewers play, pause, step or scrub, switch language, change speed and try random amounts. It reads like a round-robin simulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [10, 3] },
    four: { name: ["Bốn người", "Four people"], input: [7, 4] },
    few: { name: ["Kẹo quá ít", "Too few candies"], input: [1, 5] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [5 + f(40), 2 + f(4)]; },
  code: [
    "result = [0] * num_people",
    "give, i = 1, 0",
    "while candies > 0:",
    "    amount = min(give, candies)",
    "    result[i % num_people] += amount",
    "    candies -= amount",
    "    give, i = give + 1, i + 1",
    "return result",
  ],

  record([candies, n]) {
    // Reference answer: count the full handouts with the triangle formula.
    let full = Math.floor((Math.sqrt(8 * candies + 1) - 1) / 2);
    while (full * (full + 1) / 2 > candies) full--;
    while ((full + 1) * (full + 2) / 2 <= candies) full++;
    const plain = Array.from({ length: n }, (_, p) => { const rounds = Math.floor(full / n) + (p < full % n ? 1 : 0); return rounds * (p + 1) + n * rounds * (rounds - 1) / 2 + (p === full % n ? candies - full * (full + 1) / 2 : 0); });
    const steps = [], res = Array(n).fill(0), total = full + (full * (full + 1) / 2 < candies ? 1 : 0), show = (a) => a.length > 12 ? `${a.slice(0, 6).join(", ")}, …` : a.join(", ");
    let left = candies, give = 1, i = 0;
    const calc = () => [{ c: "g1", t: [`kẹo còn <strong>${left}</strong>`, `candies left <strong>${left}</strong>`] }], s = (k) => k === 1 ? "" : "s";
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, res: [...res], ...extra });

    push(0, ["Chia kẹo vòng quanh", "Hand out candies in circles"], [`Có <b>${candies}</b> viên kẹo và <b>${n}</b> người đứng thành hàng. Người đầu nhận 1, người sau nhận 2, rồi 3… <b>Hết hàng thì quay lại đầu</b>, số kẹo vẫn tăng tiếp.`, `There are <b>${candies}</b> candies and <b>${n}</b> ${n === 1 ? "person" : "people"} in a row. The first gets 1, the next 2, then 3… <b>At the end, start over</b>, still counting up.`]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${show(plain)}]</b>`, `<b>[${show(plain)}]</b>`], { res: plain });
    push(1, ["Dùng công thức ngay?", "Jump to a formula?"], ["Được, nhưng dễ nhầm ở <b>lần phát cuối</b>, khi kẹo không đủ.", "Possible, but easy to get wrong at <b>the last handout</b>, when candies run short."]);
    push(1, ["Làm đúng như đề kể cũng nhanh", "Just acting it out is fast"], [`Mỗi lần phát nhiều hơn lần trước 1 viên, nên kẹo hết rất nhanh: ở đây chỉ <b>${total} lần phát</b>.`, `Each handout is one bigger, so they run out quickly: just <b>${total} handout${s(total)}</b> here.`]);

    push(2, ["Ai cũng đang có 0", "Everyone has 0"], ["Lần phát đầu tiên là 1 viên.", "The first handout is 1."], { calc: calc(), lines: [0, 1] });
    while (left > 0) {
      const amount = Math.min(give, left), who = i % n, short = amount < give;
      res[who] += amount; left -= amount;
      if (total <= 18 || left === 0) push(2, [`Người ${who + 1} nhận ${amount}`, `Person ${who + 1} gets ${amount}`], short ? [`Đáng lẽ ${give}, nhưng <b>chỉ còn ${amount}</b>.`, `It should be ${give}, but <b>only ${amount} ${amount === 1 ? "is" : "are"} left</b>.`] : who === 0 && i ? ["Quay lại đầu hàng.", "Back to the start of the row."] : [`Bây giờ có ${res[who]}.`, `That makes ${res[who]}.`], { who, amount, short, calc: calc(), lines: [2, 3, 4, 5, 6] });
      give++; i++;
    }
    if (res.join() !== plain.join()) throw new Error("recorded run differs from the formula");
    const answer = [...res];

    push(3, ["Xong", "Done"], [`Trả về <b>[${show(answer)}]</b>.`, `Return <b>[${show(answer)}]</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Sau t lần đã phát khoảng t²/2 viên, nên thời gian là <b>O(√kẹo)</b> cộng với n người.", "After t handouts about t²/2 are gone, so the time is <b>O(√candies)</b> plus n people."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi vòng tròn thì dùng <b>i % n</b>. Lần cuối không đủ thì dùng <b>min</b>.", "To go round in circles use <b>i % n</b>. For a short last round use <b>min</b>."]);
    return { n, plain, answer, steps };
  },

  draw(st, g, { n, plain }) {
    const { W } = g, p = Math.min(104, (W - 10) / Math.max(n, 3)), w = p * .6, max = Math.max(1, ...plain), H = 124, base = 34 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * p, h = (v) => v / max * (H - 20);
    st.res.forEach((v, i) => { const now = st.who === i, t = String(v); if (v) g.box("b" + i, X(i), base - h(v) / 2, w, h(v), { t: "", c: now ? "g2" : "g0", fill: "tint", on: now, r: 5 }); g.text("v" + i, X(i), base - h(v) - 15, t, { size: Math.min(21, (p - 6) / t.length * 1.6), bold: true, c: now ? "g2" : "ink" }); g.box("p" + i, X(i), base + 26, 34, 34, { t: String(i + 1), size: 16, r: 17, c: now ? "g2" : "soft", fill: "pane", on: now }); });
    g.line("fl", X(0) - p / 2, base + 3, X(n - 1) + p / 2, base + 3, { c: "soft", w: 2 });
    if (st.amount) g.text("a", X(st.who), base + 58, `+${st.amount}`, { size: 19, bold: true, c: st.short ? "red" : "g1" });
    g.text("floor", 0, base + 74, "");
  },
};
