const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 517, Super Washing Machines. Stacks of dresses are levelled by passing one dress per machine per move, and arrows show how many dresses must cross each boundary. Viewers play, pause, step or scrub, switch language, change speed and try random machines. It reads like a greedy algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 8, 4]] },
    both: { name: ["Cho cả hai bên", "Giving both ways"], input: [[1, 7, 1]] },
    no: { name: ["Không chia đều được", "Cannot be equal"], input: [[0, 2, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), n = r(3, 6), avg = r(1, 3), a = Array(n).fill(0);
    if (Math.random() < .15) return [a.map(() => r(0, 5))];
    const heavy = [r(0, n - 1), r(0, n - 1), r(0, n - 1)];
    for (let k = 0; k < n * avg; k++) a[Math.random() < .6 ? heavy[r(0, 2)] : r(0, n - 1)]++;
    return [a];
  },
  code: [
    "n, total = len(machines), sum(machines)",
    "if total % n: return -1",
    "avg = total // n",
    "ans = flow = 0",
    "for m in machines:",
    "    diff = m - avg",
    ["    flow += diff  # số áo phải qua ranh giới bên phải", "    flow += diff  # dresses crossing to the right"],
    "    ans = max(ans, abs(flow), diff)",
    "return ans",
  ],

  record([start]) {
    const n = start.length, total = start.reduce((a, b) => a + b, 0), avg = total / n, whole = total % n === 0, steps = [], drawn = total <= 200;
    const D = (k) => `${k} dress${k === 1 ? "" : "es"}`, M = (k) => `${k} move${k === 1 ? "" : "s"}`;
    let id = 0;
    let stacks = start.map((m) => drawn ? Array.from({ length: m }, () => id++) : []);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, stacks: stacks.map((s) => [...s]), ...extra });
    const flow = [];
    let s = 0, ans = 0;
    for (const m of start) { s += m - avg; flow.push(s); ans = Math.max(ans, Math.abs(s), m - avg); }

    push(0, ["Chia đều áo cho các máy", "Even out the dresses"], [`Mỗi cột là một máy giặt. Trong một lượt, <b>mỗi máy</b> được chuyển tối đa một chiếc sang máy sát bên, và nhiều máy chuyển cùng lúc được.`, `Each column is a washing machine. In one move, <b>every machine</b> may pass one dress to a neighbour, and many can do it at the same time.`]);
    push(0, whole ? [`Mỗi máy cần có ${avg} chiếc`, `Every machine should hold ${avg}`] : ["Không thể chia đều", "It cannot be evened out"], whole
      ? [`Tổng ${total} chiếc, ${n} máy, nên mỗi máy ${avg} chiếc. Cần ít nhất bao nhiêu lượt? Ở đây là <b>${ans}</b>.`, `${D(total)} over ${n} machine${n === 1 ? "" : "s"} makes ${avg} each. How few moves are enough? Here it is <b>${ans}</b>.`]
      : [`Tổng ${total} chiếc cho ${n} máy, không chia hết. Đáp án là <b>−1</b>.`, `${D(total)} over ${n} machines does not divide evenly. The answer is <b>−1</b>.`], { goal: whole });
    if (whole) {
      const single = flow.reduce((a, f) => a + Math.abs(f), 0), off = Math.max(...start.map((m) => Math.abs(m - avg)));
      push(1, ["Chuyển từng chiếc một?", "One dress at a time?"], single > ans
        ? [`Nếu mỗi lượt chỉ chuyển một chiếc sang máy bên cạnh thì cần <b>${single}</b> lượt. Quá nhiều, vì các máy có thể làm <b>cùng lúc</b>.`, `Passing a single dress per move takes <b>${M(single)}</b>. That is too many, because machines can work <b>at the same time</b>.`]
        : [`Nếu mỗi lượt chỉ chuyển một chiếc thì cần <b>${single}</b> lượt. Ở đây vừa đúng, nhưng thường là thừa, vì các máy có thể làm <b>cùng lúc</b>.`, `Passing a single dress per move takes <b>${M(single)}</b>. That happens to be right here, but usually it is too many, because machines can work <b>at the same time</b>.`], { goal: true });
      push(1, ["Lấy độ lệch lớn nhất?", "The largest difference?"], off < ans
        ? [`Máy lệch nhiều nhất lệch ${off} chiếc, nhưng cần tới <b>${ans}</b> lượt. Áo phải <b>đi qua nhiều máy</b>, mà mỗi ranh giới một lượt chỉ cho qua một chiếc.`, `The machine furthest off is off by ${off}, yet <b>${ans}</b> moves are needed. Dresses must <b>travel past several machines</b>, and a boundary lets one through per move.`]
        : off > ans ? [`Máy lệch nhiều nhất lệch ${off} chiếc, nhưng chỉ cần <b>${ans}</b> lượt, vì máy thiếu có thể <b>nhận từ cả hai bên</b> trong một lượt.`, `The machine furthest off is off by ${off}, yet only <b>${ans}</b> ${ans === 1 ? "move is" : "moves are"} needed, because a machine can <b>receive from both sides</b> in one move.`]
          : [`Ở đây độ lệch lớn nhất là ${off}, vừa đúng đáp án. Nhưng khi áo phải <b>đi qua nhiều máy</b>, con số này có thể thiếu.`, `Here the largest difference is ${off}, which happens to match. But when dresses must <b>travel past several machines</b>, this number can fall short.`], { goal: true, diff: true });
    } else {
      push(1, ["Cứ chuyển thử xem?", "Just try some moves?"], [`Mỗi lượt chuyển chỉ đổi chỗ áo, còn tổng <b>luôn là ${total}</b>. Thử bao nhiêu lượt cũng vậy.`, `A move only relocates dresses, so the total <b>stays ${total}</b>. No number of moves changes that.`]);
      push(1, ["Dò từng trạng thái là vô ích", "Searching all states is pointless"], ["Có rất nhiều cách xếp áo, dò hết vừa lâu vừa thừa. Một phép chia lấy dư đã đủ để trả lời.", "There are very many ways to place the dresses, and checking them is slow and unnecessary. One remainder already answers it."]);
    }

    if (!whole) push(2, ["Kiểm tra phép chia trước", "Check the division first"], [`${total} chia ${n} dư <b>${total % n}</b>. Không có số áo nguyên nào cho mỗi máy, nên trả về −1 ngay.`, `${total} divided by ${n} leaves <b>${total % n}</b>. There is no whole number per machine, so return −1 at once.`], { lines: [0, 1] });
    else {
      push(2, ["Nhìn vào ranh giới", "Look at the boundaries"], ["Cộng dồn phần thừa, thiếu từ trái sang. Đó đúng là số áo <b>phải đi qua ranh giới</b> kế tiếp, và mỗi lượt chỉ qua được <b>một chiếc</b>.", "Add up surplus and shortage from the left. That is exactly how many dresses <b>must cross the next boundary</b>, and only <b>one per move</b> can."], { goal: true, diff: true, lines: [2, 3] });
      push(2, ["Và nhìn vào từng máy", "And at each machine"], ["Máy thừa k chiếc cần ít nhất <b>k lượt</b>, vì mỗi lượt nó chỉ cho đi một chiếc, dù có hai hàng xóm. Máy thiếu thì không bị giới hạn này: nó nhận được từ hai bên.", "A machine with k extra needs at least <b>k moves</b>: it gives one dress per move even with two neighbours. A machine that is short has no such limit, as it can receive from both sides."], { goal: true, diff: true, lines: [2, 3] });
      let run = 0;
      const show = n <= 10;
      start.forEach((m, i) => {
        const d = m - avg, f = flow[i], was = run;
        run = Math.max(run, Math.abs(f), d);
        if (!show) return;
        const word = i === n - 1 ? ["Máy cuối cùng nên không còn gì phải qua bên phải.", "It is the last machine, so nothing has to cross on its right."] : f > 0 ? [`Cộng dồn: <b>${f}</b> chiếc phải sang phải.`, `Running sum: <b>${f}</b> must go right.`] : f < 0 ? [`Cộng dồn: <b>${-f}</b> chiếc phải sang trái qua ranh giới bên phải máy này.`, `Running sum: <b>${-f}</b> must come left across the boundary on its right.`] : ["Cộng dồn bằng 0: không chiếc nào phải qua ranh giới bên phải.", "Running sum 0: nothing has to cross the boundary on its right."];
        push(2, [`Máy ${i}: ${d > 0 ? `thừa ${d}` : d < 0 ? `thiếu ${-d}` : "vừa đủ"}`, `Machine ${i}: ${d > 0 ? `${d} extra` : d < 0 ? `${-d} short` : "just right"}`], [`${word[0]} ${run > was ? `Cần ít nhất ${run} lượt.` : `Vẫn cần ít nhất ${run} lượt.`}`, `${word[1]} ${run > was ? `At least ${M(run)} ${run === 1 ? "is" : "are"} needed.` : `Still at least ${M(run)}.`}`],
          { goal: true, diff: true, at: i, flows: flow.slice(0, i + 1), lines: [4, 5, 6, 7], calc: [{ c: "g0", t: [`qua ranh giới: <strong>${Math.abs(f)}</strong>`, `crossing: <strong>${Math.abs(f)}</strong>`] }, { c: "g1", t: [`máy cho đi: <strong>${Math.max(0, d)}</strong>`, `to give: <strong>${Math.max(0, d)}</strong>`] }, { c: "g2", t: `ans <strong>${run}</strong>` }] });
      });
      // Play a real schedule, which must finish in exactly ans moves.
      const left = [...flow], amount = [...start];
      let k = 0;
      const plan = drawn && n <= 10;
      if (plan && ans) push(2, [`${ans} lượt có thật sự đủ?`, `Are ${M(ans)} really enough?`], ["Ta vừa có một mức tối thiểu. Giờ chuyển thử: mỗi máy còn áo phải cho thì cho một chiếc, ưu tiên phía còn phải cho nhiều hơn.", "So far this is only a lower limit. Now try it: every machine that still has to give passes one dress, first to the side that needs more."], { goal: true, flows: [...left] });
      while (plan && left.some((x) => x)) {
        const moves = [];
        for (let i = 0; i < n; i++) { const R = Math.max(0, left[i]), L = i ? Math.max(0, -left[i - 1]) : 0; if (amount[i] && (R || L)) moves.push([i, R >= L ? 1 : -1]); }
        const carried = moves.map(([i]) => stacks[i].pop());
        moves.forEach(([i, d], q) => { amount[i]--; amount[i + d]++; stacks[i + d].push(carried[q]); if (d > 0) left[i]--; else left[i - 1]++; });
        k++;
        const over = left.every((x) => !x);
        if (k > ans) break;
        if (ans > 9 && k > 4 && !over) continue;
        const names = moves.map(([i, d]) => `${i} → ${i + d}`).join(", ");
        push(2, [`Lượt ${k}: ${moves.length} máy chuyển áo`, `Move ${k}: ${moves.length} ${moves.length === 1 ? "machine passes" : "machines pass"}`], [`${ans > 9 && over ? "Đã tua nhanh các lượt giống nhau. " : ""}Từ máy → sang máy: <b>${names}</b>.${over ? " Mọi máy đã bằng nhau." : ""}`, `${ans > 9 && over ? "Similar moves were skipped. " : ""}From → to: <b>${names}</b>.${over ? " All machines are equal now." : ""}`], { goal: true, flows: [...left], moved: carried, calc: [{ c: "g2", t: [`lượt <strong>${k}</strong>/${ans}`, `move <strong>${k}</strong>/${ans}`] }] });
      }
      if (plan && k !== ans) throw new Error("the schedule does not reach the lower limit");
    }
    const answer = whole ? ans : -1, last = { goal: whole };
    push(3, ["Đáp án", "Answer"], whole ? [`Cần ít nhất <b>${ans}</b> lượt: số lớn nhất trong các mức “qua ranh giới” và “máy phải cho đi”.`, `At least <b>${M(ans)}</b>: the largest of all “crossing” and “to give” limits.`] : ["Tổng không chia hết cho số máy: <b>−1</b>.", "The total is not a multiple of the machine count: <b>−1</b>."], { ...last, lines: whole ? [8] : [1] });
    push(3, ["Chi phí", "Cost"], ["Đi qua các máy một lần, chỉ giữ một tổng cộng dồn: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass over the machines with one running sum: <b>O(n)</b> time, <b>O(1)</b> memory."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Thay vì tính từng bước chuyển, hãy tìm <b>chỗ nghẽn</b>: ranh giới hay máy nào bắt buộc mất nhiều lượt nhất. Rồi kiểm tra là mức đó đạt được.", "Instead of planning each move, find the <b>bottleneck</b>: the boundary or machine that must take the most moves. Then check that this limit can be reached."], last);
    return { answer, steps, n, avg, high: Math.max(...start, 1), start };
  },

  draw(st, g, { n, avg, high }) {
    const { W } = g, wide = W > 600, pitch = Math.min(wide ? 130 : 84, (W - 58) / n), cw = Math.min(wide ? 64 : 44, pitch * .62), unit = Math.min(wide ? 24 : 20, 190 / high), x0 = Math.min((W - pitch * n) / 2, W - pitch * n - 54), X = (i) => x0 + (i + .5) * pitch, base = 22 + high * unit;
    if (st.goal) {
      const y = base - avg * unit;
      g.line("goal", x0, y, x0 + pitch * n, y, { c: "g2", w: 2.5, dash: true, layer: 2 });
      g.text("goalt", x0 + pitch * n + 6, y, [`mức ${avg}`, `level ${avg}`], { a: "start", c: "g2", bold: true, size: 14 });
    }
    const gave = new Set(st.moved || []);
    st.stacks.forEach((s, i) => {
      const at = st.at === i;
      s.forEach((d, k) => g.box("d" + d, X(i), base - (k + .5) * unit, cw, unit - 2, { r: 4, c: gave.has(d) ? "red" : "g3", fill: "tint", on: gave.has(d) }));
      g.box("m" + i, X(i), base + 20, cw + 14, 34, { t: s.length, size: 18, bold: true, c: at ? "red" : "soft", on: at, r: 9 });
      g.text("mi" + i, X(i), base + 49, [`máy ${i}`, pitch < 74 ? `m. ${i}` : `machine ${i}`], { size: 13 });
      if (st.diff) { const v = s.length - avg; g.text("df" + i, X(i), base + 69, v > 0 ? "+" + v : v < 0 ? "−" + -v : "0", { size: 17, bold: true, c: v > 0 ? "g1" : v < 0 ? "ink" : "soft" }); }
    });
    // What has to cross each boundary.
    const fy = base + 104;
    if (st.flows) st.flows.slice(0, n - 1).forEach((f, i) => {
      const x = X(i) + pitch / 2, half = Math.min(26, pitch * .36), now = st.at === i;
      if (f) g.line("f" + i, x - Math.sign(f) * half, fy, x + Math.sign(f) * half, fy, { c: now ? "red" : "g0", w: 3, arrow: true });
      g.text("ft" + i, x, f ? fy - 13 : fy, Math.abs(f), { size: 17, bold: true, c: now ? "red" : f ? "g0" : "soft" });
      g.line("fl" + i, x, base + 4, x, base + 34, { c: now ? "red" : "g0", w: 2, dash: true });
    });
    if (st.flows && n > 1) g.text("fk", x0 + pitch * n / 2, fy + 22, st.at === undefined ? ["số áo còn phải qua mỗi ranh giới", "dresses still to cross each boundary"] : ["số áo phải qua mỗi ranh giới", "dresses that must cross each boundary"], { size: 14 });
    g.text("floor", 0, fy + 22, "");
  },
};
