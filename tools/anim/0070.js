const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 70, Climbing Stairs. Each step is reached from one or two steps below, so its count is the sum of the two before it. Viewers play, pause, step or scrub, switch language, change speed and try random staircases. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["5 bậc", "5 steps"], input: [5] },
    eight: { name: ["8 bậc", "8 steps"], input: [8] },
    one: { name: ["1 bậc", "1 step"], input: [1] },
  },
  random() {
    return [1 + Math.floor(Math.random() * 9)];
  },
  code: [
    "prev, cur = 1, 1  # step 0 and step 1",
    "for _ in range(n - 1):",
    "    prev, cur = cur, prev + cur",
    "return cur",
  ],

  record([n]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Reference answer: choose how many double hops there are and where they go.
    let total = 0;
    for (let twos = 0; twos * 2 <= n; twos++) {
      let ways = 1;
      for (let k = 1; k <= twos; k++) ways = ways * (n - twos - k + 1) / k;
      total += Math.round(ways);
    }
    const singles = Array.from({ length: n + 1 }, (_, k) => k), mixed = [0];
    while (mixed[mixed.length - 1] < n) { const at = mixed[mixed.length - 1]; mixed.push(at + (mixed.length % 2 && at + 2 <= n ? 2 : 1)); }
    const hops = mixed.slice(1).map((v, k) => v - mixed[k]).join(" + ");

    push(0, ["Có bao nhiêu cách leo cầu thang?", "How many ways up the stairs?"], [`Cầu thang có ${n} bậc. Mỗi lần bước lên <b>1 bậc</b> hoặc <b>2 bậc</b>. Hỏi có bao nhiêu cách để lên tới đỉnh?`, `The stairs have ${n} step${n === 1 ? "" : "s"}. Each move climbs <b>1 step</b> or <b>2 steps</b>. How many different ways lead to the top?`]);
    push(0, ["Một cách: đi từng bậc", "One way: a step at a time"], [singles.slice(1).map(() => 1).slice(0, 12).join(" + ") + (n > 12 ? " + …" : "") + ` = <b>${n}</b>.`, singles.slice(1).map(() => 1).slice(0, 12).join(" + ") + (n > 12 ? " + …" : "") + ` = <b>${n}</b>.`], { route: singles });
    if (n > 1) push(0, ["Một cách khác", "Another way"], [`${hops} = <b>${n}</b>. Đổi thứ tự các bước cũng tính là một cách khác.`, `${hops} = <b>${n}</b>. The same moves in another order count as another way.`], { route: mixed });

    push(1, ["Thử hết mọi cách đi?", "Try every way?"], ["Từ mỗi bậc lại rẽ hai nhánh: bước 1 hoặc bước 2. Hình bên dưới là các lần gọi khi có <b>5 bậc</b>: đã tới 15 lần.", "Every step splits in two: climb 1 or climb 2. The picture shows the calls for <b>5 steps</b>: already 15 of them."], { tree: true });
    push(1, ["Cùng một câu hỏi bị hỏi lại", "The same question again and again"], ["Câu “có mấy cách lên bậc 3” được tính lại <b>từ đầu hai lần</b>. Với 45 bậc, tổng cộng hơn <b>3,6 tỉ</b> lần gọi.", "“How many ways to step 3” is worked out <b>from scratch twice</b>. For 45 steps that makes over <b>3.6 billion</b> calls."], { tree: true, twice: true });
    push(1, ["Nhìn vào bước cuối cùng", "Look at the last move"], n > 1 ? [`Để đứng ở bậc ${n}, bước cuối chỉ có thể từ bậc <b>${n - 1}</b> hoặc bậc <b>${n - 2}</b>. Không còn lối nào khác.`, `To stand on step ${n}, the last move came from step <b>${n - 1}</b> or step <b>${n - 2}</b>. There is no other way in.`] : ["Với cầu thang cao hơn, bước cuối chỉ có thể từ <b>bậc ngay dưới</b> hoặc <b>bậc dưới nữa</b>. Còn 1 bậc thì chỉ có một cách.", "On taller stairs the last move comes from <b>one step below</b> or <b>two below</b>. With 1 step there is a single way."], n > 1 ? { into: n } : { route: [0, 1] });

    const ways = [1, 1];
    let prev = 1, cur = 1;
    const chips = () => [{ c: "g1", t: `prev <strong>${prev}</strong>` }, { c: "g2", t: `cur <strong>${cur}</strong>` }];
    push(2, ["Hai bậc đầu tiên", "The first two"], ["Đứng dưới đất: <b>1 cách</b> (không làm gì). Lên bậc 1: <b>1 cách</b>.", "Standing on the ground: <b>1 way</b> (do nothing). Reaching step 1: <b>1 way</b>."], { ways: [...ways], at: 1, calc: chips(), lines: [0] });
    for (let i = 2; i <= n; i++) {
      const a = prev, b = cur;
      [prev, cur] = [cur, prev + cur];
      ways.push(cur);
      push(2, [`Bậc ${i}: ${b} + ${a} = ${cur}`, `Step ${i}: ${b} + ${a} = ${cur}`], [`${b} cách đi qua bậc ${i - 1}, cộng ${a} cách nhảy từ ${i > 2 ? `bậc ${i - 2}` : "mặt đất"}: <b>${cur} cách</b>.`, `${b} way${b === 1 ? "" : "s"} through step ${i - 1}, plus ${a} jumping from ${i > 2 ? `step ${i - 2}` : "the ground"}: <b>${cur} ways</b>.`], { ways: [...ways], at: i, into: i, calc: chips(), lines: [1, 2] });
    }
    if (cur !== total) throw new Error("recorded run differs from counting the choices");

    const end = { ways, at: n, done: true };
    push(3, ["Xong", "Done"], [`Có <b>${cur}</b> cách lên tới bậc ${n}.`, `There ${cur === 1 ? "is" : "are"} <b>${cur}</b> way${cur === 1 ? "" : "s"} to reach step ${n}.`], { ...end, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi bậc chỉ cộng một lần: thời gian <b>O(n)</b>. Chỉ cần nhớ hai số gần nhất: bộ nhớ <b>O(1)</b>.", "One addition per step: <b>O(n)</b> time. Only the last two numbers are kept: <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đếm số cách, hãy hỏi <b>bước cuối cùng là gì</b>. Rồi giải từ nhỏ tới lớn để không tính lại. Đây là quy hoạch động.", "When counting ways, ask <b>what the last move was</b>. Then solve from small to large so nothing is redone. That is dynamic programming."], end);
    return { n, answer: cur, steps };
  },

  draw(st, g, { n }) {
    const { W } = g;
    if (st.tree) {
      const nodes = [], walk = (v, d, p) => {
        const me = { v, d, p };
        if (v > 1) walk(v - 1, d + 1, me);
        me.x = nodes.length;
        nodes.push(me);
        if (v > 1) walk(v - 2, d + 1, me);
      };
      walk(5, 0, null);
      const pitch = Math.min(46, (W - 4) / nodes.length), d = Math.min(32, pitch * 1.25), X = (t) => W / 2 + (t.x - 7) * pitch, Y = (t) => 24 + t.d * 48;
      const hot = (t) => t && st.twice && (t.v === 3 || hot(t.p));
      nodes.forEach((t) => {
        if (t.p) g.line("l" + t.x, X(t.p), Y(t.p), X(t), Y(t), { c: hot(t.p) ? "red" : "line", w: 2 });
        g.box("t" + t.x, X(t), Y(t), d, d, { t: String(t.v), size: d * .5, r: d / 2, c: hot(t) ? "red" : "soft", fill: hot(t) ? "tint" : "pane", on: st.twice && t.v === 3 });
      });
      g.text("cap", W / 2, 248, ["vòng tròn ghi 3: “có mấy cách lên bậc 3?”", "a circle with 3: “how many ways to step 3?”"], { size: 14 });
      return;
    }
    const pitch = Math.min(82, (W - 4) / (n + 1)), rise = Math.min(28, 150 / n), base = 84 + n * rise + 14, X = (k) => W / 2 + (k - n / 2) * pitch, Y = (k) => base - 14 - k * rise;
    for (let k = 0; k <= n; k++) {
      const from = st.into && (k === st.into - 1 || k === st.into - 2), on = st.route?.includes(k), top = st.at === k, known = st.ways && k < st.ways.length;
      const c = top ? st.done ? "g2" : "red" : from ? k === st.into - 1 ? "g2" : "g1" : st.into === k ? "red" : on ? "g0" : "line";
      g.box("s" + k, X(k), (Y(k) + base) / 2, pitch - 2, base - Y(k), { r: 3, c, fill: c === "line" ? "pane" : "tint", on: c !== "line" });
      g.text("k" + k, X(k), base + 16, k ? W < 560 ? `${k}` : [`bậc ${k}`, `step ${k}`] : ["đất", "0"], { size: 14 });
      if (known) g.text("w" + k, X(k), Y(k) - 14, String(st.ways[k]), { size: top ? 24 : 19, c: c === "line" ? "ink" : c, bold: true });
    }
    const gap = st.ways ? 30 : 6;
    if (st.into) {
      const i = st.into;
      g.line("h1", X(i - 1), Y(i - 1) - gap, X(i) - 5, Y(i) - gap, { bend: 7, arrow: true, c: "g2", w: 3 });
      g.line("h2", X(i - 2), Y(i - 2) - gap, X(i) - 5, Y(i) - gap - 4, { bend: Math.min(24, pitch * .5), arrow: true, c: "g1", w: 3 });
    }
    (st.route || []).slice(1).forEach((b, k) => {
      const a = st.route[k];
      g.line("r" + b, X(a), Y(a) - 6, X(b) - 3, Y(b) - 7, { bend: b - a > 1 ? 18 : 9, arrow: true, c: b - a > 1 ? "red" : "g0", w: 3 });
    });
    g.text("floor", 0, base + 20, "");
  },
};
