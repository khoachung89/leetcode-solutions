const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 997, Find the Town Judge. Trusting costs a point and being trusted earns one; only the judge reaches n minus 1. Viewers play, pause, step or scrub, switch language, change speed and try random towns. It reads like a directed graph degree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4, [[1, 3], [1, 4], [2, 3], [2, 4], [4, 3]]] },
    no: { name: ["Không có thẩm phán", "No judge"], input: [3, [[1, 3], [2, 3], [3, 1]]] },
    alone: { name: ["Thị trấn một người", "A town of one"], input: [1, []] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 3 + f(3), j = 1 + f(n), t = []; for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) if (a !== b && (b === j ? f(12) : a === j ? !f(14) : !f(4))) t.push([a, b]); return [n, t.sort(() => Math.random() - .5)]; },
  code: [
    "score = [0] * (n + 1)",
    "for a, b in trust:",
    "    score[a] -= 1",
    "    score[b] += 1",
    "for person in range(1, n + 1):",
    "    if score[person] == n - 1:",
    "        return person",
    "return -1",
  ],

  record([n, trust]) {
    const score = Array(n + 1).fill(0), steps = [], people = [...Array(n).keys()].map((i) => i + 1), show = (v) => String(v).replace("-", "−");
    // Reference answer: test the definition for each person.
    const plain = people.find((p) => !trust.some(([a]) => a === p) && people.every((q) => q === p || trust.some(([a, b]) => a === q && b === p))) ?? -1;
    let done = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, score: [...score], done, ...extra });

    push(0, ["Ai là thẩm phán?", "Who is the judge?"], ["Thẩm phán <b>không tin ai</b>, còn <b>mọi người khác đều tin</b> thẩm phán. Mũi tên a → b nghĩa là a tin b.", "The judge <b>trusts nobody</b>, and <b>everybody else trusts</b> the judge. An arrow a → b means a trusts b."]);
    push(0, plain > 0 ? [`Ở đây là người ${plain}`, `Here it is person ${plain}`] : ["Ở đây không có ai", "Here there is none"], plain > 0 ? [`Nhận ${n - 1} mũi tên, không gửi mũi tên nào.`, `${n - 1} arrow${n === 2 ? "" : "s"} in, none out.`] : ["Trả về −1.", "Return −1."], { win: plain });
    push(1, ["Kiểm tra từng người một?", "Test each person in turn?"], ["Với mỗi người phải dò lại <b>cả danh sách</b>: chậm khi thị trấn đông.", "For each person the <b>whole list</b> is searched again: slow in a big town."]);
    push(1, ["Gộp hai điều kiện thành một điểm số", "Merge both rules into one score"], [`Tin người khác: <b>−1</b>. Được tin: <b>+1</b>. Chỉ thẩm phán mới đạt <b>n − 1 = ${n - 1}</b>, vì ai lỡ tin người khác sẽ thiếu điểm.`, `Trusting: <b>−1</b>. Being trusted: <b>+1</b>. Only the judge gets <b>n − 1 = ${n - 1}</b>, as anyone who trusts falls short.`]);

    push(2, ["Mọi người đều 0 điểm", "Everyone has 0 points"], [trust.length ? "Đọc từng mũi tên." : "Không có mũi tên nào.", trust.length ? "Read the arrows one by one." : "There are no arrows."], { lines: [0] });
    trust.forEach(([a, b], i) => { score[a]--; score[b]++; done = i + 1; push(2, [`${a} tin ${b}`, `${a} trusts ${b}`], [`Người ${a} còn <b>${show(score[a])}</b>, người ${b} lên <b>${show(score[b])}</b>.`, `Person ${a} drops to <b>${show(score[a])}</b>, person ${b} rises to <b>${show(score[b])}</b>.`], { e: i, lines: [1, 2, 3] }); });
    const answer = people.find((p) => score[p] === n - 1) ?? -1;
    if (answer !== plain) throw new Error("recorded run differs from the definition");
    push(2, [`Tìm ai có ${n - 1} điểm`, `Look for a score of ${n - 1}`], answer > 0 ? [`<b>Người ${answer}</b> có đúng ${n - 1} điểm.`, `<b>Person ${answer}</b> has exactly ${n - 1}.`] : ["Không ai đủ điểm.", "Nobody reaches it."], { win: answer, lines: answer > 0 ? [4, 5, 6] : [4, 5] });

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { win: answer, lines: [answer > 0 ? 6 : 7] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n + số mũi tên)</b>, bộ nhớ <b>O(n)</b>.", "Time <b>O(n + arrows)</b>, memory <b>O(n)</b>."], { win: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>bậc vào trừ bậc ra</b> trong đồ thị. Bài 277 (tìm người nổi tiếng) hỏi cùng một chuyện.", "This is <b>in-degree minus out-degree</b> in a graph. 277 (Find the Celebrity) asks the same thing."], { win: answer });
    return { n, trust, answer, steps };
  },

  draw(st, g, { n, trust }) {
    const { W } = g, R = n === 1 ? 0 : n === 2 ? 80 : 98, d = 44, cx = W / 2, cy = n < 3 ? 60 : R + 64, A = (p) => n === 2 ? (p === 1 ? Math.PI : 0) : -Math.PI / 2 + (p - 1) / n * 2 * Math.PI, P = (p, r = R) => [cx + r * Math.cos(A(p)), cy + r * Math.sin(A(p))], show = (v) => v > 0 ? `+${v}` : String(v).replace("-", "−");
    trust.forEach(([a, b], i) => { const [x1, y1] = P(a), [x2, y2] = P(b), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, now = st.e === i, wait = st.part === 2 && i >= st.done, win = st.win === b; const two = trust.some(([p, q]) => p === b && q === a), sx = two ? -uy * 7 : 0, sy = two ? ux * 7 : 0; g.line("e" + i, x1 + ux * 26 + sx, y1 + uy * 26 + sy, x2 - ux * 29 + sx, y2 - uy * 29 + sy, { arrow: true, c: now ? "g1" : win ? "g2" : "soft", w: now ? 5 : win ? 3 : 2, dim: (wait || st.win > 0 && !win) && .35, layer: 0 }); });
    for (let p = 1; p <= n; p++) { const [x, y] = P(p), e = trust[st.e], win = st.win === p, from = e && e[0] === p, to = e && e[1] === p; g.box("p" + p, x, y, d, d, { t: String(p), size: 20, r: d / 2, c: win || to ? "g2" : from ? "red" : "g0", fill: win || from || to ? "tint" : "pane", on: win || from || to }); if (st.part > 1) { const [tx, ty] = n === 1 ? [cx, cy + 42] : P(p, R + 42); g.text("s" + p, tx, ty, show(st.score[p]), { size: 19, bold: true, c: win || to ? "g2" : st.score[p] < 0 ? "red" : "ink" }); } }
    g.text("floor", 0, n < 3 ? 116 : cy + R + 56, "");
  },
};
