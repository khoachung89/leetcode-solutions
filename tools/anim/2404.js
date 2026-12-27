const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2404, Most Frequent Even Element. Count only the even numbers in a hash table, then pick the largest count and break ties with the smaller value. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 5 to 9 small numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 7, 2, 4, 7, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 2, 2, 4, 4, 1]] },
    ex1: { name: ["Không có số chẵn", "No even number"], input: [[7, 3, 7, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 9), () => r(0, 8))];
  },
  code: [
    "count = {}",
    "for x in nums:",
    "    if x % 2 == 0:",
    "        count[x] = count.get(x, 0) + 1",
    "best, best_count = -1, 0",
    "for x, c in count.items():",
    "    if c > best_count or (c == best_count and x < best):",
    "        best, best_count = x, c",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = new Map(), snap = () => [...m].map((e) => [...e]), times = (v) => A.filter((x) => x === v).length, ev = [...new Set(A.filter((x) => x % 2 === 0))].sort((a, b) => a - b);
    let plain = -1; for (const v of ev) if (plain < 0 || times(v) > times(plain)) plain = v;
    let top = A[0]; for (const v of A) if (times(v) > times(top)) top = v;
    const big = A.length > 40;
    push(0, ["Số chẵn nào xuất hiện nhiều nhất?", "Which even number appears most often?"], ["Nếu hòa thì lấy số <b>nhỏ hơn</b>. Không có số chẵn nào thì trả về −1.", "On a tie take the <b>smaller</b> one. If there is no even number, return −1."], { i: -1 });
    push(0, plain < 0 ? ["Không có số chẵn: −1", "No even number: −1"] : [`Đáp án: ${num(plain)}, có ${num(times(plain))} lần`, `The answer: ${numE(plain)}, seen ${times(plain) === 1 ? "once" : numE(times(plain)) + " times"}`], plain < 0 ? ["Mọi số trong mảng đều lẻ.", "Every number in the array is odd."] : ["Các ô tô đậm là số được chọn.", "The solid cells hold the chosen number."], { i: -1, win: plain });
    push(1, top % 2 ? [`Lấy số xuất hiện nhiều nhất: ${num(top)}?`, `Take the most frequent number: ${numE(top)}?`] : ["Chỉ nhớ số có nhiều lần nhất?", "Only keep the highest count?"], top % 2 ? [`${num(top)} có mặt ${num(times(top))} lần nhưng là số <b>lẻ</b>, không được tính. Và nếu hai số chẵn hòa nhau, lấy số gặp trước cũng có thể sai.`, `${numE(top)} appears ${times(top) === 1 ? "once" : numE(times(top)) + " times"}, but it is <b>odd</b> and does not count. And when two even numbers tie, taking the one met first may be wrong too.`] : ["Số lẻ có thể đông hơn mà không được tính, và khi hòa nhau thì số gặp trước <b>chưa chắc nhỏ hơn</b>.", "An odd number may be more frequent yet not count, and on a tie the number met first is <b>not always the smaller</b>."], { i: -1, bad: top % 2 ? top : -9 });
    push(1, ["Lọc ngay lúc đếm, chọn theo hai tiêu chí", "Filter while counting, choose by two rules"], ["Bảng đếm chỉ nhận số chẵn. Sau đó: <b>nhiều lần hơn</b> thì thắng; bằng nhau thì <b>nhỏ hơn</b> thắng.", "The table takes even numbers only. Then the <b>higher count</b> wins, and on a tie the <b>smaller number</b> wins."], { i: -1 });
    A.forEach((x, i) => { if (x % 2 === 0) { m.set(x, (m.get(x) || 0) + 1); if (!big) push(2, [`${x} chẵn: đếm được ${m.get(x)}`, `${x} is even: count ${m.get(x)}`], m.get(x) === 1 ? ["Gặp lần đầu, thêm vào bảng.", "Met for the first time, so it joins the table."] : ["Đã có trong bảng, tăng thêm 1.", "Already in the table, add 1."], { i, m: snap(), k: x, lines: [1, 2, 3] }); } else if (!big) push(2, [`${x} lẻ: bỏ qua`, `${x} is odd: skip it`], ["Không ghi gì vào bảng.", "Nothing goes into the table."], { i, m: snap(), lines: [1, 2] }); });
    if (big) push(2, ["Đếm các số chẵn", "Count the even numbers"], ["Đi một lượt qua mảng.", "One pass over the array."], { i: -1, m: snap(), lines: [1, 2, 3] });
    let best = -1, bc = 0; push(2, ["Bắt đầu chọn: best = −1", "Start choosing: best = −1"], ["Số lần tốt nhất là 0, nên bất kỳ số nào trong bảng cũng thắng được nó.", "Its count is 0, so anything in the table beats it."], { i: -1, m: snap(), best, bc, lines: [4] });
    for (const [x, c] of m) { const o = best, oc = bc, more = c > bc, tie = c === bc && x < best; if (more || tie) { best = x; bc = c; }
      if (!big) push(2, more ? [`${x} có ${c} lần, hơn ${oc}: chọn ${x}`, `${x} has count ${c}, more than ${oc}: take ${x}`] : tie ? [`Hòa ${c} lần, ${x} < ${o}: đổi sang ${x}`, `Tied at ${c}, ${x} < ${o}: switch to ${x}`] : c === oc ? [`Hòa ${c} lần, ${x} > ${o}: giữ ${o}`, `Tied at ${c}, ${x} > ${o}: keep ${o}`] : [`${x} có ${c} lần, ít hơn ${oc}: giữ ${o}`, `${x} has count ${c}, less than ${oc}: keep ${o}`], more ? ["Nhiều lần hơn thì thắng, không cần xem giá trị.", "A higher count wins, whatever the value."] : tie ? ["Số lần bằng nhau nên lấy <b>số nhỏ hơn</b>.", "The counts are equal, so the <b>smaller number</b> wins."] : ["Số đang giữ vẫn tốt hơn.", "The number we hold is still better."], { i: -1, m: snap(), k: x, best, bc, lines: more || tie ? [5, 6, 7] : [5, 6] }); }
    const answer = best; if (answer !== plain) throw new Error("recorded run differs from counting again for every value");
    end(answer < 0 ? ["Không có số chẵn nào: <b>−1</b>.", "There is no even number: <b>−1</b>."] : [`Số chẵn xuất hiện nhiều nhất là <b>${num(answer)}</b>.`, `The most frequent even number is <b>${numE(answer)}</b>.`], ["Một lượt đếm và một lượt chọn: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "One pass to count and one to choose: <b>O(n)</b> time, <b>O(n)</b> memory."], ["Hỏi “bao nhiêu lần” thì dùng <b>bảng đếm</b>. Chọn theo hai tiêu chí: so tiêu chí chính trước, bằng nhau mới so tiêu chí phụ.", "“How many times” calls for a <b>count table</b>. With two rules, compare the main one first and use the second only on a tie."], { i: -1, m: snap(), best, bc, win: answer });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("a", A.map(String), (v, i) => (st.win === +v ? "g2#" : st.bad === +v ? "red" : i === st.i ? (+v % 2 ? "red!" : "g1#") : +v % 2 ? "line-" : i < st.i ? "g0" : "g0"), { max: 50 });
    y += 4; note("cl", st.part < 2 ? [" ", " "] : ["bảng đếm số chẵn", "count of even numbers"], { size: 13.5 });
    const M = st.m || []; if (M.length) table("m", [M.map((e) => String(e[0])), M.map((e) => String(e[1]))], (v, i, j) => { const x = M[j][0]; return st.best === x ? (i ? "g2" : "g2#") : st.k === x ? "g1!" : i ? "line" : "g0"; }, { side: [["số", "value"], ["số lần", "count"]].map((p) => g.t(p)), sw: 56, max: 54 });
    else { if (st.part > 1) g.text("mt", W / 2, y + 35, ["trống", "empty"], { size: 14 }); y += 76; }
    note("b", st.best === undefined ? [" ", " "] : [`best = ${String(st.best).replace("-", "−")}, số lần: ${st.bc}`, `best = ${String(st.best).replace("-", "−")}, count: ${st.bc}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer).replace("-", "−"));
    g.text("floor", 0, y, "");
  },
};
