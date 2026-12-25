const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1171, Remove Zero Sum Consecutive Nodes from Linked List. Write the running total under every node. Two equal totals mean the nodes between them add up to 0, so from each node jump straight past the last node with the same total. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 3, -3, 2, -2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, -3, 3, 1]] },
    ex1: { name: ["Cắt hết", "Everything goes"], input: [[1, -1]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(-3, 3))];
  },
  code: [
    ["thêm nút giả 0 ở đầu", "add a dummy node 0 in front"],
    ["lượt 1:     tổng dồn += giá trị nút,     cuối[tổng dồn] = nút này          (ghi đè, giữ nút cuối cùng)", "pass 1:     total += node value,     last[total] = this node          (overwrite, so the last one stays)"],
    ["lượt 2:     đi lại từ nút giả,     tính lại tổng dồn", "pass 2:     walk again from the dummy,     with the same totals"],
    ["    nút.sau = cuối[tổng dồn].sau          (nhảy qua đoạn tổng 0)", "    node.next = last[total].next          (jump over the zero stretch)"],
    ["trả về nút sau nút giả", "return the node after the dummy"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const V = [0, ...A], n = V.length, P = [], last = new Map(), v = (x) => String(x).replace("-", "−"); let t = 0; V.forEach((x, i) => { t += x; P.push(t); last.set(t, i); }); const J = [], keep = []; let i = 0; while (i < n) { keep.push(i); const l = last.get(P[i]); J.push([i, l, l + 1]); i = l + 1; } const kp = keep.slice(1), answer = kp.map((q) => V[q]); const p2 = new Set([0]); let s2 = 0; answer.forEach((x) => { s2 += x; if (p2.has(s2)) throw new Error("zero left"); p2.add(s2); }); const sm = n <= 11 && A.every((x) => Math.abs(x) < 100), tx = answer.length ? answer.length <= 9 ? answer.map(v).join(", ") : `${num(answer.length)} …` : "[]", ej = J.findIndex(([a, b]) => b > a);
    push(0, ["Cắt các đoạn nút có tổng bằng 0", "Cut out stretches that add up to 0"], ["Lặp lại tới khi <b>không còn đoạn liền nhau nào</b> có tổng 0. Kết quả nào hợp lệ cũng được.", "Repeat until <b>no run of neighbours</b> adds up to 0. Any valid result will do."], { o: 0 });
    push(0, answer.length ? [`Còn lại ${num(answer.length)} nút`, `${numE(answer.length)} node${es(answer.length)} left`] : ["Không còn nút nào", "Nothing is left"], [answer.length ? `Kết quả: ${tx}.` : "Cả danh sách bị cắt hết.", answer.length ? `The result: ${tx}.` : "The whole list goes."], { o: 0 });
    push(1, ["Tìm một đoạn, cắt, rồi tìm lại từ đầu?", "Find one, cut it, start over?"], ["Mỗi lần tìm phải thử mọi điểm đầu, tốn O(n²), mà có thể phải làm <b>nhiều lượt</b>.", "Each search tries every start, O(n²), and there may be <b>many rounds</b>."], { o: 0 });
    push(2, ["Hai tổng dồn bằng nhau thì ở giữa là 0", "Equal totals mean zero in between"], ["Tổng dồn ở mỗi nút là tổng từ đầu tới đó. Đi thêm một đoạn mà tổng <b>không đổi</b> thì đoạn ấy bằng 0. Thêm nút giả để cắt được cả đầu danh sách.", "The total at a node is the sum up to it. If it is <b>unchanged</b> after a stretch, that stretch is 0. A dummy in front lets us cut the head too."], { o: 1, k: 1, lines: [0] });
    push(2, ["Lượt 1: ghi tổng dồn, nhớ nút cuối cùng", "Pass 1: totals, remembering the last node"], [sm ? "Ô viền đậm là nút <b>cuối cùng</b> có tổng đó." : `Có ${num(last.size)} tổng khác nhau.`, sm ? "A thick border marks the <b>last</b> node with that total." : `There are ${numE(last.size)} different totals.`], { o: 1, k: n, m: 1, lines: [1] });
    if (sm) J.forEach(([a, b, c], z) => push(2, b > a ? [`Tổng ${v(P[a])} gặp lại lần cuối ở nút ${v(V[b])}: nhảy`, `Total ${v(P[a])} last seen at node ${v(V[b])}: jump`] : [`Tổng ${v(P[a])} chỉ có ở đây`, `Total ${v(P[a])} occurs only here`], b > a ? [`Đoạn ${V.slice(a + 1, b + 1).map(v).join(", ")} có tổng 0, <b>bỏ một lần là xong</b>.`, `The stretch ${V.slice(a + 1, b + 1).map(v).join(", ")} adds up to 0, <b>gone in one go</b>.`] : [c < n ? "Đi tiếp sang nút kế." : "Hết danh sách.", c < n ? "Go on to the next node." : "The list ends."], { o: 1, k: n, m: 1, z: z + 1, a, b, lines: [2, 3] })); else push(2, ["Lượt 2: từ mỗi nút, nhảy tới sau nút cuối", "Pass 2: from each node, jump past the last"], [`Giữ ${num(answer.length)} nút.`, `${numE(answer.length)} node${es(answer.length)} kept.`], { o: 1, k: n, lines: [2, 3] });
    end([answer.length ? `Còn lại: <b>${tx}</b>.` : "Danh sách rỗng: <b>[]</b>.", answer.length ? `What is left: <b>${tx}</b>.` : "An empty list: <b>[]</b>."], ["Hai lượt, mỗi bước một lần tra bảng: <b>O(n)</b>.", "Two passes, one lookup per step: <b>O(n)</b>."], ["\"Đoạn có tổng 0\" chính là <b>hai tổng dồn bằng nhau</b>.", "\"A stretch with sum 0\" is just <b>two equal running totals</b>."], { o: 1, k: n, z: J.length, lines: [4] });
    return { answer, steps, V: sm ? V : [0], P, J: sm ? J : [], keep, lk: [...last.values()], n, sm, tx, answer };
  },

  draw(st, g, { V, P, J, keep, lk, n, sm, tx }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(the list is too long to draw)"]); else { const v = (x) => String(x).replace("-", "−"), u = Math.min(52, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, r = u - 13, mj = Math.max(1, ...J.map(([a, b, c]) => (b > a ? c - a : 1))), y0 = y + Math.min(52, 14 + mj * 7) + 22, js = J.slice(0, st.z || 0), gone = (i) => js.some(([a, b]) => i > a && i <= b), hit = (i) => js.some(([a]) => a === i); for (let i = st.o ? 0 : 1; i < n - 1; i++) { const cut = gone(i) || gone(i + 1); if (!cut) g.line("n" + i, X(i) + r / 2, y0, X(i + 1) - r / 2, y0, { c: "soft", w: 2, arrow: true }); } js.forEach(([a, b, c], z) => { if (b > a) g.line("j" + z, X(a), y0 - 18, X(c), y0 - 18, { c: "g2", w: z === js.length - 1 && !st.done ? 4 : 2.6, bend: 12 + (c - a) * 7, arrow: true }); }); V.forEach((x, i) => { if (!i && !st.o) return; const cut = gone(i), cu = st.a === i && !st.done; g.box("v" + i, X(i), y0, r, 32, { t: v(x), size: r < 24 ? 12.5 : 15.5, bold: !cut, r: 8, c: cut ? "red" : cu ? "g1" : hit(i) && i ? "g2" : i ? "g0" : "soft", fill: cut ? "pane" : "tint", dash: cut || !i, dim: cut, on: cu }); if (st.o && i < st.k) g.box("p" + i, X(i), y0 + 46, r, 26, { t: v(P[i]), size: r < 24 ? 12 : 14, bold: true, r: 6, c: st.a != null && !st.done && P[i] === P[st.a] ? "g1" : "g3", fill: "tint", on: !!st.m && lk.includes(i), dim: cut && !(st.a != null && P[i] === P[st.a]) }); }); y = y0 + 64; if (st.o) note("cp", ["ô tím: tổng dồn từ nút giả", "purple: running total from the dummy"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(tx);
    g.text("floor", 0, y, "");
  },
};
